"use client";
import { motion, useScroll } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
      className="fixed inset-x-0 top-0 z-40 h-1 origin-left bg-linear-to-r from-leaf via-gold via-50% to-river"
    />
  );
}
