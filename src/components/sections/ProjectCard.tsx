"use client";

import { motion, useSpring } from "framer-motion";
import type { PointerEvent } from "react";
import { useSite } from "@/components/layout/SiteProvider";
import { Stage } from "@/components/ui/Stage";
import type { Project } from "@/data/types";
import { medium, spring } from "@/lib/motion";

export function ProjectCard({ project, className }: { project: Project; className: string }) {
  const { motion: enabled, project: route, play } = useSite();
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);

  const tilt = (event: PointerEvent<HTMLElement>) => {
    if (!enabled || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    rotateY.set(((event.clientX - box.left) / box.width - 0.5) * 4);
    rotateX.set(((event.clientY - box.top) / box.height - 0.5) * -4);
  };
  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.2 } }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={medium}
      className={`group relative ${className}`}
      onPointerMove={tilt}
      onPointerLeave={reset}
      data-cursor="VIEW CASE"
    >
      <motion.div
        style={{ rotateX, rotateY, transformPerspective: 1200 }}
        className="relative h-[clamp(22rem,40vw,42rem)] overflow-clip rounded-[20px] border border-line bg-card"
      >
        <Stage media={project.media} />
      </motion.div>
      <div className="mt-5 flex items-baseline justify-between gap-6">
        <h3 className="font-display text-2xl font-bold md:text-3xl">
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
    </motion.article>
  );
}
