"use client";

import { motion, useSpring } from "framer-motion";
import type { PointerEvent, ReactNode } from "react";
import { useSite } from "@/components/layout/SiteProvider";
import { spring } from "@/lib/motion";

/** Pulls its child slightly toward a mouse pointer. */
export function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const { motion: enabled } = useSite();
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);

  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (!enabled || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left - box.width / 2) * strength);
    y.set((event.clientY - box.top - box.height / 2) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div className="inline-block" style={{ x, y }} onPointerMove={move} onPointerLeave={reset}>
      {children}
    </motion.div>
  );
}
