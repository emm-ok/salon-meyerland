import "server-only";

import { prisma } from "@/lib/prisma";

export async function getPublicServiceBySlug(slug: string) {
    const service = await prisma.service.findFirst({
        where: {
            slug,
            isActive: true,
            category: {
                isActive: true,
            },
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
    });

    if (!service) return null;

    return {
        ...service,
        price: Number(service.price),
    };
}