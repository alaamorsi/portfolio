import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { projects } from "@/data/projects";

const read = () => {
  const slug = new URLSearchParams(window.location.search).get("project");
  return projects.some((project) => project.slug === slug) ? slug : null;
};

const buildUrl = (slug: string | null) => {
  const params = new URLSearchParams(window.location.search);
  if (slug) params.set("project", slug);
  else params.delete("project");
  const query = params.toString();
  return query ? `${window.location.pathname}?${query}` : window.location.pathname;
};

/** Keeps the open case study in the address while preserving ?view=, so links share cleanly. */
export function useProjectRoute() {
  const [slug, setSlug] = useState<string | null>(null);
  const pushed = useRef(false);

  useEffect(() => {
    const sync = () => {
      setSlug(read());
      pushed.current = false;
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const open = useCallback((next: string) => {
    const url = buildUrl(next);
    if (read()) window.history.replaceState(null, "", url);
    else {
      window.history.pushState(null, "", url);
      pushed.current = true;
    }
    setSlug(next);
  }, []);

  const close = useCallback(() => {
    if (pushed.current) window.history.back();
    else window.history.replaceState(null, "", buildUrl(null));
    pushed.current = false;
    setSlug(null);
  }, []);

  return useMemo(() => ({ slug, open, close }), [slug, open, close]);
}
