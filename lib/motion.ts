
import type { Variants, Transition } from "framer-motion";

export const defaultTransition: Transition = {
    duration: 0.65,
    ease: [0.22, 1, 0.36, 1],
};

export const fadeUp: Variants = {
    hidden: {
        opacity: 0,
        y: 24,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: defaultTransition,
    },
};

export const fadeIn: Variants = {
    hidden: {
        opacity: 0,
    },
    visible: {
        opacity: 1,
        transition: defaultTransition,
    },
};

export const fadeLeft: Variants = {
    hidden: {
        opacity: 0,
        x: 24,
    },
    visible: {
        opacity: 1,
        x: 0,
        transition: defaultTransition,
    },
};

export const fadeRight: Variants = {
    hidden: {
        opacity: 0,
        x: -24,
    },
    visible: {
        opacity: 1,
        x: 0,
        transition: defaultTransition,
    },
};

export const staggerContainer: Variants = {
    hidden: {},
    visible: {
        transition: {
            staggerChildren: 0.12,
        },
    },
};

export const staggerItem: Variants = {
    hidden: {
        opacity: 0,
        y: 18,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: defaultTransition,
    },
};
