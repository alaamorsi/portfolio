"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useRef } from "react";
import { useSite } from "@/components/layout/SiteProvider";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

type Props = { as?: "h2" | "h3" | "p"; children: string; className?: string };

/** Lifts each line out of its own mask when the text scrolls into view. */
export function RevealText({ as: Tag = "h2", children, className }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { motion, ready } = useSite();

  useGSAP(
    () => {
      if (!motion || !ready || !ref.current) return;
      const split = SplitText.create(ref.current, {
        type: "lines",
        mask: "lines",
        linesClass: "pb-[0.12em] -mb-[0.12em]",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 110,
            duration: 1.1,
            ease: "expo.out",
            stagger: 0.09,
            scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
          }),
      });
      return () => split.revert();
    },
    { dependencies: [motion, ready, children] },
  );

  return <Tag ref={ref} className={className}>{children}</Tag>;
}
