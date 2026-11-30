import { isValidDateString } from "./date-time";

export type CreateAppointmentInput = {
    serviceId: string;
    barberId?: string | null;
    startAt: string;

    firstName: string;
    lastName: string;
    email?: string | null;
    phone: string;

    customerNotes?: string | null;
};

export type ValidationResult<T> =
    | {
        success: true;
        data: T;
    }
    | {
        success: false;
        message: string;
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

function getString(
    value: unknown,
    maximumLength: number,
): string | null {
    if (typeof value !== "string") {
        return null;
    }

    const result = value.trim();

    if (!result || result.length > maximumLength) {
        return null;
    }

    return result;
}

function isValidEmail(value: string): boolean {
    return (
        value.length <= 254 &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    );
}

function isValidPhone(value: string): boolean {
    return (
        /^[+]?[\d\s().-]{7,30}$/.test(value) &&
        /\d{7,}/.test(value.replace(/\D/g, ""))
    );
}

export function validateAvailabilityQuery(
    params: URLSearchParams,
): ValidationResult<{
    serviceId: string;
    barberId?: string;
    date: string;
}> {
    const serviceId = params.get("serviceId")?.trim();
    const barberId = params.get("barberId")?.trim() || undefined;
    const date = params.get("date")?.trim();

    if (!serviceId || serviceId.length > 100) {
        return {
            success: false,
            message: "A valid service is required.",
        };
    }

    if (barberId && barberId.length > 100) {
        return {
            success: false,
            message: "The selected barber is invalid.",
        };
    }

    if (!date || !isValidDateString(date)) {
        return {
            success: false,
            message: "A valid appointment date is required.",
        };
    }

    return {
        success: true,
        data: {
            serviceId,
            barberId,
            date,
        },
    };
}

export function validateAppointmentInput(
    body: unknown,
): ValidationResult<CreateAppointmentInput> {
    if (!isRecord(body)) {
        return {
            success: false,
            message: "Invalid request body.",
        };
    }

    const serviceId = getString(body.serviceId, 100);
    const barberId = body.barberId
        ? getString(body.barberId, 100)
        : undefined;

    const startAt = getString(body.startAt, 50);

    const firstName = getString(body.firstName, 80);
    const lastName = getString(body.lastName, 80);
    const email = body.email
        ? getString(body.email, 254)
        : undefined;

    const phone = getString(body.phone, 30);
    const customerNotes = body.customerNotes
        ? getString(body.customerNotes, 1000)
        : undefined;

    if (
        !serviceId ||
        !startAt ||
        !firstName ||
        !lastName ||
        !phone
    ) {
        return {
            success: false,
            message: "Please complete all required booking details.",
        };
    }

    if (
        body.barberId !== undefined &&
        body.barberId !== null &&
        body.barberId !== "" &&
        !barberId
    ) {
        return {
            success: false,
            message: "The selected barber is invalid.",
        };
    }

    if (
        !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,3})?(?:Z|[+-]\d{2}:\d{2})$/.test(
            startAt,
        )
    ) {
        return {
            success: false,
            message: "A valid appointment start time is required.",
        };
    }

    const startDate = new Date(startAt);

    if (
        Number.isNaN(startDate.getTime()) ||
        startDate.toISOString() !==
        new Date(startAt).toISOString()
    ) {
        return {
            success: false,
            message: "The appointment start time is invalid.",
        };
    }

    if (email && !isValidEmail(email)) {
        return {
            success: false,
            message: "Please provide a valid email address.",
        };
    }

    if (!isValidPhone(phone)) {
        return {
            success: false,
            message: "Please provide a valid phone number.",
        };
    }

    if (
        firstName.length < 2 ||
        lastName.length < 2
    ) {
        return {
            success: false,
            message: "Please enter your full name.",
        };
    }

    if (
        body.customerNotes !== undefined &&
        body.customerNotes !== null &&
        body.customerNotes !== "" &&
        !customerNotes
    ) {
        return {
            success: false,
            message: "Your additional notes are too long.",
        };
    }

    return {
        success: true,
        data: {
            serviceId,
            barberId,
            startAt,
            firstName,
            lastName,
            email,
            phone,
            customerNotes,
        },
    };
}