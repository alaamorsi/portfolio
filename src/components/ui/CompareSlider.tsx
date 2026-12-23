"use client";

import { useState } from "react";
import { useSite } from "@/components/layout/SiteProvider";
import { uiCopy } from "@/data/i18n";
import type { Shot } from "@/data/types";
import { asset } from "@/lib/asset";

type Props = { before: Shot; after: Shot; labels: [string, string] };

/** Drag, touch or use the arrow keys to wipe between two real screens. */
export function CompareSlider({ before, after, labels }: Props) {
  const { lang } = useSite();
  const [position, setPosition] = useState(50);
  const size =
    before.shape === "phone" ? { width: 390, height: 844 } : { width: 1280, height: 800 };

  return (
    <div
      data-cursor={uiCopy[lang].caseStudy.dragCursor}
      dir="ltr"
      className={`relative mx-auto touch-pan-y overflow-clip rounded-2xl border border-line bg-surface shadow-[var(--shadow-card)] select-none focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-accent ${
        before.shape === "phone" ? "max-w-sm" : ""
      }`}
    >
      <img
        src={asset(before.src)}
        alt={before.alt}
        {...size}
        loading="lazy"
        className="block h-auto w-full"
      />
      <img
        src={asset(after.src)}
        alt={after.alt}
        {...size}
        loading="lazy"
        className="absolute inset-0 size-full"
        style={{ clipPath: `inset(0 0 0 ${position}%)` }}
      />
      <div aria-hidden className="absolute inset-0" style={{ transform: `translateX(${position}%)` }}>
        <span className="absolute inset-y-0 -left-px w-0.5 bg-accent" />
        <span className="absolute top-1/2 grid size-11 -translate-1/2 place-items-center rounded-full bg-accent font-mono text-accent-fg shadow-md">
          ↔
        </span>
      </div>
      {labels.map((label, index) => (
        <span
          key={label}
          className={`absolute bottom-4 rounded-full border border-line/60 bg-canvas/90 px-3 py-1.5 text-xs font-medium text-text backdrop-blur-sm ${
            index ? "right-4" : "left-4"
          }`}
        >
          {label}
        </span>
      ))}
      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label={`Compare ${labels[0]} and ${labels[1]}`}
        className="absolute inset-0 size-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
