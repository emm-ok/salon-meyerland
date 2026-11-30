import { Prisma } from "@/generated/prisma/client";

export function getBookingErrorMessage(error: unknown): {
    status: number;
    message: string;
} {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
        if (error.code === "P2025") {
            return {
                status: 404,
                message: "The requested booking information was not found.",
            };
        }

        // if (error.code === "P2002") {
        //     return {
        //         status: 409,
        //         message: "Some of the submitted information already exists.",
        //     };
        // }

        if (error.code === "P2002") {
            const target = error.meta?.target;

            if (
                Array.isArray(target) &&
                target.includes("phone")
            ) {
                return {
                    status: 409,
                    message: "This phone number is already associated with another customer.",
                };
            }

            if (
                Array.isArray(target) &&
                target.includes("email")
            ) {
                return {
                    status: 409,
                    message: "This email address is already associated with another customer.",
                };
            }

            return {
                status: 409,
                message: "Some of the submitted information already exists.",
            };
        }


        if (error.code === "P2003") {
            return {
                status: 400,
                message: "Some of the selected booking information is invalid.",
            };
        }

        if (
            error.code === "P2004" &&
            JSON.stringify(error.meta ?? {})
                .toLowerCase()
                .includes("appointments_no_overlapping_bookings")
        ) {
            return {
                status: 409,
                message:
                    "That appointment time has just been booked. Please select another available time.",
            };
        }
    }

    const message =
        error instanceof Error ? error.message : "";

    if (
        message.includes("23P01") ||
        message.includes("appointments_no_overlapping_bookings") ||
        message.includes("exclusion constraint")
    ) {
        return {
            status: 409,
            message:
                "That appointment time has just been booked. Please select another available time.",
        };
    }

    if (
        message.includes("BOOKING_DISABLED")
    ) {
        return {
            status: 503,
            message: "Online booking is temporarily unavailable.",
        };
    }

    if (message.includes("SERVICE_NOT_FOUND")) {
        return {
            status: 404,
            message: "The selected service could not be found.",
        };
    }

    if (message.includes("BARBER_NOT_FOUND")) {
        return {
            status: 404,
            message: "The selected barber could not be found.",
        };
    }

    if (message.includes("DATE_OUT_OF_RANGE")) {
        return {
            status: 400,
            message:
                "The selected date is outside the available booking period.",
        };
    }

    if (message.includes("INVALID_BUSINESS_HOURS")) {
        return {
            status: 500,
            message:
                "The salon's opening hours are incorrectly configured.",
        };
    }

    if (message.includes("INVALID_DATE")) {
        return {
            status: 400,
            message: "The selected appointment date is invalid.",
        };
    }

    return {
        status: 500,
        message: "Something went wrong. Please try again.",
    };
}