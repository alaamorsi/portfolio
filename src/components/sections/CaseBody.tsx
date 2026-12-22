"use client";

import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { useSite } from "@/components/layout/SiteProvider";
import { CompareSlider } from "@/components/ui/CompareSlider";
import { Screen } from "@/components/ui/Stage";
import type { Project } from "@/data/types";
import { fadeUp, stagger } from "@/lib/motion";

export function CaseBody({ project, next }: { project: Project; next: Project }) {
  const { project: route } = useSite();
  const top = useRef<HTMLDivElement>(null);
  useEffect(() => {
    top.current?.parentElement?.scrollTo(0, 0);
  }, []);

  const facts = [["Year", project.year], ["For", project.context], ["Role", project.role], ["Built with", project.stack.join(", ")]];
  const heading = "font-display text-xl font-bold md:text-2xl";

  return (
    <motion.div ref={top} variants={stagger(0.08, 0.25)} initial="hidden" animate="show" className="shell pb-24">
      <div className="sticky top-0 z-10 flex justify-end pt-4">
        <button type="button" onClick={route.close} className="min-h-11 rounded-full bg-text px-5 text-sm font-medium text-ink">Close</button>
      </div>
      <motion.h2 variants={fadeUp} className="mt-10 font-display text-title leading-tight font-bold tracking-[-0.03em]">{project.title}</motion.h2>
      <motion.p variants={fadeUp} className="mt-5 max-w-2xl text-lead text-muted">{project.tagline}</motion.p>

      <motion.dl variants={fadeUp} className="mt-12 grid gap-x-8 gap-y-6 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map(([term, value]) => (
          <div key={term}>
            <dt className="text-sm text-muted">{term}</dt>
            <dd className="mt-1">{value}</dd>
          </div>
        ))}
      </motion.dl>

      <motion.div variants={fadeUp} className="mt-14 grid gap-12 md:mt-20 md:grid-cols-2 md:gap-16">
        <div>
          <h3 className={heading}>The brief</h3>
          <p className="mt-5 max-w-prose text-lg leading-relaxed">{project.brief}</p>
        </div>
        <div>
          <h3 className={heading}>What I built</h3>
          <ul className="mt-5 divide-y divide-line border-y border-line">
            {project.built.map((item) => <li key={item} className="py-4 text-lg leading-snug">{item}</li>)}
          </ul>
        </div>
      </motion.div>

      <motion.div variants={fadeUp} className="mt-12 flex flex-wrap gap-3">
        {project.links.map(({ label, href }) => (
          <a key={href} href={href} target="_blank" rel="noreferrer" className="flex min-h-12 items-center rounded-full border border-line px-6 transition-colors hover:border-ember">
            {label}<span className="sr-only"> (opens in a new tab)</span>
          </a>
        ))}
      </motion.div>

        <section className="mt-20 md:mt-28">
          <h3 className={heading}>Screens</h3>
          <div className="mt-8 flex flex-wrap justify-center gap-6 md:gap-10">
            {project.frames.map((shot) => (
              <Screen key={shot.src} shot={shot} className={shot.shape === "phone" ? "w-full max-w-[17rem]" : "w-full"} />
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-prose text-center text-sm text-muted">{project.framesNote}</p>
        </section>

      {project.compare && (
        <section className="mt-20 md:mt-28">
          <h3 className={`${heading} mb-8`}>{project.compare.labels.join(" / ")}</h3>
          <CompareSlider {...project.compare} />
        </section>
      )}

      <button type="button" onClick={() => route.open(next.slug)} className="group mt-24 block w-full border-t border-line pt-8 text-left md:mt-36">
        <span className="text-muted">Next project</span>
        <span className="mt-2 block font-display text-title leading-tight font-bold tracking-[-0.03em] transition-colors group-hover:text-ember">{next.title}</span>
      </button>
    </motion.div>
  );
}
