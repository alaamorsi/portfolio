import type Lenis from "lenis";

let lenis: Lenis | undefined;

export const setLenis = (instance?: Lenis) => {
  lenis = instance;
};

export function scrollToId(id: string) {
  const target = id === "top" ? document.body : document.getElementById(id);
  if (!target) return;
  if (lenis) lenis.scrollTo(id === "top" ? 0 : target, { offset: id === "top" ? 0 : -40 });
  else target.scrollIntoView({ block: "start" });
}

/** Freezes the page behind an overlay and keeps focus out of it. */
export function lockPage(locked: boolean) {
  document.getElementById("site")?.toggleAttribute("inert", locked);
  document.documentElement.style.overflow = locked ? "hidden" : "";
  if (locked) lenis?.stop();
  else lenis?.start();
}
