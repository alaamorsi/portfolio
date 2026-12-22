"use client";

import { useSite } from "@/components/layout/SiteProvider";
import { Stage } from "@/components/ui/Stage";
import type { Project } from "@/data/types";
import { useReveal } from "@/hooks/useReveal";

export function ProjectCard({ project, className }: { project: Project; className: string }) {
  const { project: route, play } = useSite();
  const ref = useReveal<HTMLElement>();
  return (
    <article
      ref={ref}
      className={`reveal group relative ${className}`}
      data-cursor="VIEW CASE"
    >
      <div className="relative h-[clamp(22rem,38vw,38rem)] overflow-clip rounded-[20px] border border-line bg-card transition-colors duration-300 group-hover:border-muted">
        <Stage media={project.media} />
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-6">
        <h3 className="font-display text-xl font-bold md:text-2xl">
          <button
            type="button"
            className="text-left after:absolute after:inset-0"
            onClick={() => {
              play("open");
              route.open(project.slug);
            }}
          >
            {project.title}
          </button>
        </h3>
        <p className="meta shrink-0">{project.year}</p>
      </div>
      <p className="mt-2 text-muted">{project.tagline}</p>
      <p className="meta mt-3">{project.context} · {project.stack.slice(0, 3).join(", ")}</p>
    </article>
  );
}
