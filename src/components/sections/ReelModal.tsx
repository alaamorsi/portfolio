"use client";

import type { RefObject } from "react";
import { useSite } from "@/components/layout/SiteProvider";
import { Overlay } from "@/components/ui/Overlay";
import { uiCopy } from "@/data/i18n";
import { timecode, usePlayer } from "@/hooks/usePlayer";
import { asset } from "@/lib/asset";

type Props = { origin: string; onClose: () => void; returnFocus: RefObject<HTMLElement | null> };

const control =
  "min-h-11 min-w-20 rounded-full border border-[#2d2d36] bg-[#16161c] px-4 text-sm font-medium text-[#f4f2ed] transition-colors hover:border-[#f4f2ed]";

export function ReelModal({ origin, onClose, returnFocus }: Props) {
  const { lang } = useSite();
  const t = uiCopy[lang].showreel;
  const player = usePlayer();

  return (
    <Overlay
      label={t.playReel}
      onClose={onClose}
      returnFocus={returnFocus}
      hidden={{ clipPath: origin }}
      shown={{ clipPath: "inset(0px 0px 0px 0px round 0px)" }}
      className="inset-0 flex flex-col bg-[#09090b]"
    >
      <button
        type="button"
        tabIndex={-1}
        aria-hidden
        onClick={player.toggle}
        data-cursor={player.playing ? t.pauseCursor : t.playCursor}
        className="grid min-h-0 flex-1 place-items-center"
      >
        <video
          ref={player.ref}
          src={asset("/showreel.mp4")}
          poster={asset("/showreel.webp")}
          loop
          playsInline
          preload="metadata"
          className="size-full object-contain"
        />
      </button>
      <div className="flex flex-wrap items-center gap-3 border-t border-[#24242b] bg-[#09090b] p-4 md:flex-nowrap md:gap-5 md:p-6">
        <button type="button" className={control} onClick={player.toggle}>
          {player.playing ? t.pause : t.play}
        </button>
        <input
          dir="ltr"
          type="range"
          min={0}
          max={player.duration || 1}
          step={0.05}
          value={player.time}
          onChange={(event) => player.seek(Number(event.target.value))}
          aria-label={t.playReel}
          aria-valuetext={`${timecode(player.time)} / ${timecode(player.duration)}`}
          className="h-11 min-w-0 flex-1 accent-accent max-md:order-first max-md:basis-full"
        />
        <span dir="ltr" className="font-mono text-xs tabular-nums text-[#a1a1aa]">
          {timecode(player.time)} / {timecode(player.duration)}
        </span>
        <button type="button" className={control} onClick={player.toggleMute}>
          {player.muted ? t.unmute : t.mute}
        </button>
        <button type="button" className={`${control} max-md:ms-auto`} onClick={onClose}>
          {t.close}
        </button>
      </div>
    </Overlay>
  );
}
