
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
    eyebrow?: string;
    title: string;
    description?: string;
    align?: "left" | "center";
    className?: string;
    titleClassName?: string;
}

export function SectionHeading({
    eyebrow,
    title,
    description,
    align = "left",
    className,
    titleClassName,
}: SectionHeadingProps) {
    return (
        <div
            className={cn(
                "flex flex-col gap-4",
                align === "center" && "items-center text-center",
                className
            )}
        >
            {eyebrow && (
                <span className="eyebrow text-brand">
                    {eyebrow}
                </span>
            )}

            <h2
                className={cn(
                    "display-heading text-4xl sm:text-5xl lg:text-6xl",
                    "max-w-3xl text-balance",
                    titleClassName
                )}
            >
                {title}
            </h2>

            {description && (
                <p className="max-w-2xl text-sm leading-7 text-muted sm:text-base">
                    {description}
                </p>
            )}
        </div>
    );
}
