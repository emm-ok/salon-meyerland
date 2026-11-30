
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { homeContent } from "@/data/home";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";

export function IntroductionSection() {
    const content = homeContent.introduction;

    return (
        <section className="section-spacing overflow-hidden bg-surface">
            <Container>
                <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
                    {/* Editorial heading */}
                    <Reveal className="lg:col-span-6">
                        <span className="eyebrow inline-flex items-center gap-3 text-brand">
                            <span className="h-px w-8 bg-brand-accent" />
                            {content.eyebrow}
                        </span>

                        <h2 className="display-heading mt-7 max-w-2xl text-4xl leading-[1.12] sm:text-5xl lg:text-[64px]">
                            {content.title}
                        </h2>
                    </Reveal>

                    {/* Supporting content */}
                    <Reveal
                        direction="up"
                        delay={0.12}
                        className="lg:col-span-5 lg:col-start-8 lg:pt-16"
                    >
                        <p className="text-base leading-8 text-foreground-soft sm:text-lg">
                            {content.description}
                        </p>

                        <p className="mt-6 text-sm leading-8 text-muted">
                            {content.secondaryDescription}
                        </p>

                        <Link
                            href="/about"
                            className="group mt-9 inline-flex items-center gap-4 border-b border-brand-accent pb-3 text-sm font-bold text-brand transition-colors duration-300 hover:text-brand-dark"
                        >
                            Discover Our Story

                            <ArrowUpRight
                                size={17}
                                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                        </Link>
                    </Reveal>
                </div>

                {/* Section footer */}
                <div className="mt-20 flex items-center gap-5">
                    <span className="h-px flex-1 bg-border" />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-light">
                        The Upper Hand Salon
                    </span>
                    <span className="h-px flex-1 bg-border" />
                </div>
            </Container>
        </section>
    );
}
