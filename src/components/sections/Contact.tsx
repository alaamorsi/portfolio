"use client";

import { CopyEmail } from "@/components/ui/CopyEmail";
import { Magnetic } from "@/components/ui/Magnetic";
import { RevealText } from "@/components/ui/RevealText";
import { profile, socials } from "@/data/profile";
import { scrollToId } from "@/lib/scroll";

export function Contact() {
  return (
    <footer id="contact" className="border-t border-line">
      <div className="shell pt-28 pb-28 md:pt-48 lg:pb-10">
        <RevealText className="font-display text-kinetic leading-[0.95] font-bold tracking-[-0.04em]">Let’s ship something.</RevealText>
        <div className="mt-14 md:mt-20"><CopyEmail /></div>
        <div className="mt-24 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-6 md:mt-40">
          <p className="text-sm text-muted">{profile.name}, {profile.city}</p>
          <div className="flex flex-wrap items-center gap-6">
            {socials.map(({ label, href }) => (
              <Magnetic key={href}>
                <a href={href} target="_blank" rel="noreferrer" className="flex min-h-11 items-center transition-colors hover:text-ember">{label}</a>
              </Magnetic>
            ))}
            <button type="button" onClick={() => scrollToId("top")} className="min-h-11 transition-colors hover:text-ember">Back to top</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
