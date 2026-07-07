"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Fade + slide-up + blur-to-sharp entrance when scrolled into view. */
export function Reveal({
  children,
  delay = 0,
  y = 36,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={reduced ? { opacity: 0 } : { opacity: 0, y, filter: "blur(8px)" }}
      whileInView={
        reduced ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }
      }
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Cherry pill CTA. */
export function CtaButton({
  href,
  children,
  large = false,
}: {
  href: string;
  children: ReactNode;
  large?: boolean;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className={`inline-block rounded-full bg-cherry font-semibold text-white shadow-lg shadow-cherry/25 transition-all duration-300 hover:scale-[1.03] hover:shadow-2xl hover:shadow-cherry/40 ${
        large ? "px-10 py-5 text-lg" : "px-7 py-3.5 text-base"
      }`}
    >
      {children}
    </a>
  );
}

/** Small uppercase section kicker. */
export function Kicker({ children }: { children: ReactNode }) {
  return (
    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-cherry">
      {children}
    </p>
  );
}
