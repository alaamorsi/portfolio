"use client";

import { motion } from "framer-motion";
import { useSite } from "@/components/layout/SiteProvider";
import { uiCopy } from "@/data/i18n";
import type { AudienceView } from "@/data/types";
import { snappySpring } from "@/lib/motion";

type Props = {
  idPrefix: string;
  compact?: boolean;
  scrollTopOnSwitch?: boolean;
  onSwitch?: (next: AudienceView) => void;
};

/** Accessible spring-animated segmented toggle switching between Client and Technical lenses. */
export function AudienceSwitcher({
  idPrefix,
  compact = false,
  scrollTopOnSwitch = true,
  onSwitch,
}: Props) {
  const { view, setView, play, lang } = useSite();
  const t = uiCopy[lang].nav;

  const options: { id: AudienceView; label: string; shortLabel: string }[] = [
    { id: "client", label: t.forClients, shortLabel: t.clientsShort },
    { id: "technical", label: t.forTech, shortLabel: t.techShort },
  ];

  const choose = (next: AudienceView) => {
    if (next === view) return;
    play("tick");
    setView(next, { scrollTop: scrollTopOnSwitch });
    onSwitch?.(next);
  };

  return (
    <div
      role="tablist"
      aria-label={uiCopy[lang].hero.gatewayAria}
      className={`inline-flex items-center rounded-full border border-line bg-surface-2 p-1 shadow-[0_6px_20px_-14px_rgba(0,0,0,0.28)] ${compact ? "gap-0.5" : "gap-1"}`}
    >
      {options.map((opt) => {
        const active = view === opt.id;
        return (
          <button
            key={opt.id}
            id={`${idPrefix}-view-${opt.id}`}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => choose(opt.id)}
            className={`relative rounded-full font-medium transition-colors whitespace-nowrap ${
              compact
                ? "min-h-9 px-[clamp(0.625rem,3vw,0.875rem)] text-[clamp(0.75rem,3.6vw,0.875rem)]"
                : "min-h-9 px-4 text-sm"
            } ${active ? "text-accent-fg" : "text-muted hover:text-text"}`}
          >
            {active && (
              <motion.span
                layoutId={`${idPrefix}-audience-pill`}
                transition={snappySpring}
                aria-hidden
                className="absolute inset-0 rounded-full bg-accent"
              />
            )}
            <span className="relative z-10">{compact ? opt.shortLabel : opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
