
"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { fadeUp, fadeIn, fadeLeft, fadeRight } from "@/lib/motion";

type RevealDirection = "up" | "left" | "right" | "fade";

interface RevealProps {
    children: ReactNode;
    direction?: RevealDirection;
    delay?: number;
    duration?: number;
    once?: boolean;
    className?: string;
}

const animations = {
    up: fadeUp,
    left: fadeLeft,
    right: fadeRight,
    fade: fadeIn,
};

export function Reveal({
    children,
    direction = "up",
    delay = 0,
    duration = 0.65,
    once = true,
    className,
}: RevealProps) {
    const shouldReduceMotion = useReducedMotion();

    const variants = animations[direction];

    return (
        <motion.div
            className={className}
            variants={variants}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{
                once,
                amount: 0.2,
            }}
            transition={{
                duration,
                delay: shouldReduceMotion ? 0 : delay,
                ease: [0.22, 1, 0.36, 1],
            }}
        >
            {children}
        </motion.div>
    );
}
