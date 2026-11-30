
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
    ArrowDown,
    ArrowRight,
    ArrowUpRight,
    Clock3,
    MapPin,
    Sparkles,
} from "lucide-react";

import { homeContent } from "@/data/home";

export function HeroSection() {
    const reducedMotion = useReducedMotion();
    const hero = homeContent.hero;

    const entrance = (delay: number) => ({
        initial: reducedMotion ? false : { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: {
            duration: reducedMotion ? 0 : 0.7,
            delay: reducedMotion ? 0 : delay,
            ease: [0.22, 1, 0.36, 1] as const,
        },
    });

    return (
        <section className="relative overflow-hidden bg-background">
            {/* Main hero composition */}
            <div className="page-container relative">
                <div className="grid min-h-[680px] items-center gap-12 py-16 md:py-20 lg:min-h-[760px] lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:py-24">

                    {/* Editorial content */}
                    <div className="relative z-10 order-2 max-w-2xl lg:order-1 lg:py-12">

                        {/* Eyebrow */}
                        <motion.div
                            {...entrance(0.05)}
                            className="flex items-center gap-3"
                        >
                            <span className="h-px w-9 bg-brand-accent" />

                            <span className="eyebrow text-brand">
                                {hero.eyebrow}
                            </span>
                        </motion.div>

                        {/* Heading */}
                        <motion.h1
                            {...entrance(0.12)}
                            className="display-heading mt-7 text-[clamp(3.4rem,6.5vw,6.2rem)] leading-[0.99] tracking-[-0.065em] text-brand-dark"
                        >
                            The Art of ,
                            <br />

                            looking
                            <br />

                            <span className="font-normal italic text-brand-light">
                             sharp.
                            </span>
                        </motion.h1>

                        {/* Description */}
                        <motion.p
                            {...entrance(0.22)}
                            className="mt-7 max-w-md text-sm leading-8 text-muted sm:text-base"
                        >
                            {hero.description}
                        </motion.p>

                        {/* Actions */}
                        <motion.div
                            {...entrance(0.32)}
                            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
                        >
                            <Link
                                href="/book"
                                className="group inline-flex min-h-14 items-center justify-center gap-4 bg-brand px-7 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-brand-dark"
                            >
                                {hero.primaryCta}

                                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/30 transition-transform duration-300 group-hover:translate-x-1">
                                    <ArrowUpRight size={15} />
                                </span>
                            </Link>

                            <Link
                                href="/services"
                                className="group inline-flex min-h-14 items-center justify-center gap-3 border border-border px-7 py-4 text-sm font-semibold text-brand-dark transition-colors duration-300 hover:border-brand hover:bg-brand hover:text-white"
                            >
                                {hero.secondaryCta}

                                <ArrowRight
                                    size={16}
                                    className="transition-transform duration-300 group-hover:translate-x-1"
                                />
                            </Link>
                        </motion.div>

                        {/* Trust / information details */}
                        <motion.div
                            {...entrance(0.42)}
                            className="mt-14 flex flex-wrap gap-x-8 gap-y-5 border-t border-border pt-7"
                        >
                            <div className="flex items-center gap-3">
                                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-background-soft text-brand">
                                    <MapPin size={17} />
                                </span>

                                <div>
                                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-light">
                                        Location
                                    </p>

                                    <p className="mt-1 text-xs font-semibold text-foreground">
                                        Meyerland, Houston
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-background-soft text-brand">
                                    <Sparkles size={17} />
                                </span>

                                <div>
                                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-light">
                                        Experience
                                    </p>

                                    <p className="mt-1 text-xs font-semibold text-foreground">
                                        Style &amp; personal care
                                    </p>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Visual composition */}
                    <div className="relative order-1 min-w-0 lg:order-2">

                        {/* Main image */}
                        <motion.div
                            initial={
                                reducedMotion
                                    ? false
                                    : { opacity: 0, scale: 0.97 }
                            }
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                                duration: reducedMotion ? 0 : 1,
                                delay: reducedMotion ? 0 : 0.15,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="relative ml-auto aspect-[5/5.5] w-full max-w-[620px] overflow-hidden bg-background-soft sm:aspect-[5/4.8] lg:aspect-[5/5.7]"
                        >
                            <Image
                                src={hero.image}
                                alt={hero.imageAlt}
                                fill
                                priority
                                quality={85}
                                sizes="(max-width: 1024px) 100vw, 52vw"
                                className="object-cover object-center"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

                            {/* Image caption */}
                            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 text-white">
                                <div>
                                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75">
                                        Salon Meyerland
                                    </p>

                                    <p className="mt-2 font-[var(--font-playfair)] text-2xl italic sm:text-3xl">
                                        Your style, our passion.
                                    </p>
                                </div>

                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/50">
                                    <ArrowUpRight size={19} />
                                </span>
                            </div>
                        </motion.div>

                        {/* Decorative frame */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -right-3 -top-3 -z-0 hidden h-full w-full border border-brand-accent/50 sm:block lg:-right-5 lg:-top-5"
                        />

                        {/* Floating brand detail */}
                        <motion.div
                            initial={
                                reducedMotion
                                    ? false
                                    : { opacity: 0, y: 15 }
                            }
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: reducedMotion ? 0 : 0.7,
                                delay: reducedMotion ? 0 : 0.65,
                            }}
                            className="absolute -bottom-7 left-0 z-10 hidden w-[230px] bg-surface p-5 shadow-[0_15px_50px_rgba(41,37,34,0.10)] sm:block lg:-left-12 lg:bottom-12"
                        >
                            <div className="flex items-center gap-2 text-brand-accent">
                                <span className="h-px w-7 bg-brand-accent" />

                                <span className="text-[9px] font-bold uppercase tracking-[0.18em]">
                                    Salon experience
                                </span>
                            </div>

                            <p className="mt-3 font-[var(--font-playfair)] text-xl leading-tight text-brand-dark">
                                A moment of care, just for you.
                            </p>
                        </motion.div>

                        {/* Small decorative label */}
                        <div className="absolute -right-2 top-8 hidden rotate-90 origin-right text-[9px] font-semibold uppercase tracking-[0.25em] text-brand/55 xl:block">
                            STYLE • CONFIDENCE
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom information strip */}
            <div className="border-t border-border bg-surface">
                <div className="page-container flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-muted">
                        Salon Meyerland
                        <span className="mx-3 text-brand-accent">/</span>
                        Style, thoughtfully delivered
                    </p>

                    <Link
                        href="/services"
                        className="group inline-flex items-center gap-3 text-xs font-semibold text-brand transition-colors hover:text-brand-light"
                    >
                        Explore our services

                        <ArrowDown
                            size={15}
                            className="transition-transform duration-300 group-hover:translate-y-1"
                        />
                    </Link>
                </div>
            </div>
        </section>
    );
}
