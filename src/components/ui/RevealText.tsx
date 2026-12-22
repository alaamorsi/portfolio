"use client";

import { useReveal } from "@/hooks/useReveal";

type Props = { as?: "h2" | "p"; children: string; className?: string };

/** Text that rises into place the first time it is seen. */
export function RevealText({ as: Tag = "h2", children, className = "" }: Props) {
  const ref = useReveal<HTMLHeadingElement>();
  return <Tag ref={ref} className={`reveal ${className}`}>{children}</Tag>;
}
