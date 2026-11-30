
"use client";

import type { HTMLAttributes, ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/motion";

interface StaggerProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    className?: string;
}

export function Stagger({
    children,
    className,
}: StaggerProps) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <motion.div
            className={className}
            variants={staggerContainer}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
        >
            {children}
        </motion.div>
    );
}

interface StaggerItemProps {
    children: ReactNode;
    className?: string;
}

export function StaggerItem({
    children,
    className,
}: StaggerItemProps) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <motion.div
            className={className}
            variants={staggerItem}
            initial={shouldReduceMotion ? false : undefined}
        >
            {children}
        </motion.div>
    );
}
