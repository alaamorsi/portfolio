"use client";

import { useEffect, useState } from "react";
import { useSite } from "@/components/layout/SiteProvider";
import { AudienceSwitcher } from "@/components/ui/AudienceSwitcher";
import { Magnetic } from "@/components/ui/Magnetic";
import { profile } from "@/data/profile";
import { useClock } from "@/hooks/useClock";
import { scrollToId } from "@/lib/scroll";

function Toggle({ label, on, onClick }: { label: string; on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className="meta flex min-h-9 items-center gap-1.5 rounded-full px-2.5 text-xs transition-colors hover:text-text"
    >
      <span
        aria-hidden
        className={`size-1.5 rounded-full transition-colors ${on ? "bg-accent" : "bg-line"}`}
      />
      <span className="hidden sm:inline">{label}</span>
      <span className="sr-only sm:hidden">{label}</span>
      {label === "Sound" ? (
        <svg
          viewBox="0 0 16 16"
          aria-hidden
          className="size-3.5 sm:hidden"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2.5 6.2h2.2l3-2.5v8.6l-3-2.5H2.5z" />
          {on ? (
            <path d="M10.5 5.3a3.6 3.6 0 0 1 0 5.4" />
          ) : (
            <path d="M10.5 6.5l3 3m0-3l-3 3" />
          )}
        </svg>
      ) : (
        <svg
          viewBox="0 0 16 16"
          aria-hidden
          className="size-3.5 sm:hidden"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2.5 11.5c2.2-5 4-7 5.5-4s3.3 1 5.5-4" />
        </svg>
      )}
    </button>
  );
}

function ThemeToggle({ theme, onToggle }: { theme: "light" | "dark"; onToggle: () => void }) {
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="meta flex min-h-9 items-center gap-1.5 rounded-full px-2.5 text-xs text-text transition-colors hover:text-accent"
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
      <span className="hidden sm:inline">{isDark ? "Light" : "Dark"}</span>
    </button>
  );
}

/** Isolated clock component so ticks only re-render the time text. */
function Clock() {
  return <time>{useClock(profile.timeZone)}</time>;
}

export function Nav() {
  const site = useSite();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const sectionLinks =
    site.view === "client"
      ? [
          { id: "work", label: "Work" },
          { id: "services", label: "Services" },
          { id: "contact", label: "Contact" },
        ]
      : [
          { id: "work", label: "Work" },
          { id: "stack", label: "Stack" },
          { id: "contact", label: "Contact" },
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
        <div className="shell flex h-16 items-center justify-between gap-3 md:h-[4.5rem] lg:grid lg:grid-cols-[1fr_auto_1fr]">
          {/* Left: Monogram + live Cairo clock */}
          <div className="flex items-center gap-2.5">
            <Magnetic>
              <button
                type="button"
                onClick={() => scrollToId("top")}
                aria-label="Back to top"
                className="grid size-10 place-items-center rounded-full bg-text font-display text-sm font-bold text-canvas transition-transform active:scale-95"
              >
                {profile.mark}
              </button>
            </Magnetic>
            <p className="meta hidden h-10 items-center rounded-full border border-line bg-surface-2/80 px-3.5 whitespace-pre tabular-nums sm:flex">
              {profile.city} <Clock />
            </p>
          </div>

          {/* Center: Desktop Audience Switcher */}
          <div className="hidden lg:flex lg:justify-center">
            <AudienceSwitcher idPrefix="nav" />
          </div>

          {/* Right: Contextual links + utility toggles */}
          <div className="flex items-center justify-self-end gap-2">
            <nav aria-label="Page sections" className="hidden items-center xl:flex">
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
              <ThemeToggle theme={site.theme} onToggle={site.toggleTheme} />
              <span aria-hidden className="mx-0.5 h-4 w-px bg-line" />
              <Toggle label="Sound" on={site.sound} onClick={site.toggleSound} />
              <Toggle label="Motion" on={site.motion} onClick={site.toggleMotion} />
            </div>
          </div>
        </div>
      </header>

      {/* Mobile floating dock: Audience Switcher + quick jump buttons */}
      <nav
        aria-label="Quick navigation"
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
          className="flex min-h-9 items-center rounded-full px-3 text-xs font-medium text-text transition-colors hover:bg-surface"
        >
          Work
        </a>
        <a
          href="#contact"
          onClick={(event) => {
            event.preventDefault();
            scrollToId("contact");
          }}
          className="flex min-h-9 items-center rounded-full px-3 text-xs font-medium text-text transition-colors hover:bg-surface"
        >
          Contact
        </a>
      </nav>
    </>
  );
}
