import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { Container } from "@/components/shared/container";
import { getPublicServiceBySlug } from "@/lib/booking/service";
import { BookingFlow } from "@/components/booking/booking-flow";
import { Suspense } from "react";
import { AppointmentPageSkeleton } from "@/components/skeletons/page-skeletons";

type PageProps = {
    searchParams: Promise<{
        service?: string;
    }>;
};

export const metadata: Metadata = {
    title: "Complete Your Booking | The Upper Hand Salon",
    description: "Choose your barber, appointment time and book your visit to The Upper Hand Salon.",
};

export const instant = false;

export default function AppointmentPage({
    searchParams,
}: {
    searchParams: Promise<{ service?: string }>;
}) {
    return (
        <Suspense fallback={<AppointmentPageSkeleton />}>
            <AppointmentContent searchParams={searchParams} />
        </Suspense>
    );
}

async function AppointmentContent({
    searchParams,
}: PageProps) {
    const { service: slug } = await searchParams;

    if (!slug) {
        redirect("/services");
    }

    const service = await getPublicServiceBySlug(slug);

    if (!service) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-background pb-20 pt-32 md:pt-40">
            <Container>
                <BookingFlow service={service} />
            </Container>
        </main>
    );
}