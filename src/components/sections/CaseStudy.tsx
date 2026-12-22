"use client";

import { AnimatePresence } from "framer-motion";
import { useSite } from "@/components/layout/SiteProvider";
import { CaseBody } from "@/components/sections/CaseBody";
import { Overlay } from "@/components/ui/Overlay";
import { projects } from "@/data/projects";

/** Opens the project named in the address as a panel over the page. */
export function CaseStudy() {
  const { project: route } = useSite();
  const index = projects.findIndex((project) => project.slug === route.slug);
  const project = projects[index];

  return (
    <AnimatePresence>
      {project && (
        <Overlay
          key="case"
          label={`${project.title} case study`}
          onClose={route.close}
          hidden={{ clipPath: "inset(100% 0% 0% 0%)" }}
          shown={{ clipPath: "inset(0% 0% 0% 0%)" }}
          className="inset-0 overflow-y-auto overscroll-contain bg-canvas text-text"
        >
          <CaseBody
            key={project.slug}
            project={project}
            next={projects[(index + 1) % projects.length]}
          />
        </Overlay>
      )}
    </AnimatePresence>
  );
}
