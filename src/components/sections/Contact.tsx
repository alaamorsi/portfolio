"use client";

import { useSite } from "@/components/layout/SiteProvider";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Magnetic } from "@/components/ui/Magnetic";
import { RevealText } from "@/components/ui/RevealText";
import { getLocalizedData, uiCopy } from "@/data/i18n";
import { socials } from "@/data/profile";
import { asset } from "@/lib/asset";
import { scrollToId } from "@/lib/scroll";

export function Contact() {
  const { view, lang } = useSite();
  const t = uiCopy[lang].contact;
  const { profile } = getLocalizedData(lang);
  const isClient = view === "client";

  return (
    <footer id="contact" className="border-t border-line bg-canvas">
      <div className="shell pt-20 pb-28 md:pt-28 xl:pb-12">
        <p className="meta">{isClient ? t.clientEyebrow : t.techEyebrow}</p>
        <RevealText className="mt-3 font-display text-kinetic leading-[0.98] font-extrabold tracking-[-0.04em] text-text max-w-[14ch]">
          {isClient ? t.clientHeading : t.techHeading}
        </RevealText>
        <p className="mt-5 max-w-xl text-lead leading-relaxed text-muted">
          {isClient ? t.clientSub : t.techSub}
        </p>
        <div className="mt-8 md:mt-10">
          <CopyEmail />
        </div>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-6 md:mt-24">
          <p className="text-sm text-muted">
            {profile.name} ·{" "}
            {lang === "ar"
              ? `${profile.city}، ${profile.country}`
              : `${profile.city}, ${profile.country}`}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Magnetic>
              <a
                href={asset(profile.cvPath)}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-11 items-center text-sm font-medium text-text transition-colors hover:text-accent"
              >
                {t.downloadCv}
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
                </a>
              </Magnetic>
            ))}
            <button
              type="button"
              onClick={() => scrollToId("top")}
              className="min-h-11 text-sm font-medium text-text transition-colors hover:text-accent"
            >
              {t.backToTop} ↑
            </button>
          </div>
        </div>
        <p className="mt-4 text-xs text-balance text-muted">
          {t.recitation}{" "}
          <a
            href="https://www.mp3quran.net"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4 transition-colors hover:text-accent"
          >
            mp3quran.net
          </a>
        </p>
      </div>
    </footer>
  );
}
