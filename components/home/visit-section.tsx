import Link from "next/link";
import {
    ArrowUpRight,
    Clock3,
    MapPin,
    Navigation,
} from "lucide-react";

import { visitContent } from "@/data/home";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";

export function VisitSection() {
    return (
        <section id="visit" className="section-spacing bg-background-soft">
            <Container>
                <div className="mb-12 max-w-2xl md:mb-14">
                    <SectionHeading
                        eyebrow={visitContent.eyebrow}
                        title={visitContent.title}
                        description={visitContent.description}
                        align="left"
                    />
                </div>

                <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
                    <Reveal direction="left">
                        <div className="flex h-full min-h-[320px] flex-col justify-between bg-background-dark p-7 text-white sm:p-10">
                            <div>
                                <div className="mb-7 flex size-12 items-center justify-center border border-white/20 text-[#D6A6A9]">
                                    <MapPin size={21} strokeWidth={1.5} />
                                </div>

                                <p className="mb-3 text-[11px] font-semibold tracking-[0.2em] text-[#D6A6A9]">
                                    FIND US
                                </p>

                                <h3 className="font-[var(--font-playfair)] text-3xl sm:text-4xl">
                                    {visitContent.location.name}
                                </h3>

                                <p className="mt-3 max-w-sm text-sm leading-7 text-white/65">
                                    {visitContent.location.address}
                                </p>
                            </div>

                            <Link
                                href={visitContent.location.directionsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group mt-10 inline-flex w-fit items-center gap-3 border-b border-white/30 pb-2 text-sm font-semibold text-white transition-colors hover:border-[#D6A6A9] hover:text-[#D6A6A9]"
                            >
                                Get directions
                                <Navigation
                                    size={16}
                                    className="transition-transform duration-300 group-hover:translate-x-1"
                                />
                            </Link>
                        </div>
                    </Reveal>

                    <Reveal direction="right">
                        <div className="h-full border border-[#E0D8CD] bg-white p-7 sm:p-10">
                            <div className="mb-8 flex items-center gap-3">
                                <div className="flex size-11 items-center justify-center bg-background text-brand">
                                    <Clock3 size={20} strokeWidth={1.5} />
                                </div>

                                <div>
                                    <h3 className="font-[var(--font-playfair)] text-2xl text-foreground">
                                        Opening hours
                                    </h3>
                                    <p className="mt-1 text-xs text-muted">
                                        Plan your next visit
                                    </p>
                                </div>
                            </div>

                            <div className="divide-y divide-border">
                                {visitContent.hours.map((item) => (
                                    <div
                                        key={item.day}
                                        className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
                                    >
                                        <span className="text-sm font-medium text-foreground">
                                            {item.day}
                                        </span>

                                        <span
                                            className={`text-right text-sm ${item.time === "Closed"
                                                ? "text-brand-light"
                                                : "text-muted"
                                                }`}
                                        >
                                            {item.time}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-9 border-t border-border pt-6">
                                <Link
                                    href="/book"
                                    className="group inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
                                >
                                    Book an appointment
                                    <ArrowUpRight
                                        size={16}
                                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                    />
                                </Link>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </Container>
        </section>
    );
}