
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { homeContent } from "@/data/home";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Stagger, StaggerItem } from "@/components/shared/stagger";

export function BarbersSection() {
    const barbers = homeContent.barbers;

    return (
        <section className="section-spacing bg-background-soft">
            <Container>
                {/* Section heading */}
                <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
                    <SectionHeading
                        eyebrow="THE PEOPLE BEHIND THE CRAFT"
                        title="Skill is personal. So is great service."
                        description="Meet the professionals who bring experience, precision and a personal touch to every appointment."
                    />

                    <Reveal direction="left">
                        <Link
                            href="/barbers"
                            className="group inline-flex shrink-0 items-center gap-3 border-b border-brand-accent pb-3 text-sm font-bold text-brand transition-colors duration-300 hover:text-brand-dark"
                        >
                            Meet Our Team

                            <ArrowUpRight
                                size={17}
                                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                        </Link>
                    </Reveal>
                </div>

                {/* Barber cards */}
                <Stagger className="mt-14 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                    {barbers.map((barber) => (
                        <StaggerItem key={barber.id}>
                            <article className="group">
                                <Link
                                    href="/book"
                                    className="relative block overflow-hidden bg-background"
                                    aria-label={`Book an appointment with ${barber.name}`}
                                >
                                    <div className="relative aspect-[4/4.8] overflow-hidden">
                                        <Image
                                            src={barber.image}
                                            alt={barber.imageAlt}
                                            fill
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                            quality={80}
                                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                                        />

                                        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/55 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

                                        <span className="absolute bottom-5 right-5 flex size-11 items-center justify-center bg-surface text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                                            <ArrowUpRight size={19} />
                                        </span>
                                    </div>
                                </Link>

                                {/* Barber information */}
                                <div className="mt-6 flex items-start justify-between gap-4">
                                    <div>
                                        <h3 className="font-display text-2xl font-medium text-foreground transition-colors duration-300 group-hover:text-brand">
                                            {barber.name}
                                        </h3>

                                        <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.16em] text-brand">
                                            {barber.role}
                                        </p>

                                        <p className="mt-3 text-sm leading-7 text-muted">
                                            {barber.specialty}
                                        </p>
                                    </div>

                                    <span className="mt-1 shrink-0 text-[10px] font-medium text-muted-light">
                                        {barber.experience}
                                    </span>
                                </div>
                            </article>
                        </StaggerItem>
                    ))}
                </Stagger>
            </Container>
        </section>
    );
}
