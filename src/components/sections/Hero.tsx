"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useSite } from "@/components/layout/SiteProvider";
import { FloatingPortrait } from "@/components/ui/FloatingPortrait";
import { Magnetic } from "@/components/ui/Magnetic";
import { getLocalizedData, uiCopy } from "@/data/i18n";
import { socials } from "@/data/profile";
import type { AudienceView } from "@/data/types";
import { EXPO_OUT, snappySpring } from "@/lib/motion";
import { scrollToId } from "@/lib/scroll";

export function Hero() {
  const { view, setView, play, lang, isRtl } = useSite();
  const t = uiCopy[lang].hero;
  const { profile, clientStats, techStats } = getLocalizedData(lang);
  const arrow = isRtl ? "←" : "→";

  const copy =
    view === "client"
      ? {
          eyebrow: t.clientEyebrow,
          headline: t.clientHeadline,
          sub: t.clientSub,
          primaryLabel: t.clientPrimary,
          secondary: { kind: "scroll" as const, label: t.clientSecondary },
          stats: clientStats,
        }
      : {
          eyebrow: t.techEyebrow,
          headline: t.techHeadline,
          sub: t.techSub,
          primaryLabel: t.techPrimary,
          secondary: { kind: "link" as const, label: t.techSecondary, href: socials[0].href },
          stats: techStats,
        };

  const gateways: { id: AudienceView; tag: string; title: string; desc: string; meta: string }[] = [
    { id: "client", ...t.gateways.client },
    { id: "technical", ...t.gateways.technical },
  ];

  const selectView = (next: AudienceView) => {
    if (next === view) {
      scrollToId("work");
      return;
    }
    play("tick");
    setView(next, { scrollTop: false });
  };

  return (
    <section id="top" className="shell pt-24 pb-16 max-sm:pt-20 md:pt-28 md:pb-24">
      {/* First impression: Personal introduction + floating circular portrait. On phones the portrait
          sits beside the name, so the main button stays on the first screen. */}
      <div className="grid items-center gap-10 max-sm:grid-cols-[auto_minmax(0,1fr)] max-sm:gap-4 lg:grid-cols-12 lg:gap-8">
        {/* Identity & Headline */}
        <div className="max-sm:contents lg:col-span-8">
          <div className="rise flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <p className="font-display text-2xl font-extrabold tracking-[-0.025em] text-text sm:text-3xl">
              {profile.name}
            </p>
            <span aria-hidden className="text-line max-sm:hidden">
              ·
            </span>
            <p className="text-sm font-semibold text-accent sm:text-base">{profile.role}</p>
          </div>

          <p className="rise meta mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 max-sm:col-span-2 max-sm:mt-0 max-sm:text-[0.75rem]">
            <span>{copy.eyebrow}</span>
            <span aria-hidden className="text-line">
              /
            </span>
            <span className="text-text/75">{t.nowAt}</span>
          </p>

          <div className="mt-5 max-sm:col-span-2 max-sm:mt-0 md:mt-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${lang}-${view}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: EXPO_OUT }}
              >
                <h1 className="font-display text-kinetic leading-[0.97] font-extrabold tracking-[-0.035em] text-balance max-w-[16ch] max-sm:text-[min(10vw,2.5rem)] rtl:max-sm:max-w-none rtl:max-sm:text-[min(9vw,2.5rem)]">
                  {copy.headline}
                </h1>
                <p className="mt-6 max-w-2xl text-lead leading-relaxed text-muted text-pretty max-sm:mt-4">
                  {copy.sub}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3 max-sm:mt-5">
                  <Magnetic>
                    <button
                      type="button"
                      onClick={() => {
                        play("open");
                        scrollToId("work");
                      }}
                      className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-fg shadow-sm transition-transform active:scale-95"
                    >
                      {copy.primaryLabel}
                      <span aria-hidden>↓</span>
                    </button>
                  </Magnetic>
                  {copy.secondary.kind === "link" ? (
                    <a
                      href={copy.secondary.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-12 items-center rounded-full border border-line bg-surface-2 px-6 text-sm font-medium text-text transition-colors hover:border-text"
                    >
                      {copy.secondary.label}
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => scrollToId("contact")}
                      className="inline-flex min-h-12 items-center rounded-full border border-line bg-surface-2 px-6 text-sm font-medium text-text transition-colors hover:border-text"
                    >
                      {copy.secondary.label}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => scrollToId("about")}
                    className="inline-flex min-h-12 items-center rounded-full px-4 text-sm font-semibold text-muted transition-colors hover:text-accent"
                  >
                    {t.aboutCta}
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Floating circular portrait (clicks scroll smoothly to #about) */}
        <div className="rise order-first flex justify-center lg:order-last lg:col-span-4 lg:justify-end">
          <FloatingPortrait
            alt={profile.name}
            size="hero"
            cursorLabel={t.portraitCursor}
            caption={t.aboutCta}
            onClick={() => scrollToId("about")}
          />
        </div>
      </div>

      {/* Interactive 2-card section gateway */}
      <div
        role="group"
        aria-label={t.gatewayAria}
        className="rise mt-12 grid gap-4 [animation-delay:0.1s] md:mt-14 md:grid-cols-2 md:gap-5"
      >
        {gateways.map((card) => {
          const active = view === card.id;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => selectView(card.id)}
              aria-pressed={active}
              className={`group relative overflow-hidden rounded-[22px] border p-6 text-start transition-[transform,border-color,background-color,box-shadow] duration-300 hover:-translate-y-0.5 md:p-7 ${
                active
                  ? "border-line bg-surface-2 shadow-[var(--shadow-card)]"
                  : "border-line/80 bg-surface/65 hover:border-muted/60 hover:bg-surface-2/80"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="hero-card-bar"
                  transition={snappySpring}
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-[3px] bg-accent"
                />
              )}
              <div className="flex items-center justify-between gap-3">
                <span className="meta">{card.tag}</span>
                <span
                  className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1 font-mono text-[11px] font-medium transition-colors ${
                    active
                      ? "bg-accent text-accent-fg"
                      : "border border-line bg-surface-2 text-muted group-hover:text-text"
                  }`}
                >
                  {active ? t.activeView : `${t.switchView} ${arrow}`}
                </span>
              </div>
              <h2 className="mt-4 font-display text-xl font-bold tracking-[-0.02em] text-text md:text-2xl">
                {card.title}
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted md:text-[0.9375rem]">
                {card.desc}
              </p>
              <p className="meta mt-4 border-t border-line/70 pt-3 text-xs">{card.meta}</p>
            </button>
          );
        })}
      </div>

      {/* Proof metrics strip */}
      <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-line py-7 md:mt-12 md:grid-cols-4 md:gap-x-8">
        {copy.stats.map((stat) => (
          <div key={stat.value}>
            <dt className="sr-only">{stat.label}</dt>
            <dd className="font-display text-xl font-bold tracking-[-0.02em] text-text sm:text-2xl">
              {stat.value}
            </dd>
            <dd className="mt-1 text-xs leading-snug text-muted sm:text-sm">{stat.label}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
