"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

/** Sheikh Mohamed Siddiq El-Minshawi — Surah Al-Baqarah */
export const QURAN_YOUTUBE_ID = "y-NAlOnFC8Q";

export const QURAN_EMBED_URL =
  `https://www.youtube.com/embed/${QURAN_YOUTUBE_ID}` +
  `?enablejsapi=1&controls=0&disablekb=1&fs=0&iv_load_policy=3&modestbranding=1&playsinline=1&rel=0&loop=1&playlist=${QURAN_YOUTUBE_ID}`;

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  unMute: () => void;
  mute: () => void;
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
        onAutoplayBlocked?: () => void;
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
 * Hidden background Quran recitation player via YouTube IFrame API.
 * Nothing loads from YouTube until the first click on the Audio toggle; after that it plays or pauses immediately.
 */
export function useQuranAudio() {
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const wantedRef = useRef(false);

  const [requested, setRequested] = useState(false);
  const [wanted, setWanted] = useState(false);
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
    if (!requested) return;
    let cancelled = false;
    let instance: YTPlayer | null = null;

    loadYouTubeApi()
      .then((YT) => {
        if (cancelled || !iframeRef.current) return;
        instance = new YT.Player(iframeRef.current, {
          events: {
            onReady: (event) => {
              if (cancelled) return;
              playerRef.current = event.target;
              try {
                event.target.setPlaybackQuality?.("small");
                event.target.setVolume(70);
              } catch {
                // ignore
              }
              if (wantedRef.current) {
                playAudible();
              }
            },
            onStateChange: (event) => {
              if (cancelled) return;
              const s = event.data;
              if (s === YT.PlayerState.PLAYING || s === YT.PlayerState.BUFFERING) {
                setPlaying(true);
              } else if (s === YT.PlayerState.PAUSED || s === YT.PlayerState.CUED || s === YT.PlayerState.UNSTARTED) {
                setPlaying(false);
              } else if (s === YT.PlayerState.ENDED && wantedRef.current) {
                event.target.playVideo();
              }
            },
            // Some phones block sound that starts after loading. Show "off" again, so the next tap plays it.
            onAutoplayBlocked: () => {
              if (cancelled) return;
              wantedRef.current = false;
              setWanted(false);
              setPlaying(false);
            },
          },
        });
      })
      .catch(() => undefined);

    return () => {
      cancelled = true;
      playerRef.current = null;
      try {
        instance?.destroy();
      } catch {
        // ignore
      }
    };
  }, [requested, playAudible]);

  const toggle = useCallback(() => {
    if (wantedRef.current) {
      wantedRef.current = false;
      setWanted(false);
      setPlaying(false);
      pauseAll();
      return;
    }

    wantedRef.current = true;
    setRequested(true);
    setWanted(true);
    playAudible();
  }, [pauseAll, playAudible]);

  return useMemo(
    () => ({
      iframeRef,
      requested,
      playing,
      wanted,
      toggle,
    }),
    [requested, playing, wanted, toggle],
  );
}
