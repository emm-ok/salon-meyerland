import { NextRequest, NextResponse } from "next/server";

import { getPublicServiceBySlug } from "@/lib/booking/service";

type RouteContext = {
    params: Promise<{ slug: string }>;
};

export async function GET(
    _request: NextRequest,
    { params }: RouteContext,
) {
    try {
        const { slug } = await params;

        if (!slug?.trim()) {
            return NextResponse.json(
                { message: "A service slug is required." },
                { status: 400 },
            );
        }

        const service = await getPublicServiceBySlug(slug);

        if (!service) {
            return NextResponse.json(
                { message: "This service could not be found or is unavailable." },
                { status: 404 },
            );
        }

        return NextResponse.json(
            { service },
            {
                headers: {
                    "Cache-Control": "no-store",
                },
            },
        );
    } catch (error) {
        console.error("GET /api/booking/services/[slug]:", error);

        return NextResponse.json(
            { message: "Unable to retrieve this service at the moment." },
            { status: 500 },
        );
    }
}