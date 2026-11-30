
import Link from "next/link";
import type {
    ButtonHTMLAttributes,
    AnchorHTMLAttributes,
    ReactNode,
} from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const baseStyles =
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
    primary:
        "bg-brand !text-white hover:bg-brand-dark",
    secondary:
        "bg-background-dark !text-white hover:bg-foreground",
    outline:
        "border border-brand text-brand hover:bg-brand hover:text-white",
    ghost:
        "text-foreground hover:bg-background-soft",
};

const sizes: Record<ButtonSize, string> = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-sm",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    icon?: ReactNode;
    iconPosition?: "left" | "right";
}

export function Button({
    variant = "primary",
    size = "md",
    icon,
    iconPosition = "right",
    className,
    children,
    ...props
}: ButtonProps) {
    return (
        <button
            className={cn(
                baseStyles,
                variants[variant],
                sizes[size],
                className
            )}
            {...props}
        >
            {iconPosition === "left" && icon}
            {children}
            {iconPosition === "right" && icon}
        </button>
    );
}

interface ButtonLinkProps
    extends AnchorHTMLAttributes<HTMLAnchorElement> {
    href: string;
    variant?: ButtonVariant;
    size?: ButtonSize;
    icon?: ReactNode;
    iconPosition?: "left" | "right";
}

export function ButtonLink({
    href,
    variant = "primary",
    size = "md",
    icon,
    iconPosition = "right",
    className,
    children,
    ...props
}: ButtonLinkProps) {
    return (
        <Link
            href={href}
            className={cn(
                baseStyles,
                variants[variant],
                sizes[size],
                className
            )}
            {...props}
        >
            {iconPosition === "left" && icon}
            {children}
            {iconPosition === "right" && icon}
        </Link>
    );
}
