
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock3 } from "lucide-react";

import { homeContent } from "@/data/home";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { Stagger, StaggerItem } from "@/components/shared/stagger";

export function ServicesSection() {
    const services = homeContent.services;

    return (
        <section className="section-spacing bg-background-soft">
            <Container>
                {/* Section heading */}
                <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
                    <SectionHeading
                        eyebrow="THE SERVICE MENU"
                        title="Considered care. Exceptional results."
                        description="From precise cuts to complete grooming experiences, every service is delivered with care, skill and attention to detail."
                    />

                    <Reveal direction="left">
                        <Link
                            href="/services"
                            className="group inline-flex shrink-0 items-center gap-3 border-b border-brand-accent pb-3 text-sm font-bold text-brand transition-colors duration-300 hover:text-brand-dark"
                        >
                            Explore All Services

                            <ArrowUpRight
                                size={17}
                                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                        </Link>
                    </Reveal>
                </div>

                {/* Service cards */}
                <Stagger className="mt-14 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                    {services.map((service) => (
                        <StaggerItem key={service.id}>
                            <article className="group flex h-full flex-col">
                                {/* Image */}
                                <Link
                                    href="/book"
                                    aria-label={`Book ${service.name}`}
                                    className="relative block overflow-hidden bg-background"
                                >
                                    <div className="relative aspect-[4/4.5] overflow-hidden">
                                        <Image
                                            src={service.image}
                                            alt={service.imageAlt}
                                            fill
                                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                            quality={80}
                                            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                                        />

                                        <div className="absolute inset-0 bg-brand-dark/0 transition-colors duration-500 group-hover:bg-brand-dark/15" />

                                        <span className="absolute left-5 top-5 bg-surface px-4 py-2 text-[10px] font-bold uppercase tracking-[0.15em] text-brand">
                                            {service.category}
                                        </span>

                                        <span className="absolute bottom-5 right-5 flex size-11 items-center justify-center rounded-full bg-surface text-brand transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                                            <ArrowUpRight size={19} />
                                        </span>
                                    </div>
                                </Link>

                                {/* Details */}
                                <div className="flex flex-1 flex-col border-b border-border pt-6">
                                    <div className="flex items-start justify-between gap-4">
                                        <div>
                                            <span className="text-[10px] font-semibold tracking-[0.18em] text-muted-light">
                                                {service.number}
                                            </span>

                                            <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-foreground transition-colors duration-300 group-hover:text-brand">
                                                {service.name}
                                            </h3>
                                        </div>

                                        <span className="shrink-0 font-display text-2xl text-brand">
                                            {service.price}
                                        </span>
                                    </div>

                                    <p className="mt-4 text-sm leading-7 text-muted">
                                        {service.description}
                                    </p>

                                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-border py-5 mt-7">
                                        <span className="inline-flex items-center gap-2 text-xs text-muted">
                                            <Clock3 size={14} className="text-brand-light" />
                                            {service.duration}
                                        </span>

                                        <Link
                                            href="/book"
                                            className="group/link inline-flex items-center gap-2 text-xs font-bold text-brand transition-colors duration-300 hover:text-brand-dark"
                                        >
                                            Book Service

                                            <ArrowUpRight
                                                size={14}
                                                className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                                            />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        </StaggerItem>
                    ))}
                </Stagger>
            </Container>
        </section>
    );
}
