import { useEffect, useRef, useState } from "react";

/** State and controls for the custom video player. */
export function usePlayer() {
  const ref = useRef<HTMLVideoElement>(null);
  const [state, setState] = useState({ playing: false, muted: false, time: 0, duration: 0 });

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const sync = () =>
      setState({ playing: !video.paused, muted: video.muted, time: video.currentTime, duration: video.duration || 0 });
    const events = ["play", "pause", "volumechange", "timeupdate", "loadedmetadata", "seeked"];
    events.forEach((name) => video.addEventListener(name, sync));
    // Browsers may refuse to start with sound, so fall back to muted.
    video.play().catch(() => {
      video.muted = true;
      return video.play().catch(() => undefined);
    });
    sync();
    return () => {
      events.forEach((name) => video.removeEventListener(name, sync));
      video.pause();
    };
  }, []);

  return {
    ref,
    ...state,
    toggle: () => {
      const video = ref.current;
      if (!video) return;
      if (video.paused) video.play().catch(() => undefined);
      else video.pause();
    },
    toggleMute: () => { if (ref.current) ref.current.muted = !ref.current.muted; },
    seek: (time: number) => { if (ref.current) ref.current.currentTime = time; },
  };
}

export const timecode = (seconds: number) =>
  `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
