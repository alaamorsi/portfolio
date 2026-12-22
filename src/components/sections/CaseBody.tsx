"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useSite } from "@/components/layout/SiteProvider";
import { CompareSlider } from "@/components/ui/CompareSlider";
import { LinqUpCard } from "@/components/ui/LinqUpCard";
import { Screen } from "@/components/ui/Stage";
import type { AudienceView, Project } from "@/data/types";
import { EXPO_OUT, fadeUp, snappySpring, stagger } from "@/lib/motion";

export function CaseBody({ project, next }: { project: Project; next: Project }) {
  const { project: route, view: siteView, play } = useSite();
  const [mode, setMode] = useState<AudienceView>(siteView);
  const top = useRef<HTMLDivElement>(null);

  useEffect(() => {
    top.current?.parentElement?.scrollTo(0, 0);
  }, []);

  const switchMode = (nextMode: AudienceView) => {
    if (nextMode === mode) return;
    play("tick");
    setMode(nextMode);
  };

  const facts =
    mode === "client"
      ? [
          ["Year", project.year],
          ["For", project.context],
          ["Category", project.client.category],
          ["Highlight", project.client.highlightMetric ?? project.role],
        ]
      : [
          ["Year", project.year],
          ["Context", project.context],
          ["Role", project.role],
          ["Architecture", project.technical.architecture],
        ];

  const heading = "font-display text-xl font-bold tracking-[-0.02em] text-text md:text-2xl";

  return (
    <motion.div
      ref={top}
      variants={stagger(0.06, 0.18)}
      initial="hidden"
      animate="show"
      className="shell pb-24"
    >
      {/* Sticky top bar with inline mode toggle */}
      <div className="sticky top-0 z-20 -mx-2 flex flex-wrap items-center justify-between gap-3 border-b border-line/70 bg-glass px-2 py-3.5 backdrop-blur-md">
        <div
          role="tablist"
          aria-label="Case study perspective"
          className="inline-flex items-center gap-0.5 rounded-full border border-line bg-surface-2 p-1"
        >
          {(
            [
              { id: "client", label: "Client Story" },
              { id: "technical", label: "Technical Spec" },
            ] as const
          ).map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => switchMode(tab.id)}
                className={`relative min-h-9 rounded-full px-4 text-xs font-medium transition-colors sm:text-sm ${
                  active ? "text-accent-fg" : "text-muted hover:text-text"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="case-mode-pill"
                    transition={snappySpring}
                    aria-hidden
                    className="absolute inset-0 rounded-full bg-accent"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={route.close}
          className="min-h-10 rounded-full bg-text px-5 text-sm font-semibold text-canvas transition-colors hover:bg-accent hover:text-accent-fg"
        >
          Close
        </button>
      </div>

      {/* Header */}
      <motion.div variants={fadeUp} className="mt-10 md:mt-14">
        <p className="meta">
          {mode === "client" ? project.client.category : project.technical.architecture}
        </p>
        <h2 className="mt-3 font-display text-title leading-tight font-bold tracking-[-0.03em] text-text">
          {project.title}
        </h2>
        <p className="mt-4 max-w-2xl text-lead leading-relaxed text-muted">
          {mode === "client" ? project.client.tagline : project.technical.summary}
        </p>
      </motion.div>

      {/* Facts row */}
      <motion.dl
        variants={fadeUp}
        className="mt-10 grid gap-x-8 gap-y-6 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {facts.map(([term, value]) => (
          <div key={term}>
            <dt className="meta text-xs">{term}</dt>
            <dd className="mt-1 font-medium text-text">{value}</dd>
          </div>
        ))}
      </motion.dl>

      {/* Lens-specific body */}
      <AnimatePresence mode="wait">
        <motion.div
          key={mode}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: EXPO_OUT }}
          className="mt-14 grid gap-12 md:mt-20 md:grid-cols-2 md:gap-16"
        >
          {mode === "client" ? (
            <>
              <div>
                <h3 className={heading}>The challenge</h3>
                <p className="mt-5 max-w-prose text-lg leading-relaxed text-muted">
                  {project.client.brief}
                </p>
                {project.client.highlightMetric && (
                  <div className="mt-7 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-4 py-2 font-mono text-xs font-medium text-text">
                    <span aria-hidden className="size-1.5 rounded-full bg-live" />
                    {project.client.highlightMetric}
                  </div>
                )}
              </div>
              <div>
                <h3 className={heading}>What was delivered</h3>
                <ul className="mt-5 divide-y divide-line border-y border-line">
                  {project.client.outcomes.map((item) => (
                    <li key={item} className="flex items-start gap-3 py-4 text-[1.0625rem] leading-snug text-text">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          ) : (
            <>
              <div>
                <h3 className={heading}>Engineering overview</h3>
                <p className="mt-5 max-w-prose text-lg leading-relaxed text-muted">
                  {project.technical.summary}
                </p>
                <div className="mt-8">
                  <h4 className="meta text-xs">Stack</h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.technical.stack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-md border border-line bg-surface px-3 py-1 font-mono text-xs text-text"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div>
                <h3 className={heading}>Technical implementation</h3>
                <ul className="mt-5 divide-y divide-line border-y border-line">
                  {project.technical.built.map((item) => (
                    <li key={item} className="flex items-start gap-3 py-4 text-[1.0625rem] leading-snug text-text">
                      <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>

      {/* External links */}
      <motion.div variants={fadeUp} className="mt-12 flex flex-wrap gap-3">
        {project.links.map(({ label, href }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center rounded-full border border-line bg-surface-2 px-6 text-sm font-medium text-text transition-colors hover:border-accent hover:text-accent"
          >
            {label}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ))}
      </motion.div>

      {/* Screens or LinqUp interactive preview */}
      <section className="mt-20 md:mt-28">
        <h3 className={heading}>
          {project.frames.length > 0 ? "Screens" : "Interactive product preview"}
        </h3>
        {project.frames.length > 0 ? (
          <div className="mt-8 flex flex-wrap justify-center gap-6 md:gap-10">
            {project.frames.map((shot) => (
              <Screen
                key={shot.src}
                shot={shot}
                className={shot.shape === "phone" ? "w-full max-w-[17rem]" : "w-full"}
              />
            ))}
          </div>
        ) : project.interactiveCard === "linqup-nfc" ? (
          <div className="mt-8 rounded-[24px] border border-line bg-surface">
            <LinqUpCard />
          </div>
        ) : null}
        <p className="mx-auto mt-8 max-w-prose text-center text-sm text-muted">
          {project.framesNote}
        </p>
      </section>

      {project.compare && (
        <section className="mt-20 md:mt-28">
          <h3 className={`${heading} mb-8`}>{project.compare.labels.join(" / ")}</h3>
          <CompareSlider {...project.compare} />
        </section>
      )}

      <button
        type="button"
        onClick={() => {
          play("open");
          route.open(next.slug);
        }}
        className="group mt-24 block w-full border-t border-line pt-8 text-left md:mt-32"
      >
        <span className="meta">Next project</span>
        <span className="mt-2 block font-display text-title leading-tight font-bold tracking-[-0.03em] text-text transition-colors group-hover:text-accent">
          {next.title} →
        </span>
      </button>
    </motion.div>
  );
}
