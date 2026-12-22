"use client";

import type { RefObject } from "react";
import { Overlay } from "@/components/ui/Overlay";
import { timecode, usePlayer } from "@/hooks/usePlayer";
import { asset } from "@/lib/asset";

type Props = { origin: string; onClose: () => void; returnFocus: RefObject<HTMLElement | null> };

const control = "min-h-11 min-w-20 rounded-full border border-line bg-card px-4 text-sm transition-colors hover:border-text";

export function ReelModal({ origin, onClose, returnFocus }: Props) {
  const player = usePlayer();
  return (
    <Overlay
      label="Showreel"
      onClose={onClose}
      returnFocus={returnFocus}
      hidden={{ clipPath: origin }}
      shown={{ clipPath: "inset(0px 0px 0px 0px round 0px)" }}
      className="inset-0 flex flex-col bg-ink"
    >
      <button type="button" tabIndex={-1} aria-hidden onClick={player.toggle} data-cursor={player.playing ? "PAUSE" : "PLAY"} className="grid min-h-0 flex-1 place-items-center">
        <video ref={player.ref} src={asset("/showreel.mp4")} poster={asset("/showreel.webp")} loop playsInline preload="metadata" className="size-full object-contain" />
      </button>
      <div className="flex flex-wrap items-center gap-3 p-4 md:flex-nowrap md:gap-5 md:p-6">
        <button type="button" className={control} onClick={player.toggle}>{player.playing ? "Pause" : "Play"}</button>
        <input
          type="range"
          min={0}
          max={player.duration || 1}
          step={0.05}
          value={player.time}
          onChange={(event) => player.seek(Number(event.target.value))}
          aria-label="Position in the showreel"
          aria-valuetext={`${timecode(player.time)} of ${timecode(player.duration)}`}
          className="h-11 min-w-0 flex-1 accent-ember max-md:order-first max-md:basis-full"
        />
        <span className="meta tabular-nums">{timecode(player.time)} / {timecode(player.duration)}</span>
        <button type="button" className={control} onClick={player.toggleMute}>{player.muted ? "Unmute" : "Mute"}</button>
        <button type="button" className={`${control} max-md:ml-auto`} onClick={onClose}>Close</button>
      </div>
    </Overlay>
  );
}
