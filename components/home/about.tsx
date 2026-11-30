
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";

import { homeContent } from "@/data/home";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";

export function AboutSection() {
    const content = homeContent.about;

    return (
        <section className="section-spacing overflow-hidden bg-surface">
            <Container>
                <div className="grid gap-16 lg:grid-cols-2 lg:items-center lg:gap-24">
                    {/* Image composition */}
                    <Reveal className="relative pb-8 pr-5 sm:pb-10 sm:pr-10">
                        <div className="relative aspect-[4/4.5] overflow-hidden bg-background-soft">
                            <Image
                                src={content.image}
                                alt={content.imageAlt}
                                fill
                                sizes="(max-width: 1024px) 100vw, 50vw"
                                quality={85}
                                className="object-cover"
                            />

                            <div className="absolute inset-0 bg-brand-dark/5" />
                        </div>

                        {/* Brand panel */}
                        <div className="absolute -bottom-0 right-0 flex min-h-32 w-[75%] flex-col justify-center bg-brand px-6 py-7 text-white sm:w-[65%] sm:px-9">
                            <span className="mb-3 h-px w-10 bg-brand-accent" />

                            <p className="font-display text-2xl italic sm:text-3xl">
                                Salon Meyerland.
                            </p>

                            <p className="mt-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/65">
                                A higher standard of grooming
                            </p>
                        </div>
                    </Reveal>

                    {/* Content */}
                    <Reveal direction="up" className="lg:py-8">
                        <span className="eyebrow inline-flex items-center gap-3 text-brand">
                            <span className="h-px w-8 bg-brand-accent" />
                            {content.eyebrow}
                        </span>

                        <h2 className="display-heading mt-7 text-4xl leading-[1.12] sm:text-5xl lg:text-[60px]">
                            {content.title}
                        </h2>

                        <p className="mt-7 text-sm leading-8 text-muted sm:text-base">
                            {content.description}
                        </p>

                        {/* Highlights */}
                        <div className="mt-9 space-y-5">
                            {content.highlights.map((highlight) => (
                                <div
                                    key={highlight}
                                    className="flex items-center gap-4"
                                >
                                    <span className="flex size-8 shrink-0 items-center justify-center border border-brand-accent/40 bg-background-soft text-brand">
                                        <Check size={15} />
                                    </span>

                                    <span className="text-sm font-semibold text-foreground">
                                        {highlight}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* CTA */}
                        <Link
                            href="/about"
                            className="group mt-10 inline-flex items-center gap-4 bg-brand px-7 py-4 text-sm font-semibold !text-white transition-colors duration-300 hover:bg-brand-dark"
                        >
                            More About Salon Meyerland

                            <ArrowUpRight
                                size={17}
                                className="text-brand-accent transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                        </Link>
                    </Reveal>
                </div>
            </Container>
        </section>
    );
}
