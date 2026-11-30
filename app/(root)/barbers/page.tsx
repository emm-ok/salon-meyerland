import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import { barbers } from "@/data/barbers";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { Stagger, StaggerItem } from "@/components/shared/stagger";
import { SectionHeading } from "@/components/shared/section-heading";
import { BarberCard } from "@/components/barbers/barber-card";

export const metadata: Metadata = {
    title: "Our Barbers | The Upper Hand Salon",
    description:
        "Meet the professionals behind The Upper Hand Salon. Explore our barbers, their specialties, and book your next grooming experience in Houston, Texas.",
};

export default function BarbersPage() {
    return (
        <main className="bg-background">
            {/* Page introduction */}
            <section className="border-b border-border pb-14 pt-20 sm:pb-16 sm:pt-28 lg:pt-32">
                <Container>
                    <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
                        <div>
                            <Reveal>
                                <p className="eyebrow mb-5">THE PEOPLE BEHIND THE CRAFT</p>
                            </Reveal>

                            <Reveal delay={0.08}>
                                <h1 className="max-w-3xl font-[var(--font-playfair)] text-5xl leading-[1.08] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                                    Good hands.
                                    <br />
                                    <span className="italic text-brand">
                                        Great results.
                                    </span>
                                </h1>
                            </Reveal>
                        </div>

                        <Reveal direction="up" delay={0.15}>
                            <div className="max-w-lg lg:ml-auto">
                                <p className="text-sm leading-8 text-muted sm:text-base">
                                    Behind every great grooming experience is someone who
                                    understands the craft. Get to know the professionals
                                    who bring skill, care, and attention to detail to
                                    every appointment at The Upper Hand Salon.
                                </p>

                                <Link
                                    href="#our-team"
                                    className="group mt-7 inline-flex items-center gap-3 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
                                >
                                    Meet our barbers
                                    <ArrowDown
                                        size={16}
                                        className="transition-transform duration-300 group-hover:translate-y-1"
                                    />
                                </Link>
                            </div>
                        </Reveal>
                    </div>
                </Container>
            </section>

            {/* Team introduction */}
            <section className="section-spacing">
                <Container>
                    <div className="mb-12 max-w-2xl md:mb-14">
                        <SectionHeading
                            eyebrow="OUR TEAM"
                            title="Craftsmanship with a personal touch."
                            description="Every barber has a unique approach, but we share the same commitment: understanding your style and getting the details right."
                            align="left"
                        />
                    </div>

                    <div id="our-team" className="scroll-mt-28">
                        <Stagger className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
                            {barbers.map((barber) => (
                                <StaggerItem key={barber.id}>
                                    <BarberCard barber={barber} />
                                </StaggerItem>
                            ))}
                        </Stagger>
                    </div>
                </Container>
            </section>

            {/* Closing CTA */}
            <section className="border-t border-border bg-background-soft py-16 sm:py-20">
                <Container>
                    <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
                        <div className="max-w-2xl">
                            <SectionHeading
                                eyebrow="YOUR NEXT VISIT"
                                title="Find your barber. Make it your experience."
                                description="Whether you have a style in mind or need a professional recommendation, we're here to help you look and feel your best."
                                align="left"
                            />
                        </div>

                        <Reveal direction="up">
                            <Link
                                href="/book"
                                className="group inline-flex min-h-14 shrink-0 items-center justify-center gap-3 bg-brand px-7 py-4 text-sm font-semibold !text-white transition-colors duration-300 hover:bg-brand-dark active:scale-[0.98]"
                            >
                                Book an appointment
                                <ArrowUpRight
                                    size={17}
                                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                />
                            </Link>
                        </Reveal>
                    </div>
                </Container>
            </section>
        </main>
    );
}