"use client";

import { useSite } from "@/components/layout/SiteProvider";
import { Magnetic } from "@/components/ui/Magnetic";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { uiCopy } from "@/data/i18n";

export function ViewBridge() {
  const { view, setView, play, lang, isRtl } = useSite();
  const t = uiCopy[lang].viewBridge;
  const isClient = view === "client";
  const arrow = isRtl ? "←" : "→";

  const target = isClient ? "technical" : "client";
  const heading = isClient ? t.clientHeading : t.techHeading;
  const body = isClient ? t.clientBody : t.techBody;
  const cta = `${isClient ? t.toTech : t.toClient} ${arrow}`;

  return (
    <section className="shell pb-16 md:pb-24">
      <MotionReveal>
        <div className="flex flex-col justify-between gap-6 rounded-[24px] border border-line bg-surface p-7 sm:p-9 lg:flex-row lg:items-center lg:p-11">
          <div className="max-w-2xl">
            <p className="meta">{isClient ? t.viewingClient : t.viewingTech}</p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-text md:text-3xl">
              {heading}
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-[0.9375rem]">{body}</p>
          </div>
          <Magnetic>
            <button
              type="button"
              onClick={() => {
                play("open");
                setView(target, { scrollTop: true });
              }}
              className="inline-flex min-h-12 shrink-0 items-center rounded-full bg-text px-6 text-sm font-semibold text-canvas transition-colors hover:bg-accent hover:text-accent-fg"
            >
              {cta}
            </button>
          </Magnetic>
        </div>
      </MotionReveal>
    </section>
  );
}
