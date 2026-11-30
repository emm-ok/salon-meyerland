import { NextRequest, NextResponse } from "next/server";

import { getAvailableSlots } from "@/lib/booking/availability";
import { validateAvailabilityQuery } from "@/lib/booking/validation";
import { getBookingErrorMessage } from "@/lib/booking/errors";

// export const runtime = "nodejs";

export async function GET(request: NextRequest) {
    const validation = validateAvailabilityQuery(
        request.nextUrl.searchParams,
    );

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

    try {
        const availability = await getAvailableSlots(
            validation.data,
        );

        return NextResponse.json({
            success: true,
            data: availability,
        });
    } catch (error) {
        console.error(
            "GET /api/booking/availability:",
            error,
        );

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