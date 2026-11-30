import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

// export const runtime = "nodejs";

type RouteContext = {
    params: Promise<{
        reference: string;
    }>;
};

function normalizePhone(value: string): string {
    return value.replace(/\D/g, "");
}

export async function GET(
    request: NextRequest,
    context: RouteContext,
) {
    try {
        const { reference } = await context.params;

        const phone = request.nextUrl.searchParams.get("phone");

        if (
            !reference ||
            reference.length > 50 ||
            !phone ||
            phone.length > 30
        ) {
            return NextResponse.json(
                {
                    success: false,
                    message:
                        "A valid booking reference and phone number are required.",
                },
                {
                    status: 400,
                },
            );
        }

        const appointment = await prisma.appointment.findUnique({
            where: {
                bookingReference: reference,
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
                customerNotes: true,

                customer: {
                    select: {
                        firstName: true,
                        lastName: true,
                        phone: true,
                    },
                },

                barber: {
                    select: {
                        name: true,
                        image: true,
                    },
                },
            },
        });

        if (
            !appointment ||
            normalizePhone(appointment.customer.phone) !==
            normalizePhone(phone)
        ) {
            return NextResponse.json(
                {
                    success: false,
                    message:
                        "No appointment was found with those details.",
                },
                {
                    status: 404,
                },
            );
        }

        return NextResponse.json({
            success: true,
            data: {
                appointment: {
                    ...appointment,
                    price: Number(appointment.price),
                },
            },
        });
    } catch (error) {
        console.error(
            "GET /api/booking/appointments/[reference]:",
            error,
        );

        return NextResponse.json(
            {
                success: false,
                message: "Unable to retrieve your appointment.",
            },
            {
                status: 500,
            },
        );
    }
}