import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { projects } from "@/data/projects";

const read = () => {
  const slug = new URLSearchParams(window.location.search).get("project");
  return projects.some((project) => project.slug === slug) ? slug : null;
};

/** Keeps the open case study in the address, so it can be shared and Back closes it. */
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
    const url = `${window.location.pathname}?project=${next}`;
    if (read()) window.history.replaceState(null, "", url);
    else {
      window.history.pushState(null, "", url);
      pushed.current = true;
    }
    setSlug(next);
  }, []);

  const close = useCallback(() => {
    if (pushed.current) window.history.back();
    else window.history.replaceState(null, "", window.location.pathname);
    pushed.current = false;
    setSlug(null);
  }, []);

  return useMemo(() => ({ slug, open, close }), [slug, open, close]);
}
