"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useSite } from "@/components/layout/SiteProvider";
import { Magnetic } from "@/components/ui/Magnetic";
import { clientStats, profile, socials, techStats } from "@/data/profile";
import type { AudienceView } from "@/data/types";
import { EXPO_OUT, snappySpring } from "@/lib/motion";
import { scrollToId } from "@/lib/scroll";

const content = {
  client: {
    eyebrow: `${profile.city}, ${profile.country} · Mobile & Web App Developer`,
    headline: "I build mobile apps your customers love to open.",
    sub: "From first screen to Google Play, the App Store, and the web — fast, reliable apps explained in plain English and backed by live products.",
    primaryCta: { label: "See My Work", target: "work" },
    secondaryCta: { label: "Start a Project", target: "contact" },
    stats: clientStats,
  },
  technical: {
    eyebrow: `React Native · React · Flutter · TypeScript · ${profile.city}`,
    headline: "Production mobile & web engineering. Real\u2011time, offline\u2011first, fast.",
    sub: "Currently at Maat building Maat Stays in an Nx/pnpm monorepo (React 19 + React Native / Expo Router). I also ship modular Flutter apps with BLoC/MVVM, real-time messaging, and fast local storage.",
    primaryCta: { label: "Inspect Work & Code", target: "work" },
    secondaryCta: { label: "GitHub Profile", href: socials[0].href },
    stats: techStats,
  },
} as const;

const gateways: {
  id: AudienceView;
  tag: string;
  title: string;
  desc: string;
  meta: string;
}[] = [
  {
    id: "client",
    tag: "01 · Non-technical overview",
    title: "For Clients & Founders",
    desc: "See the real apps I’ve launched, what I can build for you, and how we go from idea to store launch.",
    meta: "Work first · Outcomes · Process",
  },
  {
    id: "technical",
    tag: "02 · Engineering overview",
    title: "For Technical Teams",
    desc: "Explore React Native & React monorepo architecture, Flutter BLoC/MVVM systems, stack matrix, and open-source code.",
    meta: "Specs · Stack · GitHub repos",
  },
];

export function Hero() {
  const { view, setView, play } = useSite();
  const copy = content[view];

  const selectView = (next: AudienceView) => {
    if (next === view) {
      scrollToId("work");
      return;
    }
    play("tick");
    setView(next, { scrollTop: false });
  };

  return (
    <section id="top" className="shell pt-24 pb-16 md:pt-28 md:pb-24">
      {/* Editorial eyebrow (no pulsing pill) */}
      <p className="rise meta flex flex-wrap items-center gap-x-3 gap-y-1">
        <span>{copy.eyebrow}</span>
        <span aria-hidden className="text-line">
          /
        </span>
        <span className="text-text/75">Now at Maat, Cairo</span>
      </p>

      {/* Main kinetic heading */}
      <div className="mt-5 md:mt-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: EXPO_OUT }}
          >
            <h1 className="font-display text-kinetic leading-[0.97] font-extrabold tracking-[-0.035em] text-balance max-w-[17ch]">
              {copy.headline}
            </h1>
            <div className="mt-7 flex flex-col justify-between gap-6 lg:mt-8 lg:flex-row lg:items-end">
              <p className="max-w-2xl text-lead leading-relaxed text-muted text-pretty">
                {copy.sub}
              </p>
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Magnetic>
                  <button
                    type="button"
                    onClick={() => {
                      play("open");
                      scrollToId(copy.primaryCta.target);
                    }}
                    className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-fg shadow-sm transition-transform active:scale-95"
                  >
                    {copy.primaryCta.label}
                    <span aria-hidden>↓</span>
                  </button>
                </Magnetic>
                {(() => {
                  const secondary = copy.secondaryCta;
                  if ("href" in secondary) {
                    return (
                      <a
                        href={secondary.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-12 items-center rounded-full border border-line bg-surface-2 px-6 text-sm font-medium text-text transition-colors hover:border-text"
                      >
                        {secondary.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    );
                  }
                  const target = secondary.target;
                  return (
                    <button
                      type="button"
                      onClick={() => scrollToId(target)}
                      className="inline-flex min-h-12 items-center rounded-full border border-line bg-surface-2 px-6 text-sm font-medium text-text transition-colors hover:border-text"
                    >
                      {secondary.label}
                    </button>
                  );
                })()}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Interactive 2-card section gateway */}
      <div
        role="group"
        aria-label="Choose which section of the portfolio to explore"
        className="rise mt-10 grid gap-4 [animation-delay:0.1s] md:mt-12 md:grid-cols-2 md:gap-5"
      >
        {gateways.map((card) => {
          const active = view === card.id;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => selectView(card.id)}
              aria-pressed={active}
              className={`group relative overflow-hidden rounded-[22px] border p-6 text-left transition-[transform,border-color,background-color,box-shadow] duration-300 hover:-translate-y-0.5 md:p-7 ${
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
                  {active ? "Active view" : "Switch view →"}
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
