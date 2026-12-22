import { useEffect, type RefObject } from "react";

/** Plays a silent loop only while half of it is on screen. Nothing downloads before that, or on a data saver. */
export function useInViewVideo(ref: RefObject<HTMLVideoElement | null>, enabled: boolean) {
  useEffect(() => {
    const video = ref.current;
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (!video || !enabled || connection?.saveData) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => undefined);
        else video.pause();
      },
      { threshold: 0.5 },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [ref, enabled]);
}
