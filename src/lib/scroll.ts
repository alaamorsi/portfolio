export function scrollToId(id: string) {
  const behavior = document.documentElement.dataset.motion === "off" ? "auto" : "smooth";
  if (id === "top") window.scrollTo({ top: 0, behavior });
  else document.getElementById(id)?.scrollIntoView({ block: "start", behavior });
}

/** Freezes the page behind an overlay and keeps focus out of it. */
export function lockPage(locked: boolean) {
  document.getElementById("site")?.toggleAttribute("inert", locked);
  document.documentElement.style.overflow = locked ? "hidden" : "";
}
