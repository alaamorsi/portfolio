"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useState, type PointerEvent } from "react";
import { useSite } from "@/components/layout/SiteProvider";
import { EXPO_OUT, snappySpring } from "@/lib/motion";

type Mode = "nfc" | "qr";

/** Crisp deterministic SVG QR-inspired geometric matrix representing instant contact scan. */
function QrVisual() {
  const dots = [
    "1110111",
    "1011001",
    "1110110",
    "0101011",
    "1010100",
    "1101101",
    "0110011",
  ];
  return (
    <svg
      viewBox="0 0 112 112"
      aria-label="Contact QR code preview"
      className="size-24 rounded-lg bg-surface-2 p-2 text-text shadow-sm"
    >
      {/* Top-left finder */}
      <rect x="4" y="4" width="28" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="5" />
      <rect x="13" y="13" width="10" height="10" rx="2" fill="currentColor" />
      {/* Top-right finder */}
      <rect x="80" y="4" width="28" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="5" />
      <rect x="89" y="13" width="10" height="10" rx="2" fill="currentColor" />
      {/* Bottom-left finder */}
      <rect x="4" y="80" width="28" height="28" rx="4" fill="none" stroke="currentColor" strokeWidth="5" />
      <rect x="13" y="89" width="10" height="10" rx="2" fill="currentColor" />
      {/* Data matrix cells */}
      {dots.map((row, r) =>
        row.split("").map((cell, c) =>
          cell === "1" ? (
            <rect
              key={`${r}-${c}`}
              x={40 + c * 9.5}
              y={40 + r * 9.5}
              width="7"
              height="7"
              rx="1.5"
              fill={r === 2 && c === 3 ? "var(--accent)" : "currentColor"}
            />
          ) : null,
        ),
      )}
      {/* Upper bridge bits */}
      <rect x="42" y="8" width="8" height="8" rx="1.5" fill="currentColor" />
      <rect x="54" y="18" width="8" height="8" rx="1.5" fill="var(--accent)" />
      <rect x="64" y="8" width="8" height="8" rx="1.5" fill="currentColor" />
      {/* Left bridge bits */}
      <rect x="8" y="44" width="8" height="8" rx="1.5" fill="currentColor" />
      <rect x="18" y="56" width="8" height="8" rx="1.5" fill="currentColor" />
      <rect x="8" y="66" width="8" height="8" rx="1.5" fill="var(--accent)" />
    </svg>
  );
}

/** Tactile contactless NFC pulse animation representing tap-to-share interaction. */
function NfcVisual({ motionOn }: { motionOn: boolean }) {
  return (
    <div className="relative grid size-24 place-items-center">
      {motionOn &&
        [0, 0.7, 1.4].map((delay) => (
          <motion.span
            key={delay}
            aria-hidden
            className="absolute inset-0 rounded-full border border-accent/45"
            initial={{ scale: 0.45, opacity: 0.85 }}
            animate={{ scale: 1.35, opacity: 0 }}
            transition={{ duration: 2.1, repeat: Infinity, delay, ease: EXPO_OUT }}
          />
        ))}
      <span className="relative grid size-14 place-items-center rounded-full bg-accent text-accent-fg shadow-md">
        <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M8.5 16.5a5 5 0 0 1 0-9" />
          <path d="M12 18.5a8.5 8.5 0 0 1 0-13" />
          <path d="M15.5 20.5a12 12 0 0 1 0-17" />
          <circle cx="5.5" cy="12" r="1.2" fill="currentColor" stroke="none" />
        </svg>
      </span>
    </div>
  );
}

