"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useSite } from "@/components/layout/SiteProvider";

/** Thin scroll-progress rail along the top edge of the viewport. */
export function ScrollProgress() {
  const { motion: enabled } = useSite();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 320, damping: 36, restDelta: 0.001 });

  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[65] h-[2px] origin-left bg-accent rtl:origin-right"
    />
  );
}
