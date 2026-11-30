
import { Container } from "@/components/shared/container";

function SkeletonBlock({
    className = "",
    style,
}: {
    className?: string;
    style?: React.CSSProperties;
}) {
    return (
        <div
            aria-hidden="true"
            style={style}
            className={`animate-pulse rounded-md bg-background-soft ${className}`}
        />
    );
}

/* -------------------------------------------------------
   Services detail page
------------------------------------------------------- */

export function ServiceDetailSkeleton() {
    return (
        <main aria-busy="true" aria-label="Loading service details">
            <Container>
                <div className="py-8 sm:py-12">
                    <SkeletonBlock className="h-4 w-28" />
                </div>

                <div className="grid items-center gap-10 pb-20 pt-4 lg:grid-cols-2 lg:gap-20 lg:pb-28">
                    {/* Image */}
                    <SkeletonBlock className="aspect-[4/5] w-full rounded-sm" />

                    {/* Details */}
                    <div className="flex flex-col">
                        <SkeletonBlock className="mb-6 h-4 w-28" />

                        <SkeletonBlock className="mb-3 h-10 w-[85%] sm:h-14" />
                        <SkeletonBlock className="mb-3 h-10 w-[65%] sm:h-14" />

                        <div className="mb-8 mt-5 space-y-3">
                            <SkeletonBlock className="h-4 w-full" />
                            <SkeletonBlock className="h-4 w-[95%]" />
                            <SkeletonBlock className="h-4 w-[75%]" />
                        </div>

                        {/* Price and duration */}
                        <div className="mb-8 grid grid-cols-2 gap-4 border-y border-border py-6">
                            <div>
                                <SkeletonBlock className="mb-3 h-3 w-16" />
                                <SkeletonBlock className="h-7 w-24" />
                            </div>

                            <div>
                                <SkeletonBlock className="mb-3 h-3 w-20" />
                                <SkeletonBlock className="h-7 w-24" />
                            </div>
                        </div>

                        {/* CTA */}
                        <SkeletonBlock className="h-14 w-full rounded-full sm:w-64" />

                        <SkeletonBlock className="mt-5 h-4 w-36" />
                    </div>
                </div>
            </Container>
        </main>
    );
}

/* -------------------------------------------------------
   Services listing page
------------------------------------------------------- */

export function ServicesPageSkeleton() {
    return (
        <main aria-busy="true" aria-label="Loading services">
            {/* Hero */}
            <section className="border-b border-border bg-background">
                <Container>
                    <div className="py-20 sm:py-28 lg:py-36">
                        <SkeletonBlock className="mb-7 h-4 w-28" />

                        <SkeletonBlock className="mb-4 h-12 w-[85%] max-w-2xl sm:h-16" />
                        <SkeletonBlock className="mb-4 h-12 w-[65%] max-w-xl sm:h-16" />

                        <div className="mt-8 space-y-3">
                            <SkeletonBlock className="h-4 w-full max-w-xl" />
                            <SkeletonBlock className="h-4 w-[80%] max-w-lg" />
                        </div>
                    </div>
                </Container>
            </section>

            {/* Services */}
            <section className="py-20 sm:py-24">
                <Container>
                    <div className="mb-12">
                        <SkeletonBlock className="mb-5 h-4 w-24" />
                        <SkeletonBlock className="mb-4 h-9 w-64 sm:h-11 sm:w-80" />
                        <SkeletonBlock className="h-4 w-full max-w-lg" />
                    </div>

                    {/* Category filters */}
                    <div className="mb-10 flex gap-3 overflow-hidden">
                        {[96, 120, 110, 135, 105].map((width, index) => (
                            <SkeletonBlock
                                key={index}
                                className="h-10 shrink-0 rounded-full"
                                style={{ width }}
                            />
                        ))}
                    </div>

                    {/* Service cards */}
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <div
                                key={index}
                                className="overflow-hidden rounded-sm border border-border bg-white"
                            >
                                <SkeletonBlock className="aspect-[4/3] w-full rounded-none" />

                                <div className="p-6">
                                    <SkeletonBlock className="mb-4 h-3 w-24" />
                                    <SkeletonBlock className="mb-3 h-7 w-[80%]" />

                                    <div className="mb-6 space-y-2">
                                        <SkeletonBlock className="h-3 w-full" />
                                        <SkeletonBlock className="h-3 w-[85%]" />
                                    </div>

                                    <div className="flex items-center justify-between border-t border-border pt-5">
                                        <div>
                                            <SkeletonBlock className="mb-2 h-3 w-12" />
                                            <SkeletonBlock className="h-6 w-20" />
                                        </div>

                                        <SkeletonBlock className="h-10 w-10 rounded-full" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Container>
            </section>
        </main>
    );
}

