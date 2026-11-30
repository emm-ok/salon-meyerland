import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowDown,
    ArrowRight,
    ArrowUpRight,
    Check,
    Scissors,
    Sparkles,
    UserRound,
} from "lucide-react";

import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";
import { Stagger, StaggerItem } from "@/components/shared/stagger";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
    title: "About Us | The Upper Hand Salon",
    description:
        "Discover the story, philosophy, and attention to detail behind The Upper Hand Salon — a modern grooming experience in Houston, Texas.",
};

const values = [
    {
        number: "01",
        title: "Craftsmanship",
        description:
            "We believe a great haircut is built on skill, patience, and precision. Every detail matters, from the first consultation to the final finish.",
        icon: Scissors,
    },
    {
        number: "02",
        title: "Personal service",
        description:
            "Every client has a different style and preference. We take the time to listen, understand, and make each visit feel personal.",
        icon: UserRound,
    },
    {
        number: "03",
        title: "Quality first",
        description:
            "We value consistency in our work, our products, and the experience we provide. Quality is something we practise every day.",
        icon: Sparkles,
    },
    {
        number: "04",
        title: "Confidence",
        description:
            "Good grooming should feel effortless. Our aim is to help every client leave looking sharp and feeling confident.",
        icon: Check,
    },
];

const experiencePoints = [
    {
        title: "A considered atmosphere",
        description:
            "A welcoming, thoughtfully designed space where you can settle in, take a moment, and enjoy the process.",
    },
    {
        title: "Attention to every detail",
        description:
            "From consultation to finishing touches, we approach each service with care and a commitment to getting the details right.",
    },
    {
        title: "Service built around you",
        description:
            "We listen before we begin, offer guidance when needed, and work towards a result that feels right for you.",
    },
];