/** Interactive tactile business card micro-showcase for LinqUp (uses real store metrics, no fake app screenshots). */
export function LinqUpCard({ compact = false }: { compact?: boolean }) {
  const { motion: motionOn, play } = useSite();
  const [mode, setMode] = useState<Mode>("nfc");
  const [tapped, setTapped] = useState(false);

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-6, 6]), { stiffness: 260, damping: 24 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [5, -5]), { stiffness: 260, damping: 24 });

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!motionOn || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - rect.left) / rect.width - 0.5);
    py.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetTilt = () => {
    px.set(0);
    py.set(0);
  };

  const switchMode = (next: Mode) => {
    if (next === mode) return;
    play("tick");
    setMode(next);
    setTapped(false);
  };

  const handleSimulate = () => {
    play("open");
    setTapped(true);
    setTimeout(() => setTapped(false), 1800);
  };

  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center ${compact ? "px-5 py-7" : "p-6 sm:p-8"}`}
      style={{ perspective: "1000px" }}
      onPointerMove={handleMove}
      onPointerLeave={resetTilt}
    >
      <motion.div
        style={motionOn ? { rotateX, rotateY, transformStyle: "preserve-3d" } : undefined}
        className="w-full max-w-[23rem] rounded-[24px] border border-line bg-surface-2 p-5 shadow-[var(--shadow-card)] sm:p-6"
      >
        {/* Card Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-display text-lg font-bold tracking-[-0.02em] text-text">LinqUp</p>
            <p className="meta mt-0.5">Digital Business Card</p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-text">
            <span aria-hidden className="size-1.5 rounded-full bg-live" />
            Live
          </span>
        </div>

        {/* Toggle */}
        <div
          role="group"
          aria-label="Preview sharing method"
          className="mt-5 grid grid-cols-2 rounded-full border border-line bg-surface p-1"
          onClick={(e) => e.stopPropagation()}
        >
          {(["nfc", "qr"] as const).map((item) => {
            const active = mode === item;
            return (
              <button
                key={item}
                type="button"
                aria-pressed={active}
                onClick={(e) => {
                  e.stopPropagation();
                  switchMode(item);
                }}
                className={`relative min-h-8 rounded-full text-xs font-medium transition-colors ${
                  active ? "text-accent-fg" : "text-muted hover:text-text"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={compact ? "linqup-compact-mode" : "linqup-mode"}
                    transition={snappySpring}
                    aria-hidden
                    className="absolute inset-0 rounded-full bg-accent"
                  />
                )}
                <span className="relative z-10">{item === "nfc" ? "Tap NFC" : "Scan QR"}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive center */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleSimulate();
          }}
          className="mt-4 flex min-h-[10rem] w-full flex-col items-center justify-center rounded-2xl border border-line/80 bg-surface/70 px-4 py-5 text-center transition-colors hover:border-accent/50"
          aria-label={mode === "nfc" ? "Test tap-to-share animation" : "Test QR scan animation"}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={mode}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.25, ease: EXPO_OUT }}
              className="flex flex-col items-center gap-3"
            >
              {mode === "nfc" ? <NfcVisual motionOn={motionOn} /> : <QrVisual />}
              <span className="text-xs font-medium text-muted">
                {tapped
                  ? mode === "nfc"
                    ? "Contact card ready to share"
                    : "QR ready to scan"
                  : mode === "nfc"
                    ? "Hold near phone to share"
                    : "Point camera to save contact"}
              </span>
            </motion.div>
          </AnimatePresence>
        </button>

        {/* Real metrics strip */}
        <dl className="mt-5 grid grid-cols-3 divide-x divide-line border-t border-line pt-4 text-center">
          <div className="pr-2">
            <dt className="sr-only">Connections impact</dt>
            <dd className="font-display text-sm font-bold text-text sm:text-base">2×</dd>
            <dd className="mt-0.5 text-[11px] text-muted">Connections</dd>
          </div>
          <div className="px-2">
            <dt className="sr-only">Startup speed gain</dt>
            <dd className="font-display text-sm font-bold text-text sm:text-base">-45%</dd>
            <dd className="mt-0.5 text-[11px] text-muted">Startup</dd>
          </div>
          <div className="pl-2">
            <dt className="sr-only">Platforms</dt>
            <dd className="font-display text-sm font-bold text-text sm:text-base">iOS/And</dd>
            <dd className="mt-0.5 text-[11px] text-muted">Both stores</dd>
          </div>
        </dl>
      </motion.div>

      <p className="mt-4 text-center font-mono text-[11px] text-muted">
        Interactive preview · Live on App Store &amp; Google Play
      </p>
    </div>
  );
}
