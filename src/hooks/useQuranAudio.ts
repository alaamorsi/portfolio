"use client";

import { useCallback, useRef, useState } from "react";

/**
 * Sheikh Mohamed Siddiq El-Minshawi, Surah Al-Baqarah (Murattal), streamed from mp3quran.net.
 * That site lets anyone copy its recordings or use its links: https://www.mp3quran.net/eng/privacy
 */
const QURAN_AUDIO_URL = "https://cdn.mp3quran.net/audio/muhammad-minshawi/r1/002.mp3";

/** How long to wait for the first sound before switching off, for example when the audio server is down. */
const START_TIMEOUT_MS = 30_000;

/**
 * Background Quran recitation. Nothing downloads until the first press of the Audio button.
 * The state follows the player's own events, so the button is also right when a phone pauses the sound itself.
 */
export function useQuranAudio() {
  const ref = useRef<HTMLAudioElement | null>(null);
  const startTimer = useRef<number | undefined>(undefined);
  const [wanted, setWanted] = useState(false);
  const [playing, setPlaying] = useState(false);

  const toggle = useCallback(() => {
    const player = ref.current;
    if (!player) return;
    window.clearTimeout(startTimer.current);

    if (!player.paused) {
      player.pause();
      return;
    }

    // A failed or stuck download never restarts by itself, so begin a fresh one unless the recording is loaded.
    if (player.error || player.readyState === HTMLMediaElement.HAVE_NOTHING) player.load();
    player.volume = 0.7;
    startTimer.current = window.setTimeout(() => player.pause(), START_TIMEOUT_MS);
    player.play().catch(() => player.pause());
  }, []);

  return {
    playing,
    wanted,
    toggle,
    /** Everything the <audio> element needs. */
    player: {
      ref,
      src: QURAN_AUDIO_URL,
      preload: "none" as const,
      loop: true,
      onPlay: () => setWanted(true),
      onPlaying: () => {
        window.clearTimeout(startTimer.current);
        setPlaying(true);
      },
      onWaiting: () => setPlaying(false),
      onError: () => ref.current?.pause(),
      onPause: () => {
        window.clearTimeout(startTimer.current);
        setWanted(false);
        setPlaying(false);
      },
    },
  };
}
