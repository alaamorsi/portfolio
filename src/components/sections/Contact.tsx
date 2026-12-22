"use client";

import { useSite } from "@/components/layout/SiteProvider";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Magnetic } from "@/components/ui/Magnetic";
import { RevealText } from "@/components/ui/RevealText";
import { profile, socials } from "@/data/profile";
import { asset } from "@/lib/asset";
import { scrollToId } from "@/lib/scroll";

export function Contact() {
  const { view } = useSite();
  const isClient = view === "client";

  return (
    <footer id="contact" className="border-t border-line bg-canvas">
      <div className="shell pt-20 pb-28 md:pt-28 lg:pb-12">
        <p className="meta">
          {isClient ? "Start a project · Cairo & Remote" : "Engineering roles & collaboration"}
        </p>
        <RevealText className="mt-3 font-display text-kinetic leading-[0.98] font-extrabold tracking-[-0.04em] text-text max-w-[14ch]">
          {isClient ? "Ready to build your app?" : "Let’s ship something solid."}
        </RevealText>
        <p className="mt-5 max-w-xl text-lead leading-relaxed text-muted">
          {isClient
            ? "Tell me your idea in a few lines — no technical document needed. I’ll reply with clear next steps."
            : "Open to React Native, React, and Flutter engineering, architecture reviews, and mobile/web delivery roles."}
        </p>
        <div className="mt-8 md:mt-10">
          <CopyEmail />
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-6 md:mt-24">
          <p className="text-sm text-muted">
            {profile.name} · {profile.city}, {profile.country}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Magnetic>
              <a
                href={asset(profile.cvPath)}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-11 items-center text-sm font-medium text-text transition-colors hover:text-accent"
              >
                Download CV
                <span className="sr-only"> (opens PDF in a new tab)</span>
              </a>
            </Magnetic>
            {socials.map(({ label, href }) => (
              <Magnetic key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-11 items-center text-sm font-medium text-text transition-colors hover:text-accent"
                >
                  {label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </Magnetic>
            ))}
            <button
              type="button"
              onClick={() => scrollToId("top")}
              className="min-h-11 text-sm font-medium text-text transition-colors hover:text-accent"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
