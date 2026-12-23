"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useSite } from "@/components/layout/SiteProvider";
import { RevealText } from "@/components/ui/RevealText";
import { getLocalizedData, uiCopy } from "@/data/i18n";
import { EXPO_OUT } from "@/lib/motion";

export function TechCapabilities() {
  const { project: route, play, lang, isRtl } = useSite();
  const [active, setActive] = useState(0);
  const t = uiCopy[lang].techCapabilities;
  const { techCapabilities } = getLocalizedData(lang);
  const arrow = isRtl ? "←" : "→";

  const select = (index: number) => {
    if (index !== active) play("tick");
    setActive(index);
  };

  const current = techCapabilities[active];

  return (
    <section id="capabilities" className="border-y border-line bg-surface py-20 md:py-28">
      <div className="shell">
        <p className="meta">{t.eyebrow}</p>
        <RevealText className="mt-3 max-w-4xl font-display text-title leading-tight font-bold tracking-[-0.03em]">
          {t.title}
        </RevealText>

        <div className="mt-12 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5" role="tablist" aria-label={t.title}>
            <ul className="border-t border-line">
              {techCapabilities.map((item, index) => {
                const open = index === active;
                return (
                  <li
                    key={index}
                    className="border-b border-line"
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") select(index);
                    }}
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={open}
                      aria-controls={`tech-cap-${index}`}
                      onClick={() => select(index)}
                      onFocus={() => select(index)}
                      className={`flex w-full items-center justify-between gap-4 py-5 text-start transition-colors ${
                        open ? "text-text" : "text-muted hover:text-text"
                      }`}
                    >
                      <span className="font-display text-xl font-bold tracking-[-0.02em] md:text-2xl">
                        {item.title}
                      </span>
                      <span
                        aria-hidden
                        className={`font-mono text-xs transition-colors ${
                          open ? "text-accent" : "text-line"
                        }`}
                      >
                        0{index + 1}
                      </span>
                    </button>

                    {/* Mobile inline expansion */}
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          id={`tech-cap-${index}`}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.35, ease: EXPO_OUT }}
                          className="overflow-hidden lg:hidden"
                        >
                          <div className="pb-6">
                            <p className="text-sm leading-relaxed text-muted">{item.detail}</p>
                            <div dir="ltr" className="mt-4 flex flex-wrap items-center gap-2 rtl:justify-end">
                              {item.pipeline.map((step, i) => (
                                <span key={step} className="inline-flex items-center gap-2">
                                  <span className="rounded border border-line bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-text">
                                    {step}
                                  </span>
                                  {i < item.pipeline.length - 1 && (
                                    <span aria-hidden className="font-mono text-xs text-accent">
                                      →
                                    </span>
                                  )}
                                </span>
                              ))}
                            </div>
                            <p dir="ltr" className="meta mt-4 text-xs rtl:text-right">
                              {item.tools.join(" · ")}
                            </p>
                            {"slug" in item.proof &&
                              (() => {
                                const slug = item.proof.slug;
                                return (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      play("open");
                                      route.open(slug);
                                    }}
                                    className="mt-4 inline-flex min-h-10 items-center font-mono text-xs font-medium text-accent underline underline-offset-4"
                                  >
                                    {item.proof.label} {arrow}
                                  </button>
                                );
                              })()}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="hidden lg:col-span-7 lg:block">
            <div className="sticky top-28 rounded-[24px] border border-line bg-surface-2 p-9 shadow-[var(--shadow-card)] xl:p-11">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${lang}-${active}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EXPO_OUT }}
                >
                  <p className="font-mono text-xs text-accent">{t.patternLabel(active + 1)}</p>
                  <h3 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-text">
                    {current.title}
                  </h3>
                  <p className="mt-4 max-w-prose text-lg leading-relaxed text-muted">
                    {current.detail}
                  </p>

                  {/* Pipeline flow strip (LTR for technical pipeline reading) */}
                  <div className="mt-8 rounded-2xl border border-line bg-surface p-5">
                    <p className="meta mb-3 text-xs">{t.runtimeFlow}</p>
                    <div dir="ltr" className="flex flex-wrap items-center gap-2.5 rtl:justify-end">
                      {current.pipeline.map((step, i) => (
                        <span key={step} className="inline-flex items-center gap-2.5">
                          <span className="rounded-md border border-line bg-surface-2 px-3 py-1.5 font-mono text-xs text-text">
                            {step}
                          </span>
                          {i < current.pipeline.length - 1 && (
                            <span aria-hidden className="font-mono text-xs text-accent">
                              →
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                    <p dir="ltr" className="meta text-xs">
                      {current.tools.join(" · ")}
                    </p>
                    {(() => {
                      const proof = current.proof;
                      if ("slug" in proof) {
                        const slug = proof.slug;
                        return (
                          <button
                            type="button"
                            onClick={() => {
                              play("open");
                              route.open(slug);
                            }}
                            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-text px-5 text-sm font-semibold text-canvas transition-colors hover:bg-accent hover:text-accent-fg"
                          >
                            {proof.label} {arrow}
                          </button>
                        );
                      }
                      return (
                        <a
                          href={proof.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-text px-5 text-sm font-semibold text-canvas transition-colors hover:bg-accent hover:text-accent-fg"
                        >
                          {proof.label}
                        </a>
                      );
                    })()}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
