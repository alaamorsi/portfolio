"use client";

import { useEffect, useState } from "react";
import { useSite } from "@/components/layout/SiteProvider";
import { AudienceSwitcher } from "@/components/ui/AudienceSwitcher";
import { Magnetic } from "@/components/ui/Magnetic";
import { getLocalizedData, uiCopy } from "@/data/i18n";
import { useClock } from "@/hooks/useClock";
import { scrollToId } from "@/lib/scroll";

function AudioToggle({
  label,
  playing,
  wanted,
  ariaLabel,
  onClick,
}: {
  label: string;
  playing: boolean;
  wanted: boolean;
  ariaLabel: string;
  onClick: () => void;
}) {
  const active = wanted;
  return (
    <button
      type="button"
      data-audio-toggle
      aria-pressed={active}
      aria-label={ariaLabel}
      title={ariaLabel}
      onClick={onClick}
      className="meta flex min-h-9 items-center gap-1.5 rounded-full px-2 text-xs transition-colors hover:text-text sm:px-2.5"
    >
      <span
        aria-hidden
        className={`size-1.5 rounded-full transition-colors ${
          playing ? "bg-accent" : active ? "bg-accent/70" : "bg-line"
        }`}
      />
      <svg
        viewBox="0 0 16 16"
        aria-hidden
        className={`size-3.5 transition-colors ${active ? "text-text" : "text-muted"}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2.5 6.2h2.2l3-2.5v8.6l-3-2.5H2.5z" />
        {active ? (
          <>
            <path d="M10.4 5.5a3.2 3.2 0 0 1 0 5" />
            <path d="M12.4 3.8a5.6 5.6 0 0 1 0 8.4" />
          </>
        ) : (
          <path d="M10.5 6.3l3.2 3.4m0-3.4-3.2 3.4" />
        )}
      </svg>
      <span className="hidden md:inline">{label}</span>
    </button>
  );
}

function MotionToggle({
  label,
  on,
  onClick,
}: {
  label: string;
  on: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className="meta flex min-h-9 items-center gap-1.5 rounded-full px-2 text-xs transition-colors hover:text-text sm:px-2.5"
    >
      <span
        aria-hidden
        className={`size-1.5 rounded-full transition-colors ${on ? "bg-accent" : "bg-line"}`}
      />
      <span className="hidden md:inline">{label}</span>
      <span className="sr-only md:hidden">{label}</span>
      <svg
        viewBox="0 0 16 16"
        aria-hidden
        className="size-3.5 md:hidden"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M2.5 11.5c2.2-5 4-7 5.5-4s3.3 1 5.5-4" />
      </svg>
    </button>
  );
}

function ThemeToggle({
  theme,
  label,
  ariaLabel,
  onToggle,
}: {
  theme: "light" | "dark";
  label: string;
  ariaLabel: string;
  onToggle: () => void;
}) {
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isDark}
      aria-label={ariaLabel}
      title={ariaLabel}
      className="meta flex min-h-9 items-center gap-1.5 rounded-full px-2 text-xs text-text transition-colors hover:text-accent sm:px-2.5"
    >
      {isDark ? (
        <svg
          viewBox="0 0 16 16"
          aria-hidden
          className="size-3.5 text-accent"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="8" cy="8" r="3" />
          <path d="M8 1.75v1.5M8 12.75v1.5M3.58 3.58l1.06 1.06M11.36 11.36l1.06 1.06M1.75 8h1.5M12.75 8h1.5M3.58 12.42l1.06-1.06M11.36 4.64l1.06-1.06" />
        </svg>
      ) : (
        <svg
          viewBox="0 0 16 16"
          aria-hidden
          className="size-3.5 text-accent"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M13.2 9.6A5.5 5.5 0 0 1 6.4 2.8a5.5 5.5 0 1 0 6.8 6.8Z" />
        </svg>
      )}
      <span className="hidden md:inline">{label}</span>
    </button>
  );
}

/** Isolated clock component so ticks only re-render the time text. */
function Clock({ timeZone }: { timeZone: string }) {
  return <time dir="ltr">{useClock(timeZone)}</time>;
}

export function Nav() {
  const site = useSite();
  const [scrolled, setScrolled] = useState(false);
  const t = uiCopy[site.lang].nav;
  const { profile } = getLocalizedData(site.lang);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const sectionLinks =
    site.view === "client"
      ? [
          { id: "work", label: t.work },
          { id: "services", label: t.services },
          { id: "about", label: t.about },
          { id: "contact", label: t.contact },
        ]
      : [
          { id: "work", label: t.work },
          { id: "stack", label: t.stack },
          { id: "about", label: t.about },
          { id: "contact", label: t.contact },
        ];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled
            ? "border-b border-line/70 bg-glass backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="shell flex h-16 items-center justify-between gap-2 md:h-[4.5rem] lg:grid lg:grid-cols-[1fr_auto_1fr]">
          {/* Start: Monogram + live Cairo clock */}
          <div className="flex items-center gap-2.5">
            <Magnetic>
              <button
                type="button"
                onClick={() => scrollToId("top")}
                aria-label={t.backToTop}
                className="grid size-10 place-items-center rounded-full bg-text font-display text-sm font-bold text-canvas transition-transform active:scale-95"
              >
                {profile.mark}
              </button>
            </Magnetic>
            <p className="meta hidden h-10 items-center gap-2 rounded-full border border-line bg-surface-2/80 px-3.5 whitespace-nowrap tabular-nums sm:flex">
              <span>{profile.city}</span>
              <Clock timeZone={profile.timeZone} />
            </p>
          </div>

          {/* Center: Desktop Audience Switcher */}
          <div className="hidden lg:flex lg:justify-center">
            <AudienceSwitcher idPrefix="nav" />
          </div>

          {/* End: Contextual links + language, theme, sound, motion toggles */}
          <div className="flex items-center justify-self-end gap-2">
            <nav aria-label={t.work} className="hidden items-center xl:flex">
              {sectionLinks.map(({ id, label }) => (
                <a
                  key={id}
                  href={`#${id}`}
                  onPointerEnter={() => site.play("tick")}
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToId(id);
                  }}
                  className="flex min-h-9 items-center px-3 text-sm font-medium text-muted transition-colors hover:text-text"
                >
                  {label}
                </a>
              ))}
            </nav>
            <div className="flex items-center rounded-full border border-line bg-surface-2/80 px-1 py-0.5">
              <button
                type="button"
                onClick={site.toggleLang}
                aria-label={t.switchLangAria}
                title={t.switchLangAria}
                className="flex min-h-9 items-center rounded-full px-2.5 text-xs font-semibold text-text transition-colors hover:text-accent"
              >
                {t.switchLangLabel}
              </button>
              <span aria-hidden className="mx-0.5 h-4 w-px bg-line" />
              <ThemeToggle
                theme={site.theme}
                label={site.theme === "dark" ? t.light : t.dark}
                ariaLabel={site.theme === "dark" ? t.switchToLight : t.switchToDark}
                onToggle={site.toggleTheme}
              />
              <span aria-hidden className="mx-0.5 h-4 w-px bg-line" />
              <AudioToggle
                label={t.sound}
                playing={site.sound}
                wanted={site.soundWanted}
                ariaLabel={site.soundWanted ? t.pauseAudio : t.playAudio}
                onClick={site.toggleSound}
              />
              <MotionToggle label={t.motion} on={site.motion} onClick={site.toggleMotion} />
            </div>
          </div>
        </div>
      </header>

      {/* Mobile floating dock: Audience Switcher + quick jump buttons */}
      <nav
        aria-label={t.work}
        className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-1 rounded-full border border-line bg-glass p-1.5 shadow-[var(--shadow-card)] backdrop-blur-md lg:hidden"
      >
        <AudienceSwitcher idPrefix="dock" compact />
        <span aria-hidden className="mx-0.5 h-5 w-px bg-line" />
        <a
          href="#work"
          onClick={(event) => {
            event.preventDefault();
            scrollToId("work");
          }}
          className="flex min-h-9 items-center rounded-full px-2.5 text-xs font-medium whitespace-nowrap text-text transition-colors hover:bg-surface"
        >
          {t.work}
        </a>
        <a
          href="#about"
          onClick={(event) => {
            event.preventDefault();
            scrollToId("about");
          }}
          className="flex min-h-9 items-center rounded-full px-2.5 text-xs font-medium whitespace-nowrap text-text transition-colors hover:bg-surface"
        >
          {t.about}
        </a>
        <a
          href="#contact"
          onClick={(event) => {
            event.preventDefault();
            scrollToId("contact");
          }}
          className="flex min-h-9 items-center rounded-full px-2.5 text-xs font-medium whitespace-nowrap text-text transition-colors hover:bg-surface"
        >
          {t.contact}
        </a>
      </nav>
    </>
  );
}
