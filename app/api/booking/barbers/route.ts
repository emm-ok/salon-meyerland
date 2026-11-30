import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

// export const runtime = "nodejs";

export async function GET() {
    try {
        const barbers = await prisma.barber.findMany({
            where: {
                isActive: true,
            },
            orderBy: {
                name: "asc",
            },
            select: {
                id: true,
                name: true,
                slug: true,
                title: true,
                biography: true,
                image: true,
                specialties: true,
                yearsOfExperience: true,
            },
        });

        return NextResponse.json({
            success: true,
            data: {
                barbers,
            },
        });
    } catch (error) {
        console.error("GET /api/booking/barbers:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Unable to retrieve barbers.",
            },
            {
                status: 500,
            },
        );
    }
}