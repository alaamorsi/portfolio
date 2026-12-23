import { useCallback, useEffect, useMemo, useState } from "react";
import type { Lang } from "@/data/types";

const readLang = (): Lang => {
  const param = new URLSearchParams(window.location.search).get("lang");
  if (param === "ar" || param === "en") return param;
  try {
    const saved = localStorage.getItem("lang");
    if (saved === "ar" || saved === "en") return saved;
  } catch {
    // ignore storage errors
  }
  return "en";
};

const applyDocLang = (lang: Lang) => {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
};

/** Keeps the active language (en | ar) synced across <html lang/dir>, localStorage, and ?lang=. */
export function useLanguage() {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const sync = () => {
      const next = readLang();
      applyDocLang(next);
      setLangState(next);
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const setLang = useCallback((next: Lang) => {
    applyDocLang(next);
    try {
      localStorage.setItem("lang", next);
    } catch {
      // ignore storage errors
    }
    const params = new URLSearchParams(window.location.search);
    if (next === "ar") params.set("lang", "ar");
    else params.delete("lang");
    const query = params.toString();
    const url = query ? `${window.location.pathname}?${query}` : window.location.pathname;
    window.history.replaceState(null, "", url);
    setLangState(next);
  }, []);

  return useMemo(() => ({ lang, isRtl: lang === "ar", setLang }), [lang, setLang]);
}
