"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

/** Sheikh Mohamed Siddiq El-Minshawi — Surah Al-Baqarah */
export const QURAN_YOUTUBE_ID = "y-NAlOnFC8Q";

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  unMute: () => void;
  mute: () => void;
  setVolume: (volume: number) => void;
  getPlayerState: () => number;
  getIframe: () => HTMLIFrameElement;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement,
    options: {
      height: string;
      width: string;
      videoId: string;
      host?: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayer }) => void;
        onStateChange?: (event: { data: number; target: YTPlayer }) => void;
        onError?: () => void;
      };
    },
  ) => YTPlayer;
  PlayerState: {
    UNSTARTED: number;
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeApi(): Promise<YTNamespace> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("No window"));
  }
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (!apiPromise) {
    apiPromise = new Promise<YTNamespace>((resolve) => {
      const previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        previous?.();
        if (window.YT) resolve(window.YT);
      };
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const script = document.createElement("script");
        script.src = "https://www.youtube.com/iframe_api";
        script.async = true;
        document.head.appendChild(script);
      }
    });
  }
  return apiPromise;
}

/**
 * Controls background Quran audio playback via the YouTube IFrame Player API.
 * Defaults to playing; if browser autoplay policy blocks sound on initial load,
 * playback starts automatically on the visitor's first interaction.
 */
export function useQuranAudio() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const readyRef = useRef(false);
  const wantedRef = useRef(true);
  const playingRef = useRef(false);

  const [wanted, setWanted] = useState(true);
  const [playing, setPlaying] = useState(false);

  const startPlayback = useCallback(() => {
    const player = playerRef.current;
    if (!player || !readyRef.current) return;
    try {
      player.unMute();
      player.setVolume(70);
      player.playVideo();
    } catch {
      // ignore player timing errors
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    let instance: YTPlayer | null = null;

    loadYouTubeApi()
      .then((YT) => {
        if (cancelled || !containerRef.current) return;
        const mount = document.createElement("div");
        containerRef.current.replaceChildren(mount);

        instance = new YT.Player(mount, {
          height: "1",
          width: "1",
          videoId: QURAN_YOUTUBE_ID,
          playerVars: {
            autoplay: 1,
            controls: 0,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
            loop: 1,
            playlist: QURAN_YOUTUBE_ID,
            enablejsapi: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (cancelled) return;
              playerRef.current = event.target;
              readyRef.current = true;
              try {
                const iframe = event.target.getIframe();
                iframe.setAttribute("allow", "autoplay; encrypted-media");
                iframe.setAttribute("tabindex", "-1");
                iframe.setAttribute("aria-hidden", "true");
                iframe.setAttribute("title", "Quran recitation audio");
              } catch {
                // ignore
              }
              if (wantedRef.current) {
                startPlayback();
              }
            },
            onStateChange: (event) => {
              if (cancelled) return;
              const s = event.data;
              if (s === YT.PlayerState.PLAYING || s === YT.PlayerState.BUFFERING) {
                playingRef.current = true;
                setPlaying(true);
              } else if (s === YT.PlayerState.PAUSED || s === YT.PlayerState.UNSTARTED || s === YT.PlayerState.CUED) {
                playingRef.current = false;
                setPlaying(false);
              } else if (s === YT.PlayerState.ENDED) {
                if (wantedRef.current) {
                  event.target.playVideo();
                } else {
                  playingRef.current = false;
                  setPlaying(false);
                }
              }
            },
          },
        });
      })
      .catch(() => undefined);

    // If browser blocks audible autoplay on fresh load, unlock on the first interaction outside the toggle button.
    const unlock = (event: Event) => {
      if (!wantedRef.current || playingRef.current) return;
      const target = event.target as Element | null;
      if (target?.closest?.("[data-audio-toggle]")) return;
      startPlayback();
    };

    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("keydown", unlock, { passive: true });

    return () => {
      cancelled = true;
      readyRef.current = false;
      playerRef.current = null;
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      try {
        instance?.destroy();
      } catch {
        // ignore cleanup errors
      }
    };
  }, [startPlayback]);

  const toggle = useCallback(() => {
    const player = playerRef.current;
    if (wantedRef.current) {
      wantedRef.current = false;
      playingRef.current = false;
      setWanted(false);
      setPlaying(false);
      try {
        player?.pauseVideo();
      } catch {
        // ignore
      }
      return;
    }

    wantedRef.current = true;
    setWanted(true);
    startPlayback();
  }, [startPlayback]);

  return useMemo(
    () => ({
      containerRef,
      playing,
      wanted,
      toggle,
    }),
    [playing, wanted, toggle],
  );
}
