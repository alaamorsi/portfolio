"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useSite } from "@/components/layout/SiteProvider";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { RevealText } from "@/components/ui/RevealText";
import { projects } from "@/data/projects";
import { filters, type Filter } from "@/data/types";
import { quick } from "@/lib/motion";

/** Uneven column widths and drops, so the grid never settles into rows. */
const rhythm = [
  "md:col-span-7",
  "md:col-span-5 md:mt-32",
  "md:col-span-5",
  "md:col-span-7 md:mt-20",
  "md:col-span-8 md:col-start-3",
];

export function Works() {
  const { play, motion: moving } = useSite();
  const [filter, setFilter] = useState<Filter>("All");
  const shown = projects.filter((project) => filter === "All" || project.tags.includes(filter));

  return (
    <section id="work" className="shell pb-32 md:pb-52">
      <RevealText className="font-display text-title leading-none font-bold tracking-[-0.03em]">Selected work</RevealText>
      <div role="group" aria-label="Filter projects" className="mt-8 mb-12 flex flex-wrap gap-1 md:mt-12 md:mb-16">
        {filters.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => {
              play("tick");
              setFilter(name);
            }}
            className={`relative min-h-11 rounded-full px-5 text-sm transition-colors ${filter === name ? "text-ink" : "text-muted hover:text-text"}`}
          >
            {filter === name && <motion.span layoutId="filter" className="absolute inset-0 rounded-full bg-text" transition={quick} />}
            <span className="relative">{name}</span>
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">{shown.length} projects shown</p>
      <div key={String(moving)} className="grid gap-x-6 gap-y-16 md:grid-cols-12 md:gap-y-24 lg:gap-x-10">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((project, index) => (
            <ProjectCard key={project.slug} project={project} className={rhythm[index % rhythm.length]} />
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
