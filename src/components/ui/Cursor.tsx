"use client";

import { useEffect, useRef, useState } from "react";
import { useSite } from "@/components/layout/SiteProvider";
import { useFinePointer } from "@/hooks/useMediaQuery";

/** A small label beside the pointer over [data-cursor]. It moves with the pointer, with no delay. */
export function Cursor() {
  const finePointer = useFinePointer();
  const { motion } = useSite();
  const enabled = finePointer && motion;
  const tag = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (!enabled) return;
    const over = (event: PointerEvent) =>
      setLabel((event.target as Element).closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "");
    const move = ({ clientX, clientY }: PointerEvent) => {
      if (tag.current) {
        tag.current.style.transform = `translate3d(${clientX + 16}px, ${clientY + 18}px, 0)`;
      }
    };
    const leave = () => setLabel("");
    window.addEventListener("pointerover", over, { passive: true });
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointerover", over);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div ref={tag} aria-hidden className="pointer-events-none fixed top-0 left-0 z-[90]">
      {label && (
        <span className="block rounded-full bg-accent px-3.5 py-1.5 font-mono text-xs font-medium tracking-wide whitespace-nowrap text-accent-fg shadow-md">
          {label}
        </span>
      )}
    </div>
  );
}
