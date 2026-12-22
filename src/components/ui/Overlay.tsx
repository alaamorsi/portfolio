"use client";

import { motion, type TargetAndTransition } from "framer-motion";
import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";
import { lockPage } from "@/lib/scroll";
import { EXPO_OUT } from "@/lib/motion";

type Props = {
  label: string;
  onClose: () => void;
  hidden: TargetAndTransition;
  shown: TargetAndTransition;
  className: string;
  returnFocus?: RefObject<HTMLElement | null>;
  children: ReactNode;
};

/** Full-screen layer: freezes the page, takes focus, closes on Escape. */
export function Overlay({ label, onClose, hidden, shown, className, returnFocus, children }: Props) {
  const panel = useRef<HTMLDivElement>(null);
  const close = useRef(onClose);
  close.current = onClose;

  useEffect(() => {
    const previous = returnFocus?.current ?? (document.activeElement as HTMLElement | null);
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") close.current(); };
    lockPage(true);
    panel.current?.focus({ preventScroll: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lockPage(false);
      previous?.focus({ preventScroll: true });
    };
  }, [returnFocus]);

  return createPortal(
    <motion.div
      ref={panel}
      role="dialog"
      aria-modal="true"
      aria-label={label}
      tabIndex={-1}
      data-lenis-prevent
      className={`fixed z-[70] outline-none ${className}`}
      initial={hidden}
      animate={shown}
      exit={hidden}
      transition={{ duration: 0.8, ease: EXPO_OUT }}
    >
      {children}
    </motion.div>,
    document.body,
  );
}
