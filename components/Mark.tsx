"use client";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** Highlights a few words in a heading with a hand-drawn underline that draws itself in. */
export function Mark({ children, color = "var(--color-coral)" }: { children: ReactNode; color?: string }) {
  const still = useReducedMotion();
  return (
    <span className="relative inline-block whitespace-nowrap">
      <span className="relative z-[1]">{children}</span>
      <svg aria-hidden="true" viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute -bottom-[0.14em] left-[-2%] z-0 h-[0.36em] w-[104%] overflow-visible">
        <motion.path
          d="M4 14C60 6 120 4 180 7s90 5 116 2"
          fill="none"
          stroke={color}
          strokeWidth="9"
          strokeLinecap="round"
          initial={still ? false : { pathLength: 0, opacity: 0.4 }}
          whileInView={{ pathLength: 1, opacity: 0.9 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
        />
      </svg>
    </span>
  );
}
