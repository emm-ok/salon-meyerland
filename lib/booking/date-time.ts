const DEFAULT_TIMEZONE = "America/Chicago";

export type LocalDateParts = {
    year: number;
    month: number;
    day: number;
    hour: number;
    minute: number;
    second: number;
};

export function isValidDateString(value: string): boolean {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
        return false;
    }

    const date = new Date(`${value}T12:00:00.000Z`);

    return (
        !Number.isNaN(date.getTime()) &&
        date.toISOString().slice(0, 10) === value
    );
}

export function getLocalDate(
    date: Date,
    timezone = DEFAULT_TIMEZONE,
): string {
    const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: timezone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).formatToParts(date);

    const values = Object.fromEntries(
        parts.map((part) => [part.type, part.value]),
    );

    return `${values.year}-${values.month}-${values.day}`;
}

export function getLocalDateParts(
    date: Date,
    timezone = DEFAULT_TIMEZONE,
): LocalDateParts {
    const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: timezone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23",
    }).formatToParts(date);

    const values = Object.fromEntries(
        parts.map((part) => [part.type, Number(part.value)]),
    );

    return {
        year: values.year,
        month: values.month,
        day: values.day,
        hour: values.hour,
        minute: values.minute,
        second: values.second,
    };
}

export function getWeekday(dateString: string): string {
    const date = new Date(`${dateString}T12:00:00.000Z`);

    return date
        .toLocaleDateString("en-US", {
            weekday: "long",
            timeZone: "UTC",
        })
        .toUpperCase();
}

export function timeToMinutes(value: string): number {
    const [hours, minutes] = value.split(":").map(Number);

    return hours * 60 + minutes;
}

export function minutesToTime(value: number): string {
    const hours = Math.floor(value / 60);
    const minutes = value % 60;

    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

export function getTimeFromDatabase(value: Date): string {
    return `${String(value.getUTCHours()).padStart(2, "0")}:${String(
        value.getUTCMinutes(),
    ).padStart(2, "0")}`;
}

export function addDaysToDateString(
    dateString: string,
    days: number,
): string {
    const date = new Date(`${dateString}T12:00:00.000Z`);

    date.setUTCDate(date.getUTCDate() + days);

    return date.toISOString().slice(0, 10);
}

/**
 * Converts a local date and wall-clock time into a UTC Date.
 *
 * Returns null for invalid or nonexistent local times, such as a
 * time skipped by the spring daylight-saving transition.
 *
 * During the autumn repeated hour, this resolves to one occurrence.
 * Booking slots in that ambiguous hour should be treated cautiously.
 */
export function localDateTimeToUtc(
    dateString: string,
    time: string,
    timezone = DEFAULT_TIMEZONE,
): Date | null {
    if (!isValidDateString(dateString)) {
        return null;
    }

    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
        return null;
    }

    const [hours, minutes] = time.split(":").map(Number);

    const [year, month, day] = dateString.split("-").map(Number);

    const targetTimestamp = Date.UTC(
        year,
        month - 1,
        day,
        hours,
        minutes,
    );

    let guess = targetTimestamp;

    for (let attempt = 0; attempt < 4; attempt++) {
        const parts = getLocalDateParts(
            new Date(guess),
            timezone,
        );

        const representedTimestamp = Date.UTC(
            parts.year,
            parts.month - 1,
            parts.day,
            parts.hour,
            parts.minute,
            parts.second,
        );

        const difference = targetTimestamp - representedTimestamp;

        if (difference === 0) {
            return new Date(guess);
        }

        guess += difference;
    }

    const result = new Date(guess);
    const verified = getLocalDateParts(result, timezone);

    if (
        verified.year !== year ||
        verified.month !== month ||
        verified.day !== day ||
        verified.hour !== hours ||
        verified.minute !== minutes
    ) {
        return null;
    }

    return result;
}