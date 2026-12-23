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
import type { AudienceView, Lang } from "@/data/types";
import { useAudienceView } from "@/hooks/useAudienceView";
import { useLanguage } from "@/hooks/useLanguage";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useProjectRoute } from "@/hooks/useProjectRoute";
import { playTone } from "@/lib/sound";

export type Theme = "light" | "dark";

type Site = {
  /** False when the visitor or their system asked for less motion. */
  motion: boolean;
  toggleMotion: () => void;
  sound: boolean;
  toggleSound: () => void;
  theme: Theme;
  toggleTheme: () => void;
  lang: Lang;
  isRtl: boolean;
  setLang: (next: Lang) => void;
  toggleLang: () => void;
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
  const systemDark = useMediaQuery("(prefers-color-scheme: dark)");
  const [choice, setChoice] = useState<boolean | null>(null);
  const [themeChoice, setThemeChoice] = useState<Theme | null>(null);
  const [restored, setRestored] = useState(false);
  const [sound, setSound] = useState(false);
  const { view, setView } = useAudienceView();
  const { lang, isRtl, setLang } = useLanguage();
  const project = useProjectRoute();
  const motion = choice ?? !systemReduced;
  const theme: Theme = themeChoice ?? (systemDark ? "dark" : "light");

  useEffect(() => {
    const savedMotion = localStorage.getItem("motion");
    if (savedMotion) {
      setChoice(savedMotion === "on");
      setRestored(true);
    }
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      setThemeChoice(savedTheme);
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.motion = motion ? "on" : "off";
  }, [motion]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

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
      theme,
      toggleTheme: () => {
        const next: Theme = theme === "dark" ? "light" : "dark";
        localStorage.setItem("theme", next);
        setThemeChoice(next);
        play("tick");
      },
      lang,
      isRtl,
      setLang,
      toggleLang: () => {
        const next: Lang = lang === "ar" ? "en" : "ar";
        setLang(next);
        play("tick");
      },
      play,
      view,
      setView,
      project,
    }),
    [motion, sound, theme, lang, isRtl, setLang, play, view, setView, project],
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
