"use client";

import { useSite } from "@/components/layout/SiteProvider";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { RevealText } from "@/components/ui/RevealText";
import { getLocalizedData, uiCopy } from "@/data/i18n";
import { tools } from "@/data/profile";

export function TechStack() {
  const { lang } = useSite();
  const t = uiCopy[lang].techStack;
  const { skillGroups } = getLocalizedData(lang);

  return (
    <section id="stack" className="overflow-clip pt-20 pb-10 md:pt-28 md:pb-14">
      <div className="shell">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="meta">{t.eyebrow}</p>
            <RevealText className="mt-3 font-display text-title leading-tight font-bold tracking-[-0.03em]">
              {t.title}
            </RevealText>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">{t.subtitle}</p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-[22px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <MotionReveal key={group.category} delay={(index % 3) * 0.05} y={16}>
              <article className="flex h-full flex-col justify-start bg-surface-2 p-6 transition-colors hover:bg-surface sm:p-7">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-lg font-bold tracking-[-0.015em] text-text">
                      {group.category}
                    </h3>
                    <span className="font-mono text-[11px] text-accent">0{index + 1}</span>
                  </div>
                  <p className="meta mt-1 text-xs">{group.subtitle}</p>
                </div>
                <ul dir="ltr" className="mt-5 flex flex-wrap gap-2 rtl:justify-end">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-xs text-text/90"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>

      {/* Smooth marquee strip (dir="ltr" so infinite -50% loop stays seamless in RTL) */}
      <div
        dir="ltr"
        className="mt-16 border-y border-line py-5 md:mt-20"
        aria-label={`Tools: ${tools.join(", ")}`}
        role="img"
      >
        <div className="flex w-max animate-[marquee_48s_linear_infinite] hover:[animation-play-state:paused] motion-off:animate-none">
          {[0, 1].map((copy) => (
            <p
              key={copy}
              className="flex shrink-0 font-display text-lg font-bold text-muted/85 md:text-2xl"
            >
              {tools.map((tool) => (
                <span key={tool} className="px-6 md:px-9">
                  {tool}
                </span>
              ))}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
