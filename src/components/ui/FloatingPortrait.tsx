"use client";

import { motion } from "framer-motion";
import { useSite } from "@/components/layout/SiteProvider";
import { asset } from "@/lib/asset";

type Props = {
  alt: string;
  size?: "hero" | "about";
  cursorLabel?: string;
  caption?: string;
  onClick?: () => void;
};

/** Circular portrait with smooth up-and-down floating motion (respects reduced-motion setting). */
export function FloatingPortrait({
  alt,
  size = "hero",
  cursorLabel,
  caption,
  onClick,
}: Props) {
  const { motion: motionOn } = useSite();

  const dimensions =
    size === "hero"
      ? "size-22 max-sm:p-1 sm:size-52 lg:size-64"
      : "size-56 sm:size-64 md:size-72";

  const frame = (
    <motion.div
      animate={motionOn ? { y: [0, -10, 0] } : { y: 0 }}
      transition={
        motionOn
          ? { duration: 4.4, repeat: Infinity, ease: "easeInOut" }
          : { duration: 0 }
      }
      className="flex flex-col items-center"
    >
      <div
        className={`relative ${dimensions} rounded-full border-2 border-line bg-surface p-2 shadow-[var(--shadow-card)] transition-[border-color,transform] duration-300 ${
          onClick ? "group-hover:scale-[1.03] group-hover:border-accent" : ""
        }`}
      >
        <img
          src={asset("/portrait-circle.webp")}
          alt={alt}
          width={640}
          height={640}
          loading={size === "hero" ? "eager" : "lazy"}
          decoding="async"
          className="size-full rounded-full object-cover"
        />
      </div>
      {caption && (
        <span className="meta mt-4 inline-flex max-sm:hidden items-center gap-1.5 rounded-full border border-line bg-surface-2 px-3.5 py-1 text-xs font-medium text-text transition-colors group-hover:border-accent group-hover:text-accent">
          {caption}
        </span>
      )}
    </motion.div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        data-cursor={cursorLabel}
        aria-label={caption ?? alt}
        className="group inline-flex flex-col items-center rounded-3xl focus-visible:outline-2"
      >
        {frame}
      </button>
    );
  }

  return <div className="inline-flex flex-col items-center">{frame}</div>;
}
