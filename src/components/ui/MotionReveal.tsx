"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { EXPO_OUT } from "@/lib/motion";

type Props = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

/** Viewport-safe scroll reveal that re-triggers smoothly across audience view swaps. */
export function MotionReveal({ children, className = "", delay = 0, y = 22 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, delay, ease: EXPO_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
