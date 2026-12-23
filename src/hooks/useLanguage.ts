import { useCallback, useEffect, useMemo, useState } from "react";
import type { Lang } from "@/data/types";

const readLang = (): Lang => {
  const param = new URLSearchParams(window.location.search).get("lang");
  return param === "ar" ? "ar" : "en";
};

const applyDocLang = (lang: Lang) => {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
};

/** Defaults to English on the root URL; switches to Arabic via ?lang=ar or the Nav toggle. */
export function useLanguage() {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    try {
      localStorage.removeItem("lang");
    } catch {
      // ignore storage errors
    }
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
