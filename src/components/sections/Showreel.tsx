"use client";

import { AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { useSite } from "@/components/layout/SiteProvider";
import { ReelModal } from "@/components/sections/ReelModal";
import { useInViewVideo } from "@/hooks/useInViewVideo";
import { asset } from "@/lib/asset";

export function Showreel() {
  const { motion, play } = useSite();
  const card = useRef<HTMLButtonElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [origin, setOrigin] = useState<string | null>(null);
  useInViewVideo(video, motion && !origin);

  const open = () => {
    const box = card.current?.getBoundingClientRect();
    if (!box) return;
    play("open");
    const { innerWidth: width, innerHeight: height } = window;
    const inset = [box.top, width - box.right, height - box.bottom, box.left].map((edge) => `${Math.max(edge, 0)}px`);
    setOrigin(`inset(${inset.join(" ")} round 20px)`);
  };

  return (
    <section aria-label="Showreel" className="shell pb-24 md:pb-32">
      <button
        ref={card}
        type="button"
        onClick={open}
        data-cursor="PLAY REEL"
        aria-label="Play the showreel"
        className="relative block aspect-video w-full overflow-clip rounded-[20px] border border-line bg-card"
      >
        <video ref={video} src={asset("/showreel-preview.mp4")} poster={asset("/showreel.webp")} muted loop playsInline preload="none" tabIndex={-1} className="size-full object-cover" />
        <span className="absolute right-4 bottom-4 rounded-full bg-ink px-4 py-2.5 text-sm">Play reel</span>
      </button>
      <AnimatePresence>
        {origin && <ReelModal key="reel" origin={origin} onClose={() => setOrigin(null)} returnFocus={card} />}
      </AnimatePresence>
    </section>
  );
}
