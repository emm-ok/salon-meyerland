import {
    AppointmentStatus,
    Weekday,
} from "@/generated/prisma/client";

import { prisma } from "@/lib/prisma";

import {
    addDaysToDateString,
    getLocalDate,
    getLocalDateParts,
    getTimeFromDatabase,
    getWeekday,
    localDateTimeToUtc,
    minutesToTime,
    timeToMinutes,
} from "./date-time";

const BLOCKING_STATUSES: AppointmentStatus[] = [
    AppointmentStatus.PENDING,
    AppointmentStatus.CONFIRMED,
    AppointmentStatus.IN_PROGRESS,
];

const WEEKDAYS = [
    "MONDAY",
    "TUESDAY",
    "WEDNESDAY",
    "THURSDAY",
    "FRIDAY",
    "SATURDAY",
    "SUNDAY",
] as const;

type OpeningHoursDay = {
    isOpen: boolean;
    open: string | null;
    close: string | null;
};

type OpeningHours = Partial<
    Record<
        Lowercase<(typeof WEEKDAYS)[number]>,
        OpeningHoursDay
    >
>;

export type AvailableSlot = {
    barberId: string;
    barberName: string;
    startAt: string;
    endAt: string;
};

export type AvailabilityResult = {
    date: string;
    timezone: string;
    service: {
        id: string;
        name: string;
        durationMinutes: number;
        price: number;
        currency: string;
    };
    slots: AvailableSlot[];
};

function isRecord(
    value: unknown,
): value is Record<string, unknown> {
    return (
        typeof value === "object" &&
        value !== null &&
        !Array.isArray(value)
    );
}

function getOpeningHoursDay(
    value: unknown,
    weekday: string,
): OpeningHoursDay | null {
    if (!isRecord(value)) {
        return null;
    }

    const day = value[weekday.toLowerCase()];

    if (!isRecord(day)) {
        return null;
    }

    if (
        typeof day.isOpen !== "boolean" ||
        typeof day.open !== "string" ||
        typeof day.close !== "string"
    ) {
        return null;
    }

    if (
        !/^([01]\d|2[0-3]):[0-5]\d$/.test(day.open) ||
        !/^([01]\d|2[0-3]):[0-5]\d$/.test(day.close)
    ) {
        return null;
    }

    return {
        isOpen: day.isOpen,
        open: day.open,
        close: day.close,
    };
}

function isOverlapping(
    startA: number,
    endA: number,
    startB: number,
    endB: number,
): boolean {
    return startA < endB && endA > startB;
}

function isSlotWithinBreak(
    start: number,
    end: number,
    breakStart: number | null,
    breakEnd: number | null,
): boolean {
    if (breakStart === null || breakEnd === null) {
        return false;
    }

    return isOverlapping(
        start,
        end,
        breakStart,
        breakEnd,
    );
}

