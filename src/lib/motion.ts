import type { Transition, Variants } from "framer-motion";

/** Expo-out: fast start, long soft landing. Used everywhere. */
export const EXPO_OUT = [0.16, 1, 0.3, 1] as const;
export const EXPO_OUT_CSS = "cubic-bezier(0.16, 1, 0.3, 1)";

export const slow: Transition = { duration: 1.1, ease: EXPO_OUT };
export const medium: Transition = { duration: 0.7, ease: EXPO_OUT };
export const quick: Transition = { duration: 0.35, ease: EXPO_OUT };

export const spring = { stiffness: 380, damping: 32, mass: 0.6 } as const;

export const stagger = (each = 0.08, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: each, delayChildren: delay } },
});

/** Slides up out of a mask. The parent needs overflow-clip. */
export const maskUp: Variants = {
  hidden: { y: "110%" },
  show: { y: "0%", transition: slow },
};

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: medium },
};

export const wipe: Variants = {
  hidden: { clipPath: "inset(0% 0% 100% 0%)" },
  show: { clipPath: "inset(0% 0% 0% 0%)", transition: slow },
};
