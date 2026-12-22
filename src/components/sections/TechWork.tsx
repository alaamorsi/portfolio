"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useSite } from "@/components/layout/SiteProvider";
import { LinqUpCard } from "@/components/ui/LinqUpCard";
import { RevealText } from "@/components/ui/RevealText";
import { Stage } from "@/components/ui/Stage";
import { openSourceRepos } from "@/data/profile";
import { projects } from "@/data/projects";
import { techFilters, type Project, type TechFilter } from "@/data/types";
import { EXPO_OUT, snappySpring } from "@/lib/motion";

function TechProjectCard({ project }: { project: Project }) {
  const { project: route, play } = useSite();
  const openSpec = () => {
    play("open");
    route.open(project.slug);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.4, ease: EXPO_OUT }}
      className={`group flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-surface-2 shadow-[var(--shadow-card)] transition-colors hover:border-muted/60 ${
        project.featured ? "lg:col-span-2 lg:grid lg:grid-cols-12" : ""
      }`}
    >
      {/* Visual / Interactive area */}
      <div
        data-cursor={project.media ? "INSPECT SPEC" : undefined}
        className={`relative overflow-clip bg-surface ${
          project.featured
            ? "min-h-[26rem] lg:col-span-6 lg:min-h-[29rem] max-lg:border-b lg:border-r border-line"
            : "h-[clamp(16rem,23vw,20rem)] border-b border-line"
        }`}
      >
        {project.media ? (
          <button
            type="button"
            onClick={openSpec}
            aria-label={`Inspect ${project.title} technical spec`}
            className="absolute inset-0 block size-full"
          >
            <Stage media={project.media} />
          </button>
        ) : project.interactiveCard === "linqup-nfc" ? (
          <LinqUpCard compact />
        ) : null}
      </div>

      {/* Spec column */}
      <div className={`flex flex-1 flex-col justify-between p-6 sm:p-7 ${project.featured ? "lg:col-span-6 lg:p-9" : ""}`}>
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-xs text-accent">{project.technical.architecture}</span>
            <span className="meta shrink-0">{project.year}</span>
          </div>

          <h3 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] text-text md:text-[1.75rem]">
            <button
              type="button"
              onClick={openSpec}
              className="text-left transition-colors hover:text-accent"
            >
              {project.title}
            </button>
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
            {project.technical.summary}
          </p>

          <ul className="mt-5 flex flex-wrap gap-1.5">
            {project.technical.stack.map((item) => (
              <li
                key={item}
                className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[11px] text-text/90"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line/80 pt-4">
          <div className="flex flex-wrap items-center gap-2">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-9 items-center rounded-full border border-line px-3.5 font-mono text-xs text-text transition-colors hover:border-accent hover:text-accent"
              >
                {link.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={openSpec}
            className="inline-flex min-h-9 items-center gap-1.5 font-mono text-xs font-medium text-accent transition-transform group-hover:translate-x-0.5"
          >
            Inspect spec →
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export function TechWork() {
  const { play } = useSite();
  const [filter, setFilter] = useState<TechFilter>("All");

  const shown = projects.filter(
    (project) => filter === "All" || project.technical.tags.includes(filter),
  );

  return (
    <section id="work" className="shell pb-24 md:pb-32">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <p className="meta">Engineering portfolio · Architecture &amp; shipping</p>
          <RevealText className="mt-3 font-display text-title leading-tight font-bold tracking-[-0.03em]">
            Shipped systems &amp; engineering work
          </RevealText>
        </div>

        {/* Filter tabs */}
        <div
          role="group"
          aria-label="Filter engineering projects"
          className="flex shrink-0 flex-wrap gap-1 rounded-2xl border border-line bg-surface p-1 sm:rounded-full"
        >
          {techFilters.map((name) => {
            const active = filter === name;
            return (
              <button
                key={name}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  if (name !== filter) play("tick");
                  setFilter(name);
                }}
                className={`relative min-h-9 rounded-full px-3.5 font-mono text-xs whitespace-nowrap transition-colors ${
                  active ? "text-accent-fg" : "text-muted hover:text-text"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="tech-filter-pill"
                    transition={snappySpring}
                    aria-hidden
                    className="absolute inset-0 rounded-full bg-accent"
                  />
                )}
                <span className="relative z-10">{name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p role="status" className="sr-only">
        {shown.length} engineering projects shown
      </p>

      <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-7">
        <AnimatePresence mode="popLayout">
          {shown.map((project) => (
            <TechProjectCard key={project.slug} project={project} />
          ))}
        </AnimatePresence>
      </div>

      {/* More open-source & academic repos */}
      <div className="mt-16 md:mt-20">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-4">
          <h3 className="font-display text-xl font-bold tracking-[-0.02em] md:text-2xl">
            More open-source &amp; academic work
          </h3>
          <p className="meta">Commercial repos (Maat Stays, LinqUp) are private</p>
        </div>

        <div className="divide-y divide-line border-b border-line">
          {openSourceRepos.map((repo) => (
            <div
              key={repo.name}
              className="grid gap-3 py-5 md:grid-cols-12 md:items-center md:gap-6"
            >
              <div className="md:col-span-3">
                <p className="font-display text-lg font-bold text-text">{repo.name}</p>
                <p className="meta mt-0.5 text-xs">{repo.context}</p>
              </div>
              <p className="text-sm leading-relaxed text-muted md:col-span-5">{repo.description}</p>
              <div className="flex flex-wrap gap-1.5 md:col-span-2">
                {repo.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-line bg-surface px-2 py-0.5 font-mono text-[11px] text-text/85"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="md:col-span-2 md:text-right">
                {repo.href ? (
                  <a
                    href={repo.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-9 items-center font-mono text-xs text-accent underline underline-offset-4 hover:text-text"
                  >
                    GitHub →<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <span className="font-mono text-xs text-muted">{repo.note}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
