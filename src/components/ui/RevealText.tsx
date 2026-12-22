"use client";

import { motion } from "framer-motion";
import { EXPO_OUT } from "@/lib/motion";

type Props = { as?: "h2" | "h3" | "p"; children: string; className?: string; delay?: number };

/** Text that rises smoothly into place the first time it enters view. */
export function RevealText({ as: Tag = "h2", children, className = "", delay = 0 }: Props) {
  const MotionTag = motion[Tag];
  return (
    <MotionTag
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.65, delay, ease: EXPO_OUT }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}