export default function AboutPage() {
    return (
        <main className="overflow-hidden bg-background">
            {/* Hero */}
            <section className="relative flex min-h-[540px] items-end bg-background-dark py-24 text-white sm:min-h-[620px] sm:py-28 lg:min-h-[700px]">
                <div className="absolute inset-0">
                    <Image
                        src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=2200&q=85"
                        alt="A carefully arranged modern barbershop interior"
                        fill
                        priority
                        quality={85}
                        sizes="100vw"
                        className="object-cover object-center opacity-45"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/55 to-background-dark/20" />
                </div>

                <Container className="relative z-10">
                    <Reveal>
                        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-[#D5A9AF]">
                            The story behind The Upper Hand
                        </p>

                        <h1 className="max-w-4xl font-[family-name:var(--font-playfair)] text-5xl leading-[1.08] tracking-tight sm:text-6xl lg:text-8xl">
                            More than a haircut.
                            <span className="block text-[#D5A9AF]">
                                It&apos;s how you feel.
                            </span>
                        </h1>

                        <p className="mt-7 max-w-xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
                            We believe great grooming is personal. It is found in the
                            details, the experience, and the confidence that comes with
                            looking and feeling your best.
                        </p>

                        <Link
                            href="/services"
                            className="mt-9 inline-flex items-center gap-3 text-sm font-semibold text-white transition-colors hover:text-[#D5A9AF]"
                        >
                            Explore what we do
                            <ArrowUpRight size={17} />
                        </Link>
                    </Reveal>
                </Container>

                <div className="absolute bottom-9 right-6 hidden items-center gap-3 text-[10px] uppercase tracking-[0.25em] text-white/65 md:flex lg:right-12">
                    <ArrowDown size={15} />
                    Our philosophy
                </div>
            </section>

            {/* Story */}
            <section className="py-24 sm:py-28 lg:py-36">
                <Container>
                    <div className="grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
                        <Reveal className="relative">
                            <div className="relative aspect-[4/5] overflow-hidden bg-[#E7E0D7]">
                                <Image
                                    src="https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1200&q=85"
                                    alt="Barber carefully working on a client's haircut"
                                    fill
                                    quality={80}
                                    sizes="(max-width: 1024px) 100vw, 45vw"
                                    className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                                />
                            </div>

                            <div className="absolute -bottom-7 -right-4 hidden max-w-[220px] bg-brand p-7 text-white sm:block lg:-right-8">
                                <p className="font-[family-name:var(--font-playfair)] text-3xl leading-tight">
                                    The art of looking sharp.
                                </p>
                                <p className="mt-3 text-[10px] uppercase tracking-[0.2em] text-white/65">
                                    The Upper Hand Salon
                                </p>
                            </div>
                        </Reveal>

                        <Reveal>
                            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-brand">
                                Who we are
                            </p>

                            <h2 className="max-w-xl font-[family-name:var(--font-playfair)] text-4xl leading-[1.15] text-foreground sm:text-5xl lg:text-6xl">
                                A space where good grooming comes naturally.
                            </h2>

                            <div className="mt-8 max-w-xl space-y-5 text-sm leading-8 text-muted sm:text-base">
                                <p>
                                    The Upper Hand Salon is built around a simple idea: looking after
                                    yourself should be an experience worth making time for.
                                </p>

                                <p>
                                    We bring together the skill of traditional barbering and
                                    the perspective of modern grooming. Whether you prefer a
                                    timeless cut, a contemporary style, or a carefully shaped
                                    beard, our approach begins with understanding what works
                                    for you.
                                </p>

                                <p>
                                    More than the service itself, we want every visit to feel
                                    comfortable, considered, and consistent. A place where
                                    good conversation, professional care, and attention to
                                    detail come together.
                                </p>
                            </div>

                            <div className="mt-10 h-px w-full bg-[#E7E0D7]" />

                            <div className="mt-7 flex items-center gap-4">
                                <span className="h-10 w-1 bg-brand" />
                                <p className="font-[family-name:var(--font-playfair)] text-xl italic text-brand-dark">
                                    Good grooming. A better feeling.
                                </p>
                            </div>
                        </Reveal>
                    </div>
                </Container>
            </section>

            {/* Philosophy */}
            <section className="bg-background-dark py-24 text-white sm:py-28 lg:py-36">
                <Container>
                    <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
                        <Reveal>
                            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#D5A9AF]">
                                Our philosophy
                            </p>

                            <h2 className="font-[family-name:var(--font-playfair)] text-4xl leading-[1.15] sm:text-5xl lg:text-6xl">
                                The difference is in the details.
                            </h2>
                        </Reveal>

                        <Reveal>
                            <p className="max-w-2xl text-base leading-8 text-white/65 sm:text-lg sm:leading-9">
                                We do not believe in a one-size-fits-all approach to
                                grooming. Every client, every style, and every appointment
                                deserves individual attention.
                            </p>

                            <p className="mt-6 max-w-2xl text-sm leading-8 text-white/55 sm:text-base">
                                Our philosophy is simple: take the time to understand the
                                person in the chair, work with purpose, and never overlook
                                the small details that make a service feel complete.
                            </p>

                            <div className="mt-12 grid gap-8 border-t border-white/15 pt-8 sm:grid-cols-3">
                                {[
                                    ["01", "Listen", "Understand your style and preferences."],
                                    ["02", "Create", "Apply skill and care to every service."],
                                    ["03", "Refine", "Finish with precision and attention."],
                                ].map(([number, title, description]) => (
                                    <div key={number}>
                                        <p className="text-xs tracking-[0.2em] text-[#D5A9AF]">
                                            {number}
                                        </p>
                                        <h3 className="mt-4 font-[family-name:var(--font-playfair)] text-2xl">
                                            {title}
                                        </h3>
                                        <p className="mt-3 text-sm leading-7 text-white/55">
                                            {description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </Reveal>
                    </div>
                </Container>
            </section>

            {/* Experience */}
            <section className="py-24 sm:py-28 lg:py-36">
                <Container>
                    <div className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
                        <Reveal>
                            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-brand">
                                The Upper Hand experience
                            </p>

                            <h2 className="font-[family-name:var(--font-playfair)] text-4xl leading-[1.15] text-foreground sm:text-5xl lg:text-6xl">
                                Come in. Settle down. Leave feeling sharp.
                            </h2>

                            <p className="mt-7 max-w-md text-sm leading-8 text-muted sm:text-base">
                                The experience matters just as much as the result. From the
                                atmosphere of our space to the care behind every service,
                                we want your time with us to feel worthwhile.
                            </p>

                            <ButtonLink href="/book" className="mt-9">
                                Book your appointment
                                <ArrowUpRight size={17} />
                            </ButtonLink>
                        </Reveal>

                        <Stagger className="divide-y divide-[#E7E0D7] border-y border-[#E7E0D7]">
                            {experiencePoints.map((point, index) => (
                                <StaggerItem key={point.title}>
                                    <div className="grid gap-4 py-8 sm:grid-cols-[60px_1fr] sm:gap-7">
                                        <span className="font-[family-name:var(--font-playfair)] text-2xl text-brand-light">
                                            0{index + 1}
                                        </span>

                                        <div>
                                            <h3 className="font-[family-name:var(--font-playfair)] text-2xl text-foreground">
                                                {point.title}
                                            </h3>
                                            <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
                                                {point.description}
                                            </p>
                                        </div>
                                    </div>
                                </StaggerItem>
                            ))}
                        </Stagger>
                    </div>
                </Container>
            </section>

            {/* Values */}
            <section className="bg-background-soft py-24 sm:py-28 lg:py-32">
                <Container>
                    <Reveal className="mx-auto max-w-2xl text-center">
                        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-brand">
                            What guides us
                        </p>

                        <h2 className="font-[family-name:var(--font-playfair)] text-4xl leading-tight text-foreground sm:text-5xl">
                            The values behind every visit.
                        </h2>

                        <p className="mt-5 text-sm leading-7 text-muted sm:text-base">
                            The standards we hold ourselves to shape every part of the
                            The Upper Hand Salon experience.
                        </p>
                    </Reveal>

                    <Stagger className="mt-16 grid gap-px overflow-hidden bg-[#DED6CC] sm:grid-cols-2 lg:grid-cols-4">
                        {values.map((value) => {
                            const Icon = value.icon;

                            return (
                                <StaggerItem key={value.number}>
                                    <article className="group flex h-full flex-col bg-background-soft p-7 transition-colors duration-300 hover:bg-white sm:p-8">
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs tracking-[0.2em] text-muted-light">
                                                {value.number}
                                            </span>
                                            <Icon
                                                size={22}
                                                strokeWidth={1.5}
                                                className="text-brand transition-transform duration-300 group-hover:-translate-y-1"
                                            />
                                        </div>

                                        <h3 className="mt-12 font-[family-name:var(--font-playfair)] text-2xl text-foreground">
                                            {value.title}
                                        </h3>

                                        <p className="mt-4 flex-1 text-sm leading-7 text-muted">
                                            {value.description}
                                        </p>
                                    </article>
                                </StaggerItem>
                            );
                        })}
                    </Stagger>
                </Container>
            </section>

            {/* Closing CTA */}
            <section className="bg-brand-dark py-24 text-white sm:py-28">
                <Container>
                    <Reveal className="mx-auto max-w-3xl text-center">
                        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-white/65">
                            Your chair is waiting
                        </p>

                        <h2 className="font-[family-name:var(--font-playfair)] text-4xl leading-tight sm:text-5xl lg:text-6xl">
                            Make time for a better grooming experience.
                        </h2>

                        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                            Discover the difference that care, craftsmanship, and
                            attention to detail can make.
                        </p>

                        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                            <ButtonLink
                                href="/book"
                                className="!text-brand"
                            >
                                Book an appointment
                                <ArrowUpRight size={17} />
                            </ButtonLink>

                            <ButtonLink
                                href="/contact"
                                variant="outline"
                                className="border-white/40 text-white hover:border-white hover:bg-white hover:!text-brand-dark"
                            >
                                Get in touch
                                <ArrowRight size={17} />
                            </ButtonLink>
                        </div>
                    </Reveal>
                </Container>
            </section>
        </main>
    );
}