"use client";

import { useSite } from "@/components/layout/SiteProvider";
import { Showreel } from "@/components/sections/Showreel";
import { LinqUpCard } from "@/components/ui/LinqUpCard";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { RevealText } from "@/components/ui/RevealText";
import { Stage } from "@/components/ui/Stage";
import { projects } from "@/data/projects";
import type { Project } from "@/data/types";

function FeaturedStoreRow({ project, reverse = false }: { project: Project; reverse?: boolean }) {
  const { project: route, play } = useSite();
  const openCase = () => {
    play("open");
    route.open(project.slug);
  };

  return (
    <MotionReveal>
      <article className="group grid overflow-hidden rounded-[26px] border border-line bg-surface-2 shadow-[var(--shadow-card)] lg:grid-cols-12">
        {/* Visual column */}
        <div
          data-cursor={project.media ? "VIEW STORY" : undefined}
          className={`relative min-h-[22rem] bg-surface sm:min-h-[26rem] lg:col-span-6 lg:min-h-[30rem] ${
            reverse ? "lg:order-2 lg:border-l lg:border-line" : "lg:border-r lg:border-line"
          } max-lg:border-b max-lg:border-line`}
        >
          {project.media ? (
            <button
              type="button"
              onClick={openCase}
              aria-label={`Open ${project.title} story`}
              className="absolute inset-0 block size-full"
            >
              <Stage media={project.media} />
            </button>
          ) : project.interactiveCard === "linqup-nfc" ? (
            <LinqUpCard />
          ) : null}
        </div>

        {/* Copy column */}
        <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-6 lg:p-11">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="meta">{project.client.category}</span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 font-mono text-[11px] font-medium text-text">
                <span aria-hidden className="size-1.5 rounded-full bg-live" />
                {project.year}
              </span>
            </div>

            <h3 className="mt-5 font-display text-3xl font-bold tracking-[-0.025em] text-text md:text-[2.25rem]">
              {project.title}
            </h3>
            <p className="mt-3 text-lead leading-snug text-text/90">{project.client.tagline}</p>

            <ul className="mt-6 space-y-3 border-t border-line pt-6">
              {project.client.outcomes.map((outcome) => (
                <li key={outcome} className="flex items-start gap-3 text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
                  <span
                    aria-hidden
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                  />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2 pt-2">
            <button
              type="button"
              onClick={openCase}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-text px-4 text-sm font-semibold whitespace-nowrap text-canvas transition-colors hover:bg-accent hover:text-accent-fg"
            >
              Read Full Story
              <span aria-hidden>→</span>
            </button>
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-10 items-center rounded-full border border-line bg-surface/50 px-3.5 text-sm font-medium whitespace-nowrap text-text transition-colors hover:border-accent"
              >
                {link.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
        </div>
      </article>
    </MotionReveal>
  );
}

function SecondaryClientCard({ project, delay }: { project: Project; delay: number }) {
  const { project: route, play } = useSite();
  return (
    <MotionReveal delay={delay}>
      <article
        data-cursor="VIEW STORY"
        className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-line bg-surface-2 shadow-[var(--shadow-card)] transition-transform duration-300 hover:-translate-y-1"
      >
        <div className="relative h-[clamp(17rem,26vw,22rem)] overflow-clip border-b border-line bg-surface">
          {project.media && <Stage media={project.media} />}
          {project.client.interactiveBadge && (
            <span className="absolute right-4 bottom-4 rounded-full border border-line bg-canvas/90 px-3 py-1 font-mono text-[11px] font-medium text-text backdrop-blur-sm">
              {project.client.interactiveBadge}
            </span>
          )}
        </div>
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <div className="flex items-baseline justify-between gap-4">
            <span className="meta">{project.client.category}</span>
            <span className="meta shrink-0">{project.year}</span>
          </div>
          <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] text-text">
            <button
              type="button"
              onClick={() => {
                play("open");
                route.open(project.slug);
              }}
              className="text-left after:absolute after:inset-0"
            >
              {project.title}
            </button>
          </h3>
          <p className="mt-2 text-[0.9375rem] leading-relaxed text-muted">
            {project.client.tagline}
          </p>
          <p className="mt-4 flex-1 border-t border-line/70 pt-4 text-sm text-text/85">
            {project.client.outcomes[0]}
          </p>
          <div className="mt-5 flex items-center justify-between gap-4 text-sm font-semibold text-accent">
            <span>View story</span>
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </div>
        </div>
      </article>
    </MotionReveal>
  );
}

/** Client-first view: Showreel followed immediately by live store results and plain-English case studies. */
export function ClientShowcase() {
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);

  return (
    <>
      <Showreel />
      <section id="work" className="shell pb-24 md:pb-32">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="meta">Selected results · Proof before promises</p>
            <RevealText className="mt-3 font-display text-title leading-tight font-bold tracking-[-0.03em]">
              Real apps I’ve built
            </RevealText>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted md:text-[0.9375rem]">
            Start with the finished products — live on Google Play and the App Store, plus focused
            apps solving real everyday problems.
          </p>
        </div>

        {/* Featured live commercial apps */}
        <div className="mt-12 space-y-8 md:mt-16 md:space-y-10">
          {featured.map((project, index) => (
            <FeaturedStoreRow key={project.slug} project={project} reverse={index === 1} />
          ))}
        </div>

        {/* More apps built */}
        <div className="mt-16 md:mt-20">
          <div className="mb-8 flex items-baseline justify-between gap-4 border-b border-line pb-4">
            <h3 className="font-display text-xl font-bold tracking-[-0.02em] md:text-2xl">
              More apps I’ve designed &amp; built
            </h3>
            <span className="meta">{more.length} projects</span>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
            {more.map((project, index) => (
              <SecondaryClientCard
                key={project.slug}
                project={project}
                delay={(index % 2) * 0.08}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
