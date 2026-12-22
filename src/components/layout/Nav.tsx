"use client";

import { motion } from "framer-motion";
import { useSite } from "@/components/layout/SiteProvider";
import { Magnetic } from "@/components/ui/Magnetic";
import { profile, sections } from "@/data/profile";
import { useClock } from "@/hooks/useClock";
import { slow } from "@/lib/motion";
import { scrollToId } from "@/lib/scroll";

function Toggle({ label, on, onClick }: { label: string; on: boolean; onClick: () => void }) {
  return (
    <button type="button" aria-pressed={on} onClick={onClick} className="meta flex min-h-11 items-center gap-2 px-2 transition-colors hover:text-text">
      <span aria-hidden className={`size-1.5 rounded-full transition-colors ${on ? "bg-ember" : "bg-line"}`} />
      {label}
    </button>
  );
}

export function Nav() {
  const site = useSite();
  const time = useClock(profile.timeZone);

  const links = sections.map(({ id, label }) => (
    <a
      key={id}
      href={`#${id}`}
      onPointerEnter={() => site.play("tick")}
      onClick={(event) => {
        event.preventDefault();
        scrollToId(id);
      }}
      className="flex min-h-11 items-center px-3 text-sm text-text/80 transition-colors hover:text-text"
    >
      {label}
    </a>
  ));

  return (
    <>
    <motion.header
      className="fixed inset-x-0 top-0 z-50"
      initial={{ y: "-110%" }}
      animate={{ y: site.ready ? 0 : "-110%" }}
      transition={{ ...slow, delay: 0.3 }}
    >
      <div className="shell flex items-center justify-between pt-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <div className="flex items-center gap-2">
          <Magnetic>
            <button type="button" onClick={() => scrollToId("top")} aria-label="Back to top" className="grid size-11 place-items-center rounded-full bg-text font-display text-sm font-bold text-ink">
              {profile.mark}
            </button>
          </Magnetic>
          <p className="meta flex h-11 items-center max-[359px]:hidden rounded-full border border-line bg-card px-4 whitespace-pre tabular-nums"><span className="max-sm:sr-only">{profile.city} </span><time>{time}</time></p>
        </div>
        <nav aria-label="Sections" className="hidden rounded-full border border-line bg-card px-3 lg:flex">{links}</nav>
        <div className="flex justify-self-end rounded-full border border-line bg-card px-2">
          <Toggle label="Sound" on={site.sound} onClick={site.toggleSound} />
          <Toggle label="Motion" on={site.motion} onClick={site.toggleMotion} />
        </div>
      </div>
    </motion.header>
    <nav aria-label="Sections" className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 rounded-full border border-line bg-card px-2 lg:hidden">{links}</nav>
    </>
  );
}
