"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useSite } from "@/components/layout/SiteProvider";
import { RevealText } from "@/components/ui/RevealText";
import { getLocalizedData, uiCopy } from "@/data/i18n";
import { EXPO_OUT } from "@/lib/motion";

export function ClientServices() {
  const { project: route, play, lang, isRtl } = useSite();
  const [active, setActive] = useState(0);
  const t = uiCopy[lang].clientServices;
  const { clientServices } = getLocalizedData(lang);
  const arrow = isRtl ? "←" : "→";

  const select = (index: number) => {
    if (index !== active) play("tick");
    setActive(index);
  };

  const current = clientServices[active];

  return (
    <section id="services" className="border-y border-line bg-surface py-20 md:py-28">
      <div className="shell">
        <div className="max-w-3xl">
          <p className="meta">{t.eyebrow}</p>
          <RevealText className="mt-3 font-display text-title leading-tight font-bold tracking-[-0.03em]">
            {t.title}
          </RevealText>
          <p className="mt-4 max-w-xl text-lead leading-relaxed text-muted">{t.subtitle}</p>
        </div>

        <div className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-12">
          {/* Selector list */}
          <div className="lg:col-span-5" role="tablist" aria-label={t.title}>
            <ul className="border-t border-line">
              {clientServices.map((service, index) => {
                const open = index === active;
                return (
                  <li
                    key={service.number}
                    className="border-b border-line"
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse") select(index);
                    }}
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={open}
                      aria-controls={`client-service-panel-${index}`}
                      onClick={() => select(index)}
                      onFocus={() => select(index)}
                      className="flex w-full items-baseline justify-between gap-4 py-5 text-start transition-colors"
                    >
                      <span className="flex items-baseline gap-4">
                        <span
                          className={`font-mono text-xs tabular-nums transition-colors ${
                            open ? "text-accent" : "text-muted"
                          }`}
                        >
                          {service.number}
                        </span>
                        <span
                          className={`font-display text-xl font-bold tracking-[-0.02em] transition-colors md:text-2xl ${
                            open ? "text-text" : "text-muted hover:text-text"
                          }`}
                        >
                          {service.title}
                        </span>
                      </span>
                      <span
                        aria-hidden
                        className={`text-sm transition-transform duration-300 ${
                          open ? "translate-x-0 text-accent" : "-translate-x-1 rtl:translate-x-1 text-line"
                        }`}
                      >
                        {arrow}
                      </span>
                    </button>

                    {/* Mobile inline panel */}
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          id={`client-service-panel-${index}`}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.35, ease: EXPO_OUT }}
                          className="overflow-hidden lg:hidden"
                        >
                          <div className="pb-6 ps-8">
                            <p className="text-[0.9375rem] leading-relaxed text-muted">
                              {service.summary}
                            </p>
                            <ul className="mt-4 space-y-2">
                              {service.whatYouGet.map((item) => (
                                <li key={item} className="flex items-start gap-2.5 text-sm text-text">
                                  <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                            {"slug" in service.proof &&
                              (() => {
                                const slug = service.proof.slug;
                                return (
                                  <button
                                    type="button"
                                    onClick={() => {
                                      play("open");
                                      route.open(slug);
                                    }}
                                    className="mt-5 inline-flex min-h-10 items-center gap-2 font-semibold text-accent underline underline-offset-4"
                                  >
                                    {service.proof.label} {arrow}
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

          {/* Desktop detail panel */}
          <div className="hidden lg:col-span-7 lg:block">
            <div className="sticky top-28 rounded-[24px] border border-line bg-surface-2 p-9 shadow-[var(--shadow-card)] xl:p-11">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${lang}-${current.number}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EXPO_OUT }}
                >
                  <span className="font-mono text-xs text-accent">
                    {t.serviceOf(current.number)}
                  </span>
                  <h3 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-text">
                    {current.title}
                  </h3>
                  <p className="mt-4 max-w-prose text-lg leading-relaxed text-muted">
                    {current.summary}
                  </p>

                  <div className="mt-8 border-t border-line pt-6">
                    <p className="meta">{t.whatYouGet}</p>
                    <ul className="mt-4 space-y-3">
                      {current.whatYouGet.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-[0.9375rem] text-text">
                          <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6">
                    <p className="text-sm text-muted">
                      <span className="font-medium text-text">{t.bestFor}</span> {current.bestFor}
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
                            {proof.label}
                            <span aria-hidden>{arrow}</span>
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
