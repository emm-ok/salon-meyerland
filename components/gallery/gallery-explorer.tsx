"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";

import {
    type GalleryCategory,
    type GalleryImage,
} from "@/data/gallery";

type GalleryExplorerProps = {
    images: GalleryImage[];
    categories: Array<{
        label: string;
        value: GalleryCategory | "All";
    }>;
};

export function GalleryExplorer({
    images,
    categories,
}: GalleryExplorerProps) {
    const [activeCategory, setActiveCategory] = useState<
        GalleryCategory | "All"
    >("All");

    const [selectedImage, setSelectedImage] =
        useState<GalleryImage | null>(null);

    const shouldReduceMotion = useReducedMotion();

    const filteredImages = useMemo(() => {
        if (activeCategory === "All") {
            return images;
        }

        return images.filter(
            (image) => image.category === activeCategory
        );
    }, [activeCategory, images]);

    // Close the image viewer with Escape.
    useEffect(() => {
        if (!selectedImage) return;

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") {
                setSelectedImage(null);
            }
        }

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [selectedImage]);

    // Prevent background scrolling while the viewer is open.
    useEffect(() => {
        if (!selectedImage) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [selectedImage]);

    const gridVariants = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: shouldReduceMotion ? 0 : 0.055,
            },
        },
    };

    const itemVariants = {
        hidden: {
            opacity: shouldReduceMotion ? 1 : 0,
            y: shouldReduceMotion ? 0 : 12,
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: shouldReduceMotion ? 0 : 0.3,
                ease: "easeOut" as const,
            },
        },
    };

    return (
        <>
            {/* Category filters */}
            <div className="mb-9 border-b border-border pb-5">
                <div
                    className="flex gap-2 overflow-x-auto pb-2"
                    aria-label="Filter gallery by category"
                >
                    {categories.map((category) => {
                        const isActive = activeCategory === category.value;

                        return (
                            <button
                                key={category.value}
                                type="button"
                                aria-pressed={isActive}
                                onClick={() => setActiveCategory(category.value)}
                                className={`shrink-0 border px-4 py-3 text-xs font-semibold transition-colors duration-200 sm:px-5 ${isActive
                                        ? "border-brand bg-brand text-white"
                                        : "border-border bg-white text-muted hover:border-brand/50 hover:text-brand"
                                    }`}
                            >
                                {category.label}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Results */}
            <div className="mb-7 flex items-center justify-between gap-4">
                <p className="text-sm text-muted" aria-live="polite">
                    Showing{" "}
                    <span className="font-semibold text-foreground">
                        {filteredImages.length}
                    </span>{" "}
                    {filteredImages.length === 1 ? "image" : "images"}
                </p>

                {activeCategory !== "All" && (
                    <button
                        type="button"
                        onClick={() => setActiveCategory("All")}
                        className="text-xs font-semibold text-brand underline underline-offset-4 hover:text-brand-dark"
                    >
                        Clear filter
                    </button>
                )}
            </div>

            {/* Gallery grid */}
            {filteredImages.length > 0 ? (
                <motion.div
                    key={activeCategory}
                    variants={gridVariants}
                    initial="hidden"
                    animate="visible"
                    className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3"
                >
                    {filteredImages.map((image, index) => (
                        <motion.div
                            key={image.id}
                            variants={itemVariants}
                            className={
                                index === 0 && activeCategory === "All"
                                    ? "col-span-2 row-span-2"
                                    : ""
                            }
                        >
                            <button
                                type="button"
                                onClick={() => setSelectedImage(image)}
                                aria-label={`View image: ${image.title}`}
                                className={`group relative block w-full overflow-hidden bg-background-soft text-left ${index === 0 && activeCategory === "All"
                                        ? "aspect-[4/3] sm:aspect-[5/4] lg:aspect-[1.2/1]"
                                        : "aspect-[4/5]"
                                    }`}
                            >
                                <Image
                                    src={image.src}
                                    alt={image.alt}
                                    fill
                                    quality={75}
                                    sizes={
                                        index === 0 && activeCategory === "All"
                                            ? "(max-width: 639px) 100vw, (max-width: 1023px) 100vw, 66vw"
                                            : "(max-width: 639px) 50vw, (max-width: 1023px) 50vw, 33vw"
                                    }
                                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100" />

                                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3 text-white sm:p-5">
                                    <div>
                                        <p className="text-[9px] font-semibold uppercase tracking-[0.15em] text-white/70 sm:text-[10px]">
                                            {image.category}
                                        </p>

                                        <h2 className="mt-1 font-[var(--font-playfair)] text-base sm:text-xl">
                                            {image.title}
                                        </h2>
                                    </div>

                                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-white/60 transition-colors duration-300 group-hover:bg-white group-hover:text-foreground sm:size-10">
                                        <ArrowUpRight size={17} />
                                    </span>
                                </div>
                            </button>
                        </motion.div>
                    ))}
                </motion.div>
            ) : (
                <div className="border border-dashed border-border px-6 py-16 text-center">
                    <p className="font-[var(--font-playfair)] text-2xl text-foreground">
                        Nothing to show just yet.
                    </p>
                    <p className="mt-2 text-sm text-muted">
                        Explore another category to see more of our work.
                    </p>
                </div>
            )}

            {/* Image viewer */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        key="gallery-viewer"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{
                            duration: shouldReduceMotion ? 0 : 0.2,
                        }}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 sm:p-8"
                        onClick={() => setSelectedImage(null)}
                    >
                        <motion.div
                            role="dialog"
                            aria-modal="true"
                            aria-label={selectedImage.title}
                            initial={
                                shouldReduceMotion
                                    ? false
                                    : { opacity: 0, y: 12, scale: 0.98 }
                            }
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{
                                opacity: 0,
                                y: shouldReduceMotion ? 0 : 8,
                            }}
                            transition={{
                                duration: shouldReduceMotion ? 0 : 0.25,
                            }}
                            className="relative w-full max-w-5xl"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <div className="relative aspect-[4/5] max-h-[75vh] overflow-hidden bg-foreground sm:aspect-[16/10]">
                                <Image
                                    src={selectedImage.src}
                                    alt={selectedImage.alt}
                                    fill
                                    loading="eager"
                                    quality={85}
                                    sizes="(max-width: 1023px) 100vw, 1200px"
                                    className="object-contain"
                                />
                            </div>

                            <div className="flex items-center justify-between gap-4 pt-4 text-white">
                                <div>
                                    <p className="text-[10px] font-semibold uppercase tracking-[0.17em] text-[#D6A6A9]">
                                        {selectedImage.category}
                                    </p>
                                    <h2 className="mt-1 font-[var(--font-playfair)] text-xl sm:text-2xl">
                                        {selectedImage.title}
                                    </h2>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setSelectedImage(null)}
                                    aria-label="Close image viewer"
                                    className="flex size-11 shrink-0 items-center justify-center border border-white/30 text-white transition-colors hover:bg-white hover:text-foreground"
                                >
                                    <X size={20} />
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}