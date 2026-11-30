import { NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";

// export const runtime = "nodejs";

export async function GET() {
    try {
        const [categories, services] = await Promise.all([
            prisma.serviceCategory.findMany({
                where: {
                    isActive: true,
                },
                orderBy: {
                    sortOrder: "asc",
                },
                select: {
                    id: true,
                    name: true,
                    slug: true,
                    description: true,
                },
            }),

            prisma.service.findMany({
                where: {
                    isActive: true,
                    category: {
                        isActive: true,
                    },
                },
                orderBy: {
                    name: "asc",
                },
                select: {
                    id: true,
                    name: true,
                    slug: true,
                    description: true,
                    image: true,
                    price: true,
                    durationMinutes: true,
                    category: {
                        select: {
                            id: true,
                            name: true,
                            slug: true,
                        },
                    },
                },
            }),
        ]);

        return NextResponse.json({
            success: true,
            data: {
                categories,
                services: services.map((service) => ({
                    ...service,
                    price: Number(service.price),
                })),
            },
        });
    } catch (error) {
        console.error("GET /api/booking/services:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Unable to retrieve services.",
            },
            {
                status: 500,
            },
        );
    }
}