import { useCallback, useEffect, useMemo, useState } from "react";
import type { AudienceView } from "@/data/types";
import { scrollToId } from "@/lib/scroll";

const readView = (): AudienceView => {
  const param = new URLSearchParams(window.location.search).get("view");
  return param === "technical" ? "technical" : "client";
};

/** Keeps the active audience lens in the URL (?view=client | ?view=technical) and <html data-view>. */
export function useAudienceView() {
  const [view, setViewState] = useState<AudienceView>("client");

  useEffect(() => {
    const sync = () => {
      const next = readView();
      document.documentElement.dataset.view = next;
      setViewState(next);
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const setView = useCallback((next: AudienceView, opts?: { scrollTop?: boolean }) => {
    document.documentElement.dataset.view = next;
    const params = new URLSearchParams(window.location.search);
    if (next === "technical") params.set("view", "technical");
    else params.set("view", "client");
    const query = params.toString();
    const url = query ? `${window.location.pathname}?${query}` : window.location.pathname;
    window.history.replaceState(null, "", url);
    setViewState(next);
    if (opts?.scrollTop && window.scrollY > 120) {
      scrollToId("top");
    }
  }, []);

  return useMemo(() => ({ view, setView }), [view, setView]);
}
