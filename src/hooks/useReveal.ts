import { useEffect, useRef } from "react";

let observer: IntersectionObserver | undefined;

/** One observer for the whole page. It marks each element the first time it is seen. */
function watch(element: Element) {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute("data-shown", "");
        observer?.unobserve(target);
      }
    },
    { rootMargin: "0px 0px -8% 0px" },
  );
  observer.observe(element);
  return () => observer?.unobserve(element);
}

/** Give the element the "reveal" class too. The movement itself is in globals.css. */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => (ref.current ? watch(ref.current) : undefined), []);
  return ref;
}
