"use client";

import { animate, AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useSite } from "@/components/layout/SiteProvider";
import { EXPO_OUT } from "@/lib/motion";

/** Counts to 100 while the fonts load, then lifts like a curtain. Once per session. */
export function Preloader() {
  const { setReady } = useSite();
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const finish = () => {
      sessionStorage.setItem("seen", "1");
      setDone(true);
      setReady();
    };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || document.documentElement.dataset.seen) {
      finish();
      return;
    }
    const counter = animate(0, 100, {
      duration: 1.4,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (value) => setCount(Math.round(value)),
    });
    let cancelled = false;
    const fonts = Promise.race([document.fonts.ready, new Promise((resolve) => setTimeout(resolve, 2500))]);
    Promise.all([counter, fonts]).then(() => { if (!cancelled) finish(); });
    return () => {
      cancelled = true;
      counter.stop();
    };
  }, [setReady]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          data-preloader
          aria-hidden
          className="fixed inset-0 z-[100] flex items-end justify-between bg-card p-5 font-mono md:p-10"
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.9, ease: EXPO_OUT }}
        >
          <span className="text-sm text-muted">Alaa Morsy Fathy</span>
          <span className="text-6xl tabular-nums md:text-8xl">{String(count).padStart(2, "0")}%</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
