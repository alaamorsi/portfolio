"use client";

import { MotionConfig } from "framer-motion";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { AudienceView } from "@/data/types";
import { useAudienceView } from "@/hooks/useAudienceView";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useProjectRoute } from "@/hooks/useProjectRoute";
import { playTone } from "@/lib/sound";

type Site = {
  /** False when the visitor or their system asked for less motion. */
  motion: boolean;
  toggleMotion: () => void;
  sound: boolean;
  toggleSound: () => void;
  play: typeof playTone;
  view: AudienceView;
  setView: (next: AudienceView, opts?: { scrollTop?: boolean }) => void;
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
  const { view, setView } = useAudienceView();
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

  const play = useCallback<typeof playTone>(
    (name) => {
      if (sound) playTone(name);
    },
    [sound],
  );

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
      view,
      setView,
      project,
    }),
    [motion, sound, play, view, setView, project],
  );

  return (
    <SiteContext.Provider value={value}>
      {/* Framer reads this once, as each element mounts, so a saved choice remounts the page. */}
      <MotionConfig
        key={String(restored)}
        reducedMotion={choice === null ? "user" : choice ? "never" : "always"}
      >
        {children}
      </MotionConfig>
    </SiteContext.Provider>
  );
}
