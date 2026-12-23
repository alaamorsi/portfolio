"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

/** Sheikh Mohamed Siddiq El-Minshawi — Surah Al-Baqarah */
export const QURAN_YOUTUBE_ID = "y-NAlOnFC8Q";

export const QURAN_EMBED_URL =
  `https://www.youtube.com/embed/${QURAN_YOUTUBE_ID}` +
  `?enablejsapi=1&autoplay=1&mute=1&controls=0&disablekb=1&fs=0&iv_load_policy=3&modestbranding=1&playsinline=1&rel=0&loop=1&playlist=${QURAN_YOUTUBE_ID}`;

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  unMute: () => void;
  mute: () => void;
  isMuted?: () => boolean;
  setVolume: (volume: number) => void;
  setPlaybackQuality?: (quality: string) => void;
  getPlayerState: () => number;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLIFrameElement,
    options: {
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

/** Sends a direct command to the embedded YouTube iframe even before YT.Player finishes wrapping it. */
function postYT(iframe: HTMLIFrameElement | null, func: string, args: unknown[] = []) {
  try {
    iframe?.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func, args }),
      "https://www.youtube.com",
    );
  } catch {
    // ignore cross-origin timing issues
  }
}

/**
 * Background Quran recitation audio via an immediately-mounted hidden YouTube iframe.
 * - Starts muted autoplay immediately so the stream pre-buffers at t=0 in all browsers.
 * - Attempts unmuting on ready; if browser autoplay policy blocks sound before interaction,
 *   keeps the muted buffer warm and unmutes instantaneously (0ms wait) on the first gesture.
 */
export function useQuranAudio() {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const wantedRef = useRef(true);
  const audibleRef = useRef(false);

  const [wanted, setWanted] = useState(true);
  const [playing, setPlaying] = useState(false);

  const playAudible = useCallback(() => {
    const player = playerRef.current;
    const iframe = iframeRef.current;
    if (player) {
      try {
        player.setVolume(70);
        player.unMute();
        player.playVideo();
      } catch {
        // fallback below
      }
    }
    postYT(iframe, "setVolume", [70]);
    postYT(iframe, "unMute");
    postYT(iframe, "playVideo");
  }, []);

  const pauseAll = useCallback(() => {
    const player = playerRef.current;
    const iframe = iframeRef.current;
    if (player) {
      try {
        player.pauseVideo();
      } catch {
        // fallback below
      }
    }
    postYT(iframe, "pauseVideo");
  }, []);

  useEffect(() => {
    let cancelled = false;
    let instance: YTPlayer | null = null;
    let fallbackTimer: ReturnType<typeof setTimeout> | undefined;

    loadYouTubeApi()
      .then((YT) => {
        if (cancelled || !iframeRef.current) return;
        instance = new YT.Player(iframeRef.current, {
          events: {
            onReady: (event) => {
              if (cancelled) return;
              playerRef.current = event.target;
              try {
                // Request lowest video resolution since only audio is needed.
                event.target.setPlaybackQuality?.("small");
                event.target.setVolume(70);
              } catch {
                // ignore
              }

              if (!wantedRef.current) {
                event.target.pauseVideo();
                return;
              }

              // Try unmuting right away (succeeds when browser permits audible autoplay).
              try {
                event.target.unMute();
                event.target.playVideo();
              } catch {
                // ignore
              }

              // If browser autoplay policy paused the unmuted stream, re-start muted so it stays pre-buffered for 0ms unmute on first tap.
              fallbackTimer = setTimeout(() => {
                if (cancelled || !wantedRef.current) return;
                try {
                  const st = event.target.getPlayerState();
                  if (st !== YT.PlayerState.PLAYING && st !== YT.PlayerState.BUFFERING) {
                    event.target.mute();
                    event.target.playVideo();
                  } else if (!event.target.isMuted?.()) {
                    audibleRef.current = true;
                    setPlaying(true);
                  }
                } catch {
                  // ignore
                }
              }, 350);
            },
            onStateChange: (event) => {
              if (cancelled) return;
              const s = event.data;
              if (s === YT.PlayerState.PLAYING) {
                const isMuted = Boolean(event.target.isMuted?.());
                if (!isMuted && wantedRef.current) {
                  audibleRef.current = true;
                  setPlaying(true);
                }
              } else if (s === YT.PlayerState.PAUSED) {
                if (!wantedRef.current) {
                  audibleRef.current = false;
                  setPlaying(false);
                }
              } else if (s === YT.PlayerState.ENDED && wantedRef.current) {
                event.target.playVideo();
              }
            },
          },
        });
      })
      .catch(() => undefined);

    // Unmute the already-buffered stream on the first user gesture (including iOS Safari click/touchend).
    const unlock = (event: Event) => {
      if (!wantedRef.current || audibleRef.current) return;
      const target = event.target as Element | null;
      if (target?.closest?.("[data-audio-toggle]")) return;
      playAudible();
    };

    window.addEventListener("pointerdown", unlock, { passive: true });
    window.addEventListener("click", unlock, { passive: true });
    window.addEventListener("touchend", unlock, { passive: true });
    window.addEventListener("keydown", unlock, { passive: true });

    return () => {
      cancelled = true;
      clearTimeout(fallbackTimer);
      playerRef.current = null;
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("click", unlock);
      window.removeEventListener("touchend", unlock);
      window.removeEventListener("keydown", unlock);
      try {
        instance?.destroy();
      } catch {
        // ignore
      }
    };
  }, [playAudible]);

  const toggle = useCallback(() => {
    if (wantedRef.current) {
      wantedRef.current = false;
      audibleRef.current = false;
      setWanted(false);
      setPlaying(false);
      pauseAll();
      return;
    }

    wantedRef.current = true;
    audibleRef.current = true;
    setWanted(true);
    setPlaying(true);
    playAudible();
  }, [pauseAll, playAudible]);

  return useMemo(
    () => ({
      iframeRef,
      playing,
      wanted,
      toggle,
    }),
    [playing, wanted, toggle],
  );
}
