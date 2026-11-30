
// import Link from "next/link";
// import { ArrowUpRight, Camera } from "lucide-react";

// import { siteConfig } from "@/config/site";
// import { Container } from "@/components/shared/container";

// export function Footer() {
//     return (
//         <footer className="bg-background-dark text-white">
//             <Container className="py-16 lg:py-20">

//                 <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

//                     <div className="lg:col-span-2">
//                         <Link href="/" className="font-display text-4xl">
//                             The Upper Hand<span className="text-brand-light">.</span>
//                         </Link>

//                         <p className="mt-5 max-w-sm text-sm leading-7 text-white/55">
//                             The art of looking sharp. Experience premium grooming,
//                             exceptional service, and attention to every detail.
//                         </p>

//                         <p className="mt-6 text-xs uppercase tracking-widest text-white/40">
//                             Houston, Texas, USA
//                         </p>
//                     </div>

//                     <div>
//                         <h3 className="font-sans text-xs font-bold uppercase tracking-widest">
//                             Explore
//                         </h3>

//                         <ul className="mt-6 space-y-4">
//                             {siteConfig.navigation.map((item) => (
//                                 <li key={item.href}>
//                                     <Link
//                                         href={item.href}
//                                         className="text-sm text-white/55 transition-colors hover:text-white"
//                                     >
//                                         {item.label}
//                                     </Link>
//                                 </li>
//                             ))}
//                         </ul>
//                     </div>

//                     <div>
//                         <h3 className="font-sans text-xs font-bold uppercase tracking-widest">
//                             Get in touch
//                         </h3>

//                         <div className="mt-6 space-y-4 text-sm text-white/55">
//                             {siteConfig.contact.phone && (
//                                 <p>{siteConfig.contact.phone}</p>
//                             )}

//                             {siteConfig.contact.email && (
//                                 <p>{siteConfig.contact.email}</p>
//                             )}

//                             <p>Houston, Texas, USA</p>

//                             {siteConfig.social.instagram && (
//                                 <Link
//                                     href={siteConfig.social.instagram}
//                                     target="_blank"
//                                     rel="noopener noreferrer"
//                                     className="inline-flex items-center gap-2 hover:text-white"
//                                 >
//                                     <Camera size={16} />
//                                     Instagram
//                                     <ArrowUpRight size={13} />
//                                 </Link>
//                             )}
//                         </div>
//                     </div>
//                 </div>

//                 <div className="mt-16 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
//                     <p>
//                         © {new Date().getFullYear()} The Upper Hand Salon. All rights reserved.
//                     </p>

//                     <p>Crafted with attention to detail.</p>
//                 </div>
//             </Container>
//         </footer>
//     );
// }

import Link from "next/link";
import {
    ArrowUpRight,
    MapPin,
    Phone,
    Mail,
} from "lucide-react";

import { Container } from "@/components/shared/container";
import { visitContent } from "@/data/home";

const footerNavigation = [
    {
        title: "Explore",
        links: [
            { label: "Home", href: "/" },
            { label: "Our Services", href: "/services" },
            { label: "Our Barbers", href: "/barbers" },
            { label: "Gallery", href: "/gallery" },
        ],
    },
    {
        title: "Discover",
        links: [
            { label: "About The Upper Hand", href: "/about" },
            { label: "Contact", href: "/contact" },
            { label: "Book an Appointment", href: "/book" },
        ],
    },
];

const currentYear = new Date().getFullYear();

export function Footer() {
    return (
        <footer className="bg-background-dark text-white mt-10">
            <Container>
                <div className="grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.4fr_0.7fr_0.7fr_1fr] lg:gap-10">
                    {/* Brand */}
                    <div className="max-w-sm">
                        <Link
                            href="/"
                            aria-label="The Upper Hand Salon home"
                            className="inline-flex flex-col"
                        >
                            <span className="font-[var(--font-playfair)] text-4xl tracking-tight">
                                The Upper Hand<span className="text-[#D6A6A9]">.</span>
                            </span>
                            <span className="mt-1 text-[9px] font-semibold tracking-[0.34em] text-white/55">
                                SALON
                            </span>
                        </Link>

                        <p className="mt-6 max-w-xs text-sm leading-7 text-white/60">
                            The art of looking sharp. A considered approach to modern
                            barbering, personal style, and exceptional grooming.
                        </p>

                        <Link
                            href="/book"
                            className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#D6A6A9] transition-colors hover:text-white"
                        >
                            Book your experience
                            <ArrowUpRight
                                size={16}
                                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                        </Link>
                    </div>

                    {/* Navigation */}
                    {footerNavigation.map((group) => (
                        <div key={group.title}>
                            <h3 className="mb-6 text-xs font-semibold tracking-[0.18em] text-white">
                                {group.title.toUpperCase()}
                            </h3>

                            <ul className="space-y-4">
                                {group.links.map((link) => (
                                    <li key={link.href}>
                                        <Link
                                            href={link.href}
                                            className="text-sm text-white/55 transition-colors duration-200 hover:text-[#D6A6A9]"
                                        >
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* Contact */}
                    <div>
                        <h3 className="mb-6 text-xs font-semibold tracking-[0.18em] text-white">
                            GET IN TOUCH
                        </h3>

                        <div className="space-y-5">
                            <div className="flex items-start gap-3">
                                <MapPin
                                    size={17}
                                    className="mt-0.5 shrink-0 text-[#D6A6A9]"
                                    strokeWidth={1.5}
                                />
                                <div>
                                    <p className="text-sm text-white/80">Visit our salon</p>
                                    <p className="mt-1 text-sm leading-6 text-white/50">
                                        {visitContent.location.address}
                                    </p>

                                    <Link
                                        href={visitContent.location.directionsUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-2 inline-block text-xs font-medium text-[#D6A6A9] transition-colors hover:text-white"
                                    >
                                        Get directions
                                    </Link>
                                </div>
                            </div>

                            {visitContent.contact.phone && (
                                <a
                                    href={`tel:${visitContent.contact.phone}`}
                                    className="flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-[#D6A6A9]"
                                >
                                    <Phone
                                        size={16}
                                        className="shrink-0 text-[#D6A6A9]"
                                        strokeWidth={1.5}
                                    />
                                    {visitContent.contact.phone}
                                </a>
                            )}

                            {visitContent.contact.email && (
                                <a
                                    href={`mailto:${visitContent.contact.email}`}
                                    className="flex items-center gap-3 text-sm text-white/60 transition-colors hover:text-[#D6A6A9]"
                                >
                                    <Mail
                                        size={16}
                                        className="shrink-0 text-[#D6A6A9]"
                                        strokeWidth={1.5}
                                    />
                                    {visitContent.contact.email}
                                </a>
                            )}
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="flex flex-col gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-white/40">
                        © {currentYear} The Upper Hand Salon. All rights reserved.
                    </p>

                    <div className="flex flex-wrap items-center gap-5">
                        <Link
                            href="#"
                            className="text-xs text-white/40 transition-colors hover:text-white/80"
                        >
                            Privacy Policy
                        </Link>

                        <Link
                            href="#"
                            className="text-xs text-white/40 transition-colors hover:text-white/80"
                        >
                            Terms of Service
                        </Link>
                    </div>

                    <p className="text-xs tracking-wide text-white/40">
                        The Art of Looking Sharp.
                    </p>
                </div>
            </Container>
        </footer>
    );
}