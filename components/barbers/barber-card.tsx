import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { Barber } from "@/data/barbers";

type BarberCardProps = {
    barber: Barber;
};

export function BarberCard({ barber }: BarberCardProps) {
    return (
        <article className="group flex h-full flex-col">
            <div className="relative aspect-[4/5] overflow-hidden bg-background-soft">
                <Image
                    src={barber.image}
                    alt={barber.imageAlt}
                    fill
                    sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    quality={80}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="absolute bottom-5 left-5">
                    <span className="inline-block border border-white/50 bg-black/15 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-[2px]">
                        {barber.title}
                    </span>
                </div>
            </div>

            <div className="flex flex-1 flex-col pt-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                        <h2 className="font-[var(--font-playfair)] text-2xl text-foreground transition-colors duration-300 group-hover:text-brand sm:text-3xl">
                            {barber.name}
                        </h2>

                        <p className="mt-1 text-xs font-medium tracking-wide text-muted">
                            {barber.title}
                        </p>
                    </div>

                    {typeof barber.yearsOfExperience === "number" && (
                        <p className="shrink-0 pt-2 text-xs text-muted">
                            {barber.yearsOfExperience}+ years
                        </p>
                    )}
                </div>

                <p className="mt-4 text-sm leading-7 text-muted">
                    {barber.biography}
                </p>

                <div className="mt-5">
                    <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.17em] text-brand">
                        Specialties
                    </p>

                    <div className="flex flex-wrap gap-2">
                        {barber.specialties.map((specialty) => (
                            <span
                                key={specialty}
                                className="border border-border px-3 py-2 text-[11px] text-muted"
                            >
                                {specialty}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="mt-auto pt-7">
                    <Link
                        href={`/book?barber=${encodeURIComponent(barber.slug)}`}
                        className="group/link inline-flex min-h-12 w-full items-center justify-center gap-2 border border-brand px-5 py-3 text-sm font-semibold text-brand transition-colors duration-300 hover:bg-brand hover:text-white"
                    >
                        Book with {barber.name.split(" ")[0]}
                        <ArrowUpRight
                            size={16}
                            className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                        />
                    </Link>
                </div>
            </div>
        </article>
    );
}