export async function getAvailableSlots(input: {
    serviceId: string;
    date: string;
    barberId?: string;
}): Promise<AvailabilityResult> {
    
    const settings = await prisma.businessSettings.findUnique({
        where: {
            id: "default",
        },
    });
    const timezone = settings?.timezone ?? "America/Chicago";

    if (!settings || !settings.bookingEnabled) {
        throw new Error("BOOKING_DISABLED");
    }

    const service = await prisma.service.findFirst({
        where: {
            id: input.serviceId,
            isActive: true,
        },
        include: {
            category: true,
        },
    });

    if (!service) {
        throw new Error("SERVICE_NOT_FOUND");
    }

    const today = getLocalDate(new Date(), timezone);

    const maximumDate = addDaysToDateString(
        today,
        settings.advanceBookingDays,
    );

    if (input.date < today || input.date > maximumDate) {
        throw new Error("DATE_OUT_OF_RANGE");
    }

    const weekday = getWeekday(input.date) as Weekday;

    const openingHours = getOpeningHoursDay(
        settings.openingHours,
        weekday,
    );

    if (!openingHours || !openingHours.isOpen) {
        return {
            date: input.date,
            timezone,
            service: {
                id: service.id,
                name: service.name,
                durationMinutes: service.durationMinutes,
                price: Number(service.price),
                currency: settings.currency,
            },
            slots: [],
        };
    }

    const salonOpen = timeToMinutes(openingHours.open!);
    const salonClose = timeToMinutes(openingHours.close!);

    if (salonClose <= salonOpen) {
        throw new Error("INVALID_BUSINESS_HOURS");
    }

    const dayStart = localDateTimeToUtc(
        input.date,
        "00:00",
        timezone,
    );

    const nextDate = addDaysToDateString(input.date, 1);

    const dayEnd = localDateTimeToUtc(
        nextDate,
        "00:00",
        timezone,
    );

    if (!dayStart || !dayEnd) {
        throw new Error("INVALID_DATE");
    }

    const barbers = await prisma.barber.findMany({
        where: {
            isActive: true,
            ...(input.barberId
                ? {
                    id: input.barberId,
                }
                : {}),
        },
        select: {
            id: true,
            name: true,
            schedules: {
                where: {
                    dayOfWeek: weekday,
                    isAvailable: true,
                },
            },
        },
    });

    if (input.barberId && barbers.length === 0) {
        throw new Error("BARBER_NOT_FOUND");
    }

    if (barbers.length === 0) {
        return {
            date: input.date,
            timezone,
            service: {
                id: service.id,
                name: service.name,
                durationMinutes: service.durationMinutes,
                price: Number(service.price),
                currency: settings.currency,
            },
            slots: [],
        };
    }

    const [timeOff, appointments] = await Promise.all([
        prisma.barberTimeOff.findMany({
            where: {
                barberId: {
                    in: barbers.map((barber) => barber.id),
                },
                startAt: {
                    lt: dayEnd,
                },
                endAt: {
                    gt: dayStart,
                },
            },
            select: {
                barberId: true,
                startAt: true,
                endAt: true,
            },
        }),

        prisma.appointment.findMany({
            where: {
                barberId: {
                    in: barbers.map((barber) => barber.id),
                },
                status: {
                    in: BLOCKING_STATUSES,
                },
                startAt: {
                    lt: dayEnd,
                },
                endAt: {
                    gt: dayStart,
                },
            },
            select: {
                barberId: true,
                startAt: true,
                endAt: true,
            },
        }),
    ]);

    const now = Date.now();

    const minimumStart = new Date(
        now + settings.minimumNoticeHours * 60 * 60 * 1000,
    );

    const slots: AvailableSlot[] = [];

    for (const barber of barbers) {
        const schedule = barber.schedules[0];

        if (!schedule) {
            continue;
        }

        const scheduleStart = timeToMinutes(
            getTimeFromDatabase(schedule.startTime),
        );

        const scheduleEnd = timeToMinutes(
            getTimeFromDatabase(schedule.endTime),
        );

        const breakStart = schedule.breakStart
            ? timeToMinutes(
                getTimeFromDatabase(schedule.breakStart),
            )
            : null;

        const breakEnd = schedule.breakEnd
            ? timeToMinutes(
                getTimeFromDatabase(schedule.breakEnd),
            )
            : null;

        const effectiveStart = Math.max(
            scheduleStart,
            salonOpen,
        );

        const effectiveEnd = Math.min(
            scheduleEnd,
            salonClose,
        );

        if (effectiveEnd - effectiveStart < service.durationMinutes) {
            continue;
        }

        const barberTimeOff = timeOff.filter(
            (item) => item.barberId === barber.id,
        );

        const barberAppointments = appointments.filter(
            (item) => item.barberId === barber.id,
        );

        for (
            let minute = effectiveStart;
            minute + service.durationMinutes <= effectiveEnd;
            minute += settings.slotIntervalMinutes
        ) {
            const slotEndMinute = minute + service.durationMinutes;

            if (
                isSlotWithinBreak(
                    minute,
                    slotEndMinute,
                    breakStart,
                    breakEnd,
                )
            ) {
                continue;
            }

            const startTime = minutesToTime(minute);
            const endTime = minutesToTime(slotEndMinute);

            const startAt = localDateTimeToUtc(
                input.date,
                startTime,
                timezone,
            );

            const endAt = localDateTimeToUtc(
                input.date,
                endTime,
                timezone,
            );

            if (!startAt || !endAt) {
                continue;
            }

            if (startAt.getTime() < minimumStart.getTime()) {
                continue;
            }

            if (endAt.getTime() <= startAt.getTime()) {
                continue;
            }

            const overlapsTimeOff = barberTimeOff.some((item) =>
                isOverlapping(
                    startAt.getTime(),
                    endAt.getTime(),
                    item.startAt.getTime(),
                    item.endAt.getTime(),
                ),
            );

            if (overlapsTimeOff) {
                continue;
            }

            const overlapsAppointment = barberAppointments.some(
                (item) =>
                    isOverlapping(
                        startAt.getTime(),
                        endAt.getTime(),
                        item.startAt.getTime(),
                        item.endAt.getTime(),
                    ),
            );

            if (overlapsAppointment) {
                continue;
            }

            slots.push({
                barberId: barber.id,
                barberName: barber.name,
                startAt: startAt.toISOString(),
                endAt: endAt.toISOString(),
            });
        }
    }

    slots.sort((a, b) => {
        const difference =
            new Date(a.startAt).getTime() -
            new Date(b.startAt).getTime();

        if (difference !== 0) {
            return difference;
        }

        return a.barberName.localeCompare(b.barberName);
    });

    return {
        date: input.date,
        timezone,
        service: {
            id: service.id,
            name: service.name,
            durationMinutes: service.durationMinutes,
            price: Number(service.price),
            currency: settings.currency,
        },
        slots,
    };
}