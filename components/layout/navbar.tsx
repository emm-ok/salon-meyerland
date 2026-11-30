
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";

import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { IconButton } from "@/components/ui/icon-button";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    return (
        <header className="sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur-sm">
            <div className="page-container flex h-[76px] items-center justify-between">

                {/* Brand */}
                <Link
                    href="/"
                    className="relative z-50 flex flex-col"
                    aria-label="The Upper Hand Salon home"
                    onClick={() => setIsOpen(false)}
                >
                    <span className="font-display text-2xl font-semibold tracking-tight">
                        The Upper Hand<span className="text-brand">.</span>
                    </span>
                    <span className="text-[9px] font-semibold uppercase tracking-[0.24em] text-muted">
                        Premium Grooming
                    </span>
                </Link>

                {/* Desktop navigation */}
                <nav className="hidden items-center gap-8 lg:flex">
                    {siteConfig.navigation.map((item) => {
                        const active = pathname === item.href;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`relative py-2 text-xs font-semibold transition-colors duration-300 ${active
                                        ? "text-brand"
                                        : "text-muted hover:text-brand"
                                    }`}
                            >
                                {item.label}

                                {active && (
                                    <span className="absolute inset-x-0 -bottom-1 h-px bg-brand" />
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Desktop CTA */}
                <div className="hidden lg:block">
                    <ButtonLink
                        href="/book"
                        size="md"
                        icon={<ArrowUpRight size={16} />}
                    >
                        Book Appointment
                    </ButtonLink>
                </div>

                {/* Mobile menu button */}
                <div className="relative z-50 lg:hidden">
                    <IconButton
                        icon={isOpen ? <X size={20} /> : <Menu size={20} />}
                        variant="outline"
                        aria-label={isOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isOpen}
                        onClick={() => setIsOpen(!isOpen)}
                    />
                </div>
            </div>

            {/* Mobile navigation */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="absolute inset-x-0 top-full border-b border-border bg-background shadow-lg lg:hidden"
                    >
                        <nav className="page-container flex flex-col py-6">
                            {siteConfig.navigation.map((item, index) => (
                                <motion.div
                                    key={item.href}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.04 }}
                                >
                                    <Link
                                        href={item.href}
                                        onClick={() => setIsOpen(false)}
                                        className={`block border-b border-border py-4 text-sm font-semibold ${pathname === item.href
                                                ? "text-brand"
                                                : "text-foreground"
                                            }`}
                                    >
                                        {item.label}
                                    </Link>
                                </motion.div>
                            ))}

                            <ButtonLink
                                href="/book"
                                className="mt-6 w-full"
                                icon={<ArrowUpRight size={16} />}
                                onClick={() => setIsOpen(false)}
                            >
                                Book Appointment
                            </ButtonLink>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
