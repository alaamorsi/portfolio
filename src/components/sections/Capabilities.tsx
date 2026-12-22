"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { useSite } from "@/components/layout/SiteProvider";
import { RevealText } from "@/components/ui/RevealText";
import { capabilities } from "@/data/profile";
import { medium, wipe } from "@/lib/motion";

function Proof({ proof, onOpen }: { proof: (typeof capabilities)[number]["proof"]; onOpen: (slug: string) => void }) {
  const style = "mt-3 inline-flex min-h-11 items-center underline decoration-ember underline-offset-8";
  if ("href" in proof) return <a href={proof.href} target="_blank" rel="noreferrer" className={style}>{proof.label}</a>;
  return <button type="button" onClick={() => onOpen(proof.slug)} className={style}>{proof.label}</button>;
}

export function Capabilities() {
  const { project: route, play } = useSite();
  const [active, setActive] = useState(0);
  const select = (index: number) => {
    if (index !== active) play("tick");
    setActive(index);
  };

  return (
    <section id="capabilities" className="border-y border-line bg-card py-24 md:py-40">
      <div className="shell">
        <RevealText className="max-w-4xl font-display text-title leading-none font-bold tracking-[-0.03em]">What I do, and where I did it</RevealText>
        <ul className="relative mt-14 md:mt-20 md:min-h-80">
          {capabilities.map((item, index) => {
            const open = index === active;
            return (
              <li key={item.title} className="border-t border-line md:w-1/2" onPointerEnter={(event) => { if (event.pointerType === "mouse") select(index); }}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`capability-${index}`}
                    onClick={() => select(index)}
                    onFocus={() => select(index)}
                    className={`w-full py-6 text-left font-display text-2xl font-bold transition-colors md:text-4xl ${open ? "text-text" : "text-muted"}`}
                  >
                    {item.title}
                  </button>
                </h3>
                <div id={`capability-${index}`} className="md:absolute md:top-0 md:right-0 md:w-[calc(50%-4rem)]">
                  <AnimatePresence initial={false} mode="popLayout">
                    {open && (
                      <motion.div key="detail" variants={wipe} initial="hidden" animate="show" exit={{ opacity: 0 }} transition={medium} className="pb-8 md:pt-7">
                        <p className="max-w-prose text-lg leading-relaxed md:text-2xl md:leading-snug">{item.detail}</p>
                        <p className="meta mt-4">{item.tools.join(", ")}</p>
                        <Proof proof={item.proof} onOpen={route.open} />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
