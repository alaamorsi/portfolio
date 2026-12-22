"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useRef, useState } from "react";
import { useSite } from "@/components/layout/SiteProvider";
import { Magnetic } from "@/components/ui/Magnetic";
import { profile } from "@/data/profile";
import { quick } from "@/lib/motion";

export function CopyEmail() {
  const { play } = useSite();
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const copy = async () => {
    clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(profile.email);
      play("open");
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    timer.current = setTimeout(() => setStatus("idle"), 2200);
  };

  const text = { idle: "Copy email", copied: "Copied", failed: "Select it to copy" }[status];

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
      <a
        href={`mailto:${profile.email}`}
        className="text-lead break-all font-medium underline decoration-line underline-offset-8 transition-colors hover:decoration-accent"
      >
        {profile.email}
      </a>
      <Magnetic>
        <button
          type="button"
          onClick={copy}
          className="relative h-12 w-44 overflow-clip rounded-full bg-accent text-sm font-semibold text-accent-fg shadow-sm transition-transform active:scale-95"
        >
          <AnimatePresence initial={false}>
            <motion.span
              key={status}
              className="absolute inset-0 grid place-items-center"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "-100%" }}
              transition={quick}
            >
              {text}
            </motion.span>
          </AnimatePresence>
        </button>
      </Magnetic>
      <span role="status" className="sr-only">
        {status === "copied" ? "Email address copied" : ""}
      </span>
    </div>
  );
}
