
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface IconButtonProps
    extends ButtonHTMLAttributes<HTMLButtonElement> {
    icon: ReactNode;
    variant?: "light" | "dark" | "outline";
}

export function IconButton({
    icon,
    variant = "light",
    className,
    ...props
}: IconButtonProps) {
    const styles = {
        light: "bg-background-soft text-foreground hover:bg-border",
        dark: "bg-background-dark text-white hover:bg-brand",
        outline: "border border-border text-foreground hover:border-brand",
    };

    return (
        <button
            type="button"
            aria-label={props["aria-label"] || "Action"}
            className={cn(
                "inline-flex size-11 items-center justify-center rounded-full transition-colors duration-300",
                styles[variant],
                className
            )}
            {...props}
        >
            {icon}
        </button>
    );
}
