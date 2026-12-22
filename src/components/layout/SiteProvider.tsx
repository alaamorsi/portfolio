"use client";

import { MotionConfig } from "framer-motion";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useProjectRoute } from "@/hooks/useProjectRoute";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { playTone } from "@/lib/sound";

type Site = {
  /** False when the visitor or their system asked for less motion. */
  motion: boolean;
  toggleMotion: () => void;
  sound: boolean;
  toggleSound: () => void;
  play: typeof playTone;
  /** True once the preloader has lifted. */
  ready: boolean;
  setReady: () => void;
  project: ReturnType<typeof useProjectRoute>;
};

const SiteContext = createContext<Site | null>(null);

export function useSite() {
  const site = useContext(SiteContext);
  if (!site) throw new Error("useSite must be used inside SiteProvider");
  return site;
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const systemReduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [choice, setChoice] = useState<boolean | null>(null);
  const [restored, setRestored] = useState(false);
  const [sound, setSound] = useState(false);
  const [ready, setReadyState] = useState(false);
  const project = useProjectRoute();
  const motion = choice ?? !systemReduced;

  useEffect(() => {
    const saved = localStorage.getItem("motion");
    if (!saved) return;
    setChoice(saved === "on");
    setRestored(true);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.motion = motion ? "on" : "off";
  }, [motion]);

  useSmoothScroll(motion);

  const setReady = useCallback(() => setReadyState(true), []);
  const play = useCallback<typeof playTone>((name) => { if (sound) playTone(name); }, [sound]);

  const value = useMemo<Site>(
    () => ({
      motion,
      toggleMotion: () => {
        localStorage.setItem("motion", motion ? "off" : "on");
        setChoice(!motion);
      },
      sound,
      toggleSound: () => {
        if (!sound) playTone("open");
        setSound(!sound);
      },
      play,
      ready,
      setReady,
      project,
    }),
    [motion, sound, play, ready, setReady, project],
  );

  return (
    <SiteContext.Provider value={value}>
      {/* Framer reads this once, as each element mounts, so a saved choice remounts the page. */}
      <MotionConfig key={String(restored)} reducedMotion={choice === null ? "user" : choice ? "never" : "always"}>
        {children}
      </MotionConfig>
    </SiteContext.Provider>
  );
}
