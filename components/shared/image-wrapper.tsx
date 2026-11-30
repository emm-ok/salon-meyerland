
import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";

interface ImageWrapperProps {
    src: ImageProps["src"];
    alt: string;
    aspectRatio?: string;
    priority?: boolean;
    sizes?: string;
    className?: string;
    imageClassName?: string;
    objectPosition?: string;
}

export function ImageWrapper({
    src,
    alt,
    aspectRatio = "4 / 3",
    priority = false,
    sizes = "(max-width: 768px) 100vw, 50vw",
    className,
    imageClassName,
    objectPosition = "center",
}: ImageWrapperProps) {
    return (
        <div
            className={cn(
                "relative w-full overflow-hidden bg-background-soft",
                className
            )}
            style={{ aspectRatio }}
        >
            <Image
                src={src}
                alt={alt}
                fill
                priority={priority}
                sizes={sizes}
                quality={75}
                className={cn(
                    "object-cover transition-transform duration-700 ease-out",
                    imageClassName
                )}
                style={{ objectPosition }}
            />
        </div>
    );
}
