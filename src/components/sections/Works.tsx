"use client";

import { useState } from "react";
import { useSite } from "@/components/layout/SiteProvider";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { RevealText } from "@/components/ui/RevealText";
import { projects } from "@/data/projects";
import { filters, type Filter } from "@/data/types";

/** Uneven column widths and drops, so the grid never settles into rows. */
const rhythm = [
  "md:col-span-7",
  "md:col-span-5 md:mt-32",
  "md:col-span-5",
  "md:col-span-7 md:mt-20",
  "md:col-span-8 md:col-start-3",
];

export function Works() {
  const { play } = useSite();
  const [filter, setFilter] = useState<Filter>("All");
  const shown = projects.filter((project) => filter === "All" || project.tags.includes(filter));

  return (
    <section id="work" className="shell pb-24 md:pb-36">
      <RevealText className="font-display text-title leading-tight font-bold tracking-[-0.03em]">Selected work</RevealText>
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
            className={`min-h-11 rounded-full px-5 text-sm transition-colors ${filter === name ? "bg-text text-ink" : "text-muted hover:text-text"}`}
          >
            {name}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">{shown.length} projects shown</p>
      <div className="grid gap-x-6 gap-y-16 md:grid-cols-12 md:gap-y-24 lg:gap-x-10">
        {shown.map((project, index) => (
          <ProjectCard key={project.slug} project={project} className={rhythm[index % rhythm.length]} />
        ))}
      </div>
    </section>
  );
}