/* -------------------------------------------------------
   Appointment booking page
------------------------------------------------------- */

export function AppointmentPageSkeleton() {
    return (
        <main aria-busy="true" aria-label="Loading appointment booking">
            <Container>
                <div className="py-12 sm:py-16 lg:py-20">
                    {/* Page heading */}
                    <div className="mb-10">
                        <SkeletonBlock className="mb-5 h-4 w-28" />
                        <SkeletonBlock className="mb-4 h-10 w-[85%] max-w-lg sm:h-12" />
                        <SkeletonBlock className="h-4 w-full max-w-md" />
                    </div>

                    {/* Progress steps */}
                    <div className="mb-10 flex items-center justify-between gap-2 border-b border-border pb-8">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <div
                                key={index}
                                className="flex flex-1 flex-col items-center gap-3"
                            >
                                <SkeletonBlock className="h-9 w-9 rounded-full" />
                                <SkeletonBlock className="hidden h-3 w-16 sm:block" />
                            </div>
                        ))}
                    </div>

                    <div className="grid items-start gap-8 lg:grid-cols-[1fr_340px] lg:gap-12">
                        {/* Main booking form */}
                        <div className="rounded-sm border border-border bg-white p-5 sm:p-8">
                            <SkeletonBlock className="mb-4 h-3 w-24" />
                            <SkeletonBlock className="mb-3 h-8 w-64" />
                            <SkeletonBlock className="mb-8 h-4 w-full max-w-md" />

                            {/* Barber selection */}
                            <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
                                {Array.from({ length: 3 }).map((_, index) => (
                                    <div
                                        key={index}
                                        className="rounded-sm border border-border p-3"
                                    >
                                        <SkeletonBlock className="mb-3 aspect-square w-full rounded-sm" />
                                        <SkeletonBlock className="mb-2 h-4 w-[80%]" />
                                        <SkeletonBlock className="h-3 w-[55%]" />
                                    </div>
                                ))}
                            </div>

                            {/* Navigation buttons */}
                            <div className="flex justify-between border-t border-border pt-6">
                                <SkeletonBlock className="h-11 w-24 rounded-full" />
                                <SkeletonBlock className="h-11 w-32 rounded-full" />
                            </div>
                        </div>

                        {/* Booking summary */}
                        <aside className="rounded-sm border border-border bg-background p-6">
                            <SkeletonBlock className="mb-7 h-5 w-36" />

                            <SkeletonBlock className="mb-3 aspect-[16/9] w-full" />

                            <SkeletonBlock className="mb-3 h-6 w-[80%]" />
                            <SkeletonBlock className="mb-7 h-3 w-24" />

                            <div className="space-y-5 border-t border-border pt-6">
                                {Array.from({ length: 3 }).map((_, index) => (
                                    <div
                                        key={index}
                                        className="flex justify-between gap-4"
                                    >
                                        <SkeletonBlock className="h-3 w-20" />
                                        <SkeletonBlock className="h-3 w-24" />
                                    </div>
                                ))}
                            </div>

                            <SkeletonBlock className="mt-7 h-12 w-full rounded-full" />
                        </aside>
                    </div>
                </div>
            </Container>
        </main>
    );
}
