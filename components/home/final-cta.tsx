import Link from "next/link";
import { ArrowUpRight, Scissors } from "lucide-react";

import { finalCtaContent } from "@/data/home";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";

export function FinalCtaSection() {
    return (
        <section className="overflow-hidden bg-brand-dark py-20 text-white sm:py-24 lg:py-28">
            <Container>
                <Reveal>
                    <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
                        <div className="mb-7 flex size-14 items-center justify-center rounded-full border border-white/25 text-[#F0D8D9]">
                            <Scissors size={23} strokeWidth={1.3} />
                        </div>

                        <p className="mb-5 text-[11px] font-semibold tracking-[0.24em] text-[#F0D8D9]">
                            {finalCtaContent.eyebrow}
                        </p>

                        <h2 className="max-w-3xl font-[var(--font-playfair)] text-4xl leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
                            {finalCtaContent.title}
                        </h2>

                        <p className="mt-6 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                            {finalCtaContent.description}
                        </p>

                        <Link
                            href="/book"
                            className="group mt-9 inline-flex min-h-14 items-center justify-center gap-3 bg-white px-7 py-4 text-sm font-semibold !text-brand-dark transition-colors duration-300 hover:bg-background-soft active:scale-[0.98]"
                        >
                            {finalCtaContent.buttonLabel}
                            <ArrowUpRight
                                size={17}
                                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                        </Link>

                        <p className="mt-6 text-xs tracking-wide text-white/55">
                            Your time. Your style. Your experience.
                        </p>
                    </div>
                </Reveal>
            </Container>
        </section>
    );
}