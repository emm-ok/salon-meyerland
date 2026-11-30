import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import { galleryImages, galleryCategories } from "@/data/gallery";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { SectionHeading } from "@/components/shared/section-heading";
import { GalleryExplorer } from "@/components/gallery/gallery-explorer";

export const metadata: Metadata = {
    title: "Our Gallery | The Upper Hand Salon",
    description:
        "Explore The Upper Hand Salon gallery, featuring barbering, precision haircuts, beard grooming, finished styles, and our salon atmosphere in Houston, Texas.",
};

export default function GalleryPage() {
    return (
        <main className="bg-background">
            {/* Page introduction */}
            <section className="border-b border-border pb-14 pt-20 sm:pb-16 sm:pt-28 lg:pt-32">
                <Container>
                    <div className="grid items-end gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
                        <div>
                            <Reveal>
                                <p className="eyebrow mb-5">
                                    THE UPPER HAND GALLERY
                                </p>
                            </Reveal>

                            <Reveal delay={0.08}>
                                <h1 className="max-w-3xl font-[var(--font-playfair)] text-5xl leading-[1.08] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
                                    The craft.
                                    <br />
                                    <span className="italic text-brand">
                                        The details.
                                    </span>
                                    <br />
                                    The experience.
                                </h1>
                            </Reveal>
                        </div>

                        <Reveal direction="up" delay={0.15}>
                            <div className="max-w-lg lg:ml-auto">
                                <p className="text-sm leading-8 text-muted sm:text-base">
                                    Great barbering is a combination of skill,
                                    creativity, and attention to detail. Explore
                                    the work, the process, and the atmosphere
                                    that make up The Upper Hand experience.
                                </p>

                                <Link
                                    href="#gallery-collection"
                                    className="group mt-7 inline-flex items-center gap-3 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
                                >
                                    Explore the gallery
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

            {/* Gallery collection */}
            <section
                id="gallery-collection"
                className="section-spacing scroll-mt-20"
            >
                <Container>
                    <div className="mb-10 flex flex-col gap-4 border-b border-border pb-7 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                            <p className="eyebrow mb-3">A VISUAL JOURNEY</p>
                            <h2 className="font-[var(--font-playfair)] text-3xl text-foreground sm:text-4xl">
                                A closer look at our work.
                            </h2>
                        </div>

                        <p className="max-w-sm text-sm leading-6 text-muted">
                            Browse the collection by category. Select any image
                            to view it in more detail.
                        </p>
                    </div>

                    <GalleryExplorer
                        images={galleryImages}
                        categories={galleryCategories}
                    />
                </Container>
            </section>

            {/* Closing CTA */}
            <section className="border-t border-border bg-background-soft py-16 sm:py-20">
                <Container>
                    <div className="flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
                        <div className="max-w-2xl">
                            <SectionHeading
                                eyebrow="MAKE YOUR NEXT LOOK HAPPEN"
                                title="Your style deserves the same attention to detail."
                                description="Seen something you like? Visit The Upper Hand Salon and let our team help you find a style that works for you."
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