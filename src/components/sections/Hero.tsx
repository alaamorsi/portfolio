"use client";

import { motion } from "framer-motion";
import { useSite } from "@/components/layout/SiteProvider";
import { profile } from "@/data/profile";
import { fadeUp, maskUp, stagger } from "@/lib/motion";

const lines = [["Apps", "that"], ["feel", "alive."]];

export function Hero() {
  const { ready } = useSite();
  return (
    <section id="top" className="shell flex min-h-[82svh] flex-col justify-end pt-28 pb-10 md:min-h-[88svh]">
      <motion.div variants={stagger(0.1, 0.25)} initial="hidden" animate={ready ? "show" : "hidden"}>
        <h1 aria-label="Apps that feel alive." className="font-display text-kinetic leading-[0.95] font-bold tracking-[-0.04em]">
          {lines.map((words) => (
            <span key={words[0]} aria-hidden className="flex gap-x-[0.24em]">
              {words.map((word) => (
                <span key={word} className="-mb-[0.14em] overflow-clip pb-[0.14em]">
                  <motion.span variants={maskUp} className="inline-block">{word}</motion.span>
                </span>
              ))}
            </span>
          ))}
        </h1>
        <motion.div variants={fadeUp} className="mt-10 flex flex-col justify-between gap-4 md:mt-14 lg:flex-row lg:items-end">
          <p className="max-w-xl text-lead leading-snug text-balance">
            I&rsquo;m {profile.name}, a Flutter developer in {profile.city}. I build mobile apps and take them all the way to the stores.
          </p>
          <p className="flex items-center gap-3 text-muted">
            <span aria-hidden className="size-2 shrink-0 rounded-full bg-ember" />
            Now at Maat, building Maat Stays
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
