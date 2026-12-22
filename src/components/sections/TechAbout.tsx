"use client";

import { MotionReveal } from "@/components/ui/MotionReveal";
import { RevealText } from "@/components/ui/RevealText";
import { profile, timeline } from "@/data/profile";
import { asset } from "@/lib/asset";

export function TechAbout() {
  return (
    <section id="about" className="shell py-20 md:py-28">
      <div className="grid items-center gap-12 md:grid-cols-12">
        <MotionReveal className="md:col-span-4">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-clip rounded-[22px] border border-line bg-surface shadow-[var(--shadow-card)]">
            <img
              src={asset("/portrait.webp")}
              alt={profile.name}
              width={880}
              height={1100}
              loading="lazy"
              className="size-full object-cover"
            />
          </div>
        </MotionReveal>
        <div className="md:col-span-7 md:col-start-6">
          <p className="meta">Background · Team &amp; workflow</p>
          <RevealText
            as="p"
            className="mt-4 text-[clamp(1.2rem,1.8vw,1.65rem)] leading-normal tracking-[-0.015em] text-text"
          >
            {profile.bio}
          </RevealText>
          <p className="mt-6 text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
            Comfortable collaborating inside Agile/Scrum squads with product designers, backend
            engineers, and QA — from code reviews to production incident fixes. Arabic is my first
            language; I work in English at an intermediate level.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={asset(profile.cvPath)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface-2 px-5 text-sm font-semibold text-text transition-colors hover:border-accent hover:text-accent"
            >
              Download latest CV (PDF)
              <span aria-hidden>↗</span>
            </a>
          </div>
        </div>
      </div>

      <div className="mt-16 md:mt-24">
        <table className="w-full text-left">
          <caption className="mb-8 text-left font-display text-xl font-bold tracking-[-0.02em] md:text-2xl">
            Experience and education
          </caption>
          <thead className="sr-only">
            <tr>
              <th>When</th>
              <th>What</th>
              <th>Where</th>
            </tr>
          </thead>
          <tbody>
            {timeline.map(({ period, what, where }) => (
              <tr
                key={what}
                className="grid grid-cols-[7.5rem_1fr] gap-y-1 border-t border-line py-5 md:grid-cols-[11rem_1fr_1fr]"
              >
                <td className="meta pt-0.5 tabular-nums">{period}</td>
                <td className="font-medium text-text sm:text-lg">{what}</td>
                <td className="text-sm text-muted max-md:col-start-2 sm:text-[0.9375rem]">
                  {where}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
