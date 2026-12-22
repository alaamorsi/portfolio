"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { useSite } from "@/components/layout/SiteProvider";
import { ReelModal } from "@/components/sections/ReelModal";
import { useInViewVideo } from "@/hooks/useInViewVideo";
import { asset } from "@/lib/asset";

export function Showreel() {
  const { motion: motionOn, play } = useSite();
  const wrapper = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLButtonElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [origin, setOrigin] = useState<string | null>(null);
  useInViewVideo(video, motionOn && !origin);

  const { scrollYProgress } = useScroll({
    target: wrapper,
    offset: ["start end", "center center"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);

  const open = () => {
    const box = card.current?.getBoundingClientRect();
    if (!box) return;
    play("open");
    const { innerWidth: width, innerHeight: height } = window;
    const inset = [box.top, width - box.right, height - box.bottom, box.left].map(
      (edge) => `${Math.max(edge, 0)}px`,
    );
    setOrigin(`inset(${inset.join(" ")} round 24px)`);
  };

  return (
    <section aria-label="Showreel" className="shell pb-20 md:pb-28">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="meta">30-second product reel · Maat Stays &amp; mobile craft</p>
        <p className="meta">Click to watch with sound</p>
      </div>
      <div ref={wrapper}>
        <motion.div style={motionOn ? { scale } : undefined}>
          <button
            ref={card}
            type="button"
            onClick={open}
            data-cursor="PLAY REEL"
            aria-label="Play the showreel"
            className="group relative block aspect-video w-full overflow-clip rounded-[24px] border border-line bg-surface shadow-[var(--shadow-card)] transition-colors hover:border-accent/60"
          >
            <video
              ref={video}
              src={asset("/showreel-preview.mp4")}
              poster={asset("/showreel.webp")}
              muted
              loop
              playsInline
              preload="none"
              tabIndex={-1}
              className="size-full object-cover"
            />
            <span className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-text px-5 py-2.5 text-sm font-semibold text-canvas shadow-md transition-transform duration-300 group-hover:scale-105 md:right-6 md:bottom-6">
              <svg viewBox="0 0 16 16" className="size-3.5 fill-current" aria-hidden>
                <path d="M4 2.5v11l9-5.5z" />
              </svg>
              Play reel
            </span>
          </button>
        </motion.div>
      </div>
      <AnimatePresence>
        {origin && (
          <ReelModal key="reel" origin={origin} onClose={() => setOrigin(null)} returnFocus={card} />
        )}
      </AnimatePresence>
    </section>
  );
}
