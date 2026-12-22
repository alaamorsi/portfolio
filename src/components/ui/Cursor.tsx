"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";
import { useSite } from "@/components/layout/SiteProvider";
import { useFinePointer } from "@/hooks/useMediaQuery";
import { quick, spring } from "@/lib/motion";

/** A dot that follows the pointer and opens into a label over [data-cursor]. */
export function Cursor() {
  const finePointer = useFinePointer();
  const { motion: moving } = useSite();
  const enabled = finePointer && moving;
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);
  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);
  const x = useSpring(rawX, spring);
  const y = useSpring(rawY, spring);

  useEffect(() => {
    const root = document.documentElement;
    if (!enabled) return;
    root.dataset.cursor = "on";
    const read = () => {
      const target = document.elementFromPoint(rawX.get(), rawY.get())?.closest<HTMLElement>("[data-cursor]");
      setLabel(target && target !== root ? (target.dataset.cursor ?? "") : "");
    };
    const move = (event: PointerEvent) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      setVisible(true);
      read();
    };
    // The page can move under a still pointer, so the label is also checked on a timer.
    const timer = setInterval(read, 200);
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move, { passive: true });
    root.addEventListener("pointerleave", leave);
    return () => {
      clearInterval(timer);
      delete root.dataset.cursor;
      window.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
    };
  }, [enabled, rawX, rawY]);

  if (!enabled) return null;

  return (
    <motion.div aria-hidden className="pointer-events-none fixed top-0 left-0 z-[90]" style={{ x, y }}>
      <motion.div
        className="absolute size-2 -translate-1/2 rounded-full bg-ember"
        animate={{ scale: visible && !label ? 1 : 0 }}
        transition={quick}
      />
      <AnimatePresence>
        {visible && label && (
          <motion.span
            key={label}
            className="absolute block -translate-1/2 rounded-full bg-ember px-4 py-2 font-mono text-xs font-medium whitespace-nowrap text-ink"
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.3, opacity: 0 }}
            transition={quick}
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
