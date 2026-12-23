"use client";

import { AnimatePresence } from "framer-motion";
import { useSite } from "@/components/layout/SiteProvider";
import { CaseBody } from "@/components/sections/CaseBody";
import { Overlay } from "@/components/ui/Overlay";
import { getLocalizedProjects } from "@/data/i18n";

/** Opens the project named in the address as a panel over the page. */
export function CaseStudy() {
  const { project: route, lang } = useSite();
  const localizedProjects = getLocalizedProjects(lang);
  const index = localizedProjects.findIndex((project) => project.slug === route.slug);
  const project = localizedProjects[index];

  return (
    <AnimatePresence>
      {project && (
        <Overlay
          key="case"
          label={project.title}
          onClose={route.close}
          hidden={{ clipPath: "inset(100% 0% 0% 0%)" }}
          shown={{ clipPath: "inset(0% 0% 0% 0%)" }}
          className="inset-0 overflow-y-auto overscroll-contain bg-canvas text-text"
        >
          <CaseBody
            key={`${lang}-${project.slug}`}
            project={project}
            next={localizedProjects[(index + 1) % localizedProjects.length]}
          />
        </Overlay>
      )}
    </AnimatePresence>
  );
}
