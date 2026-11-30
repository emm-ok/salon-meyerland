import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "node:crypto";

import { prisma } from "@/lib/prisma";
import { getLocalDate } from "@/lib/booking/date-time";
import { getAvailableSlots } from "@/lib/booking/availability";
import { validateAppointmentInput } from "@/lib/booking/validation";
import { getBookingErrorMessage } from "@/lib/booking/errors";

// export const runtime = "nodejs";

function generateBookingReference() {
    return `SALON-MEYERLAND-${randomBytes(4).toString("hex").toUpperCase()}`;
}

function isOverlapConflict(error: unknown): boolean {
    if (!error || typeof error !== "object") {
        return false;
    }

    const value = error as {
        code?: string;
        message?: string;
        meta?: unknown;
        cause?: unknown;
    };

    const details = [
        value.code,
        value.message,
        JSON.stringify(value.meta ?? {}),
        JSON.stringify(value.cause ?? {}),
    ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

    return (
        details.includes("23p01") ||
        details.includes("appointments_no_overlapping_bookings") ||
        details.includes("exclusion constraint")
    );
}

export async function POST(request: NextRequest) {
    let body: unknown;

    try {
        body = await request.json();
    } catch {
        return NextResponse.json(
            {
                success: false,
                message: "Invalid request body.",
            },
            {
                status: 400,
            },
        );
    }

    const validation = validateAppointmentInput(body);

    if (!validation.success) {
        return NextResponse.json(
            {
                success: false,
                message: validation.message,
            },
            {
                status: 400,
            },
        );
    }

    const input = validation.data;

    try {
        const requestedStart = new Date(input.startAt);

        const localDate = getLocalDate(
            requestedStart,
            "America/Chicago",
        );

        // Recalculate availability rather than trusting
        // the previously selected frontend time.
        const availability = await getAvailableSlots({
            serviceId: input.serviceId,
            date: localDate,
            barberId: input.barberId ?? undefined,
        });

        const matchingSlots = availability.slots.filter(
            (slot) =>
                new Date(slot.startAt).getTime() ===
                requestedStart.getTime(),
        );

        if (matchingSlots.length === 0) {
            return NextResponse.json(
                {
                    success: false,
                    message:
                        "This appointment time is no longer available. Please select another time.",
                },
                {
                    status: 409,
                },
            );
        }

        // If the customer selected Any Available Barber,
        // attempt each barber offering the selected time.
        // The database exclusion constraint protects against
        // concurrent bookings.
        let createdAppointment = null;

        for (const slot of matchingSlots) {
            try {
                createdAppointment = await prisma.$transaction(
                    async (transaction) => {
                        const settings =
                            await transaction.businessSettings.findUnique({
                                where: {
                                    id: "default",
                                },
                            });

                        if (!settings || !settings.bookingEnabled) {
                            throw new Error("BOOKING_DISABLED");
                        }

                        const [service, barber] = await Promise.all([
                            transaction.service.findFirst({
                                where: {
                                    id: input.serviceId,
                                    isActive: true,
                                },
                            }),

                            transaction.barber.findFirst({
                                where: {
                                    id: slot.barberId,
                                    isActive: true,
                                },
                            }),
                        ]);

                        if (!service) {
                            throw new Error("SERVICE_NOT_FOUND");
                        }

                        if (!barber) {
                            throw new Error("BARBER_NOT_FOUND");
                        }

                        // Ensure the service terms are still current.
                        // The availability check was calculated from these
                        // values, so reject if an administrator changed them.
                        if (
                            service.durationMinutes !==
                            availability.service.durationMinutes || 
                            Number(service.price) !== availability.service.price
                        ) {
                            throw new Error("SERVICE_CHANGED");
                        }

                        const startAt = new Date(slot.startAt);
                        const endAt = new Date(slot.endAt);

                        // Create a customer or update their existing record.
                        // const customer = await transaction.customer.upsert({
                        //     where: {
                        //         phone: input.phone,
                        //     },
                        //     create: {
                        //         firstName: input.firstName,
                        //         lastName: input.lastName,
                        //         email: input.email ?? null,
                        //         phone: input.phone,
                        //     },
                        //     update: {
                        //         firstName: input.firstName,
                        //         lastName: input.lastName,
                        //         ...(input.email
                        //             ? {
                        //                 email: input.email,
                        //             }
                        //             : {}),
                        //     },
                        // });

                        const existingCustomer = await transaction.customer.findFirst({
                            where: {
                                OR: [
                                    { phone: input.phone },
                                    ...(input.email
                                        ? [{ email: input.email }]
                                        : []),
                                ],
                            },
                        });

                        // Create or update the customer.
                        const customer = existingCustomer
                            ? await transaction.customer.update({
                                where: {
                                    id: existingCustomer.id,
                                },
                                data: {
                                    firstName: input.firstName,
                                    lastName: input.lastName,
                                    phone: input.phone,
                                    ...(input.email
                                        ? { email: input.email }
                                        : {}),
                                },
                            })
                            : await transaction.customer.create({
                                data: {
                                    firstName: input.firstName,
                                    lastName: input.lastName,
                                    email: input.email ?? null,
                                    phone: input.phone,
                                },
                            });

                        // A booking reference is generated on the server.
                        const bookingReference =
                            generateBookingReference();

                        const appointment =
                            await transaction.appointment.create({
                                data: {
                                    bookingReference,

                                    customerId: customer.id,
                                    barberId: barber.id,
                                    serviceId: service.id,

                                    startAt,
                                    endAt,

                                    status: "PENDING",

                                    serviceName: service.name,
                                    durationMinutes: service.durationMinutes,
                                    price: service.price,
                                    currency: settings.currency,

                                    customerNotes: input.customerNotes,
                                },

                                select: {
                                    id: true,
                                    bookingReference: true,
                                    status: true,
                                    startAt: true,
                                    endAt: true,
                                    serviceName: true,
                                    durationMinutes: true,
                                    price: true,
                                    currency: true,

                                    customer: {
                                        select: {
                                            firstName: true,
                                            lastName: true,
                                            email: true,
                                            phone: true,
                                        },
                                    },

                                    barber: {
                                        select: {
                                            id: true,
                                            name: true,
                                            slug: true,
                                            image: true,
                                        },
                                    },
                                },
                            });

                        return appointment;
                    },
                    {
                        maxWait: 5000,
                        timeout: 10000,
                    },
                );

                // A booking was successfully created.
                break;
            } catch (error) {
                // If another customer took this barber's slot,
                // try the next available barber when using Any Barber.
                if (
                    !input.barberId &&
                    isOverlapConflict(error)
                ) {
                    continue;
                }

                throw error;
            }
        }

        if (!createdAppointment) {
            return NextResponse.json(
                {
                    success: false,
                    message:
                        "This appointment time is no longer available. Please select another time.",
                },
                {
                    status: 409,
                },
            );
        }

        return NextResponse.json(
            {
                success: true,
                message: "Your appointment request has been received.",
                data: {
                    appointment: {
                        ...createdAppointment,
                        price: Number(createdAppointment.price),
                    },
                },
            },
            {
                status: 201,
            },
        );
    } catch (error) {
        console.error(
            "POST /api/booking/appointments:",
            error,
        );

        if (
            error instanceof Error &&
            error.message === "SERVICE_CHANGED"
        ) {
            return NextResponse.json(
                {
                    success: false,
                    message:
                        "The selected service has been updated. Please refresh and try again.",
                },
                {
                    status: 409,
                },
            );
        }

        const result = getBookingErrorMessage(error);

        return NextResponse.json(
            {
                success: false,
                message: result.message,
            },
            {
                status: result.status,
            },
        );
    }
}