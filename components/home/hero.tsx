
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";

import { homeContent } from "@/data/home";
import { ButtonLink } from "@/components/ui/button";

export function HeroSection() {
    const reducedMotion = useReducedMotion();
    const hero = homeContent.hero;

    return (
        <section className="relative isolate min-h-[680px] overflow-hidden bg-background-dark text-white lg:min-h-[780px]">
            {/* Background image */}
            <Image
                src={hero.image}
                alt={hero.imageAlt}
                fill
                priority
                quality={85}
                sizes="100vw"
                className="object-cover object-center"
            />

            {/* Image treatment */}
            <div className="absolute inset-0 bg-black/45" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#102B27]/95 via-[#102B27]/65 to-[#102B27]/10" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#102B27]/70 via-transparent to-black/10" />

            {/* Decorative detail */}
            <div className="absolute right-[8%] top-0 hidden h-full w-px bg-white/15 lg:block" />

            {/* Main content */}
            <div className="page-container relative z-10 flex min-h-[680px] items-center py-28 lg:min-h-[780px]">
                <div className="max-w-4xl">
                    <motion.div
                        initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65 }}
                    >
                        <span className="eyebrow inline-flex items-center gap-4 text-white/75">
                            <span className="h-px w-10 bg-brand-accent" />
                            {hero.eyebrow}
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={reducedMotion ? false : { opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.8,
                            delay: reducedMotion ? 0 : 0.1,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="display-heading mt-8 max-w-4xl text-6xl leading-[0.98] tracking-[-0.055em] text-white sm:text-7xl lg:text-[108px]"
                    >
                        A higher
                        <br />
                        standard of
                        <br />
                        <span className="italic text-[#D1B58E]">
                            grooming.
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.7,
                            delay: reducedMotion ? 0 : 0.25,
                        }}
                        className="mt-8 max-w-xl text-sm leading-8 text-white/75 sm:text-base"
                    >
                        {hero.description}
                    </motion.p>

                    <motion.div
                        initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.65,
                            delay: reducedMotion ? 0 : 0.35,
                        }}
                        className="mt-10 flex flex-col gap-4 sm:flex-row"
                    >
                        <ButtonLink
                            href="/book"
                            size="lg"
                            icon={<ArrowUpRight size={17} />}
                        >
                            {hero.primaryCta}
                        </ButtonLink>

                        <Link
                            href="/services"
                            className="inline-flex items-center justify-center gap-3 border border-white/40 px-8 py-4 text-sm font-semibold text-white transition-colors duration-300 hover:border-white hover:bg-white hover:!text-brand-dark"
                        >
                            {hero.secondaryCta}
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={reducedMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{
                            duration: 0.8,
                            delay: reducedMotion ? 0 : 0.55,
                        }}
                        className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-4 text-xs tracking-wide text-white/65"
                    >
                        <span className="inline-flex items-center gap-2">
                            <MapPin size={15} className="text-brand-accent" />
                            Houston, Texas
                        </span>

                        <span className="hidden h-4 w-px bg-white/25 sm:block" />

                        <span className="uppercase tracking-[0.16em]">
                            The Upper Hand Salon
                        </span>
                    </motion.div>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-9 right-[var(--page-gutter)] z-10 hidden items-center gap-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/65 sm:flex">
                Discover The Upper Hand
                <ArrowDown size={15} className="text-brand-accent" />
            </div>

            {/* Brand accent */}
            <div className="absolute bottom-0 left-0 z-10 h-1 w-1/3 bg-brand-accent" />
        </section>
    );
}
