"use client";

import { useSite } from "@/components/layout/SiteProvider";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { RevealText } from "@/components/ui/RevealText";
import { getLocalizedData, uiCopy } from "@/data/i18n";
import { asset } from "@/lib/asset";
import { scrollToId } from "@/lib/scroll";

export function ClientProcess() {
  const { lang } = useSite();
  const t = uiCopy[lang].clientProcess;
  const { processSteps, profile, whyChooseMe } = getLocalizedData(lang);

  return (
    <section id="about" className="shell py-20 md:py-32">
      {/* 4-step workflow */}
      <div>
        <p className="meta">{t.workflowEyebrow}</p>
        <RevealText className="mt-3 max-w-3xl font-display text-title leading-tight font-bold tracking-[-0.03em]">
          {t.workflowTitle}
        </RevealText>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <MotionReveal key={step.number} delay={index * 0.06}>
              <article className="flex h-full flex-col justify-between rounded-[22px] border border-line bg-surface-2 p-6 shadow-[var(--shadow-card)]">
                <div>
                  <span className="font-mono text-xs font-medium text-accent">{step.number}</span>
                  <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.02em] text-text">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{step.detail}</p>
                </div>
                <p className="meta mt-6 border-t border-line/70 pt-3 text-xs">{step.note}</p>
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>

      {/* Why choose me + portrait */}
      <div className="mt-20 grid items-center gap-12 border-t border-line pt-16 md:mt-28 md:grid-cols-12 md:pt-20">
        <MotionReveal className="md:col-span-4">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-clip rounded-[24px] border border-line bg-surface shadow-[var(--shadow-card)]">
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
          <p className="meta">{t.whyEyebrow}</p>
          <RevealText className="mt-3 font-display text-title leading-tight font-bold tracking-[-0.03em]">
            {t.whyTitle}
          </RevealText>
          <p className="mt-4 max-w-xl text-lead leading-relaxed text-muted">{profile.clientBio}</p>

          <ul className="mt-8 divide-y divide-line border-y border-line">
            {whyChooseMe.map((point) => (
              <li key={point.title} className="py-5">
                <h3 className="font-display text-lg font-bold text-text">{point.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
                  {point.detail}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => scrollToId("contact")}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-fg shadow-sm transition-transform active:scale-95"
            >
              {t.cta}
              <span aria-hidden>↓</span>
            </button>
            <span className="meta">{t.languages}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
