
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
    size?: "default" | "wide" | "narrow";
}

const containerSizes = {
    default: "max-w-[1440px]",
    wide: "max-w-[1600px]",
    narrow: "max-w-[960px]",
};

export function Container({
    size = "default",
    className,
    children,
    ...props
}: ContainerProps) {
    return (
        <div
            className={cn(
                "mx-auto w-full px-[var(--page-gutter)]",
                containerSizes[size],
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}
