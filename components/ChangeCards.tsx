"use client";
import { motion, useReducedMotion } from "motion/react";
import type { CSSProperties } from "react";

const pad = (n: number) => String(n).padStart(2, "0");
const ease = [0.2, 0.8, 0.2, 1] as const;

/** Before / after cards, shown on each project page. */
export function ChangeCards({ changes, color }: { changes: { before: string; after: string }[]; color: string }) {
  const still = useReducedMotion();
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,280px),1fr))] gap-[18px]">
      {changes.map((c, i) => (
        <motion.article
          key={i}
          initial={still ? false : { y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: (i % 2) * 0.1, ease }}
          whileHover={still ? undefined : { y: -6 }}
          style={{ "--c": color } as CSSProperties}
          className="card relative overflow-hidden p-4 sm:p-5"
        >
          <div className="mb-3.5 flex items-center justify-between">
            <span className="rounded-full bg-[color-mix(in_srgb,var(--c)_13%,#fff)] px-3 py-[5px] text-[13px] font-bold text-(--c) brightness-[.85]">Change {i + 1}</span>
            <span className="font-display text-2xl font-extrabold text-(--c) opacity-20">{pad(i + 1)}</span>
          </div>
          <div className="rounded-2xl bg-[#f5f6f6] px-4 py-3.5 text-[#6a7a72]">
            <em className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[.08em] text-[#9a6b6b] uppercase not-italic">
              <span className="grid size-[18px] place-items-center rounded-full bg-[#f3dede] text-[11px] tracking-normal text-[#b14b4b]">✕</span>Before
            </em>
            <p className="mt-1.5 text-[15.5px] leading-[1.45] line-through decoration-[rgb(177_75_75/0.35)] decoration-[1.5px]">{c.before}</p>
          </div>
          <div className="relative flex h-[34px] justify-center" aria-hidden="true">
            <span className="h-full w-0.5 bg-[repeating-linear-gradient(to_bottom,color-mix(in_srgb,var(--c)_50%,#fff)_0_4px,transparent_4px_8px)]" />
            <i className="absolute top-0 left-1/2 -ml-[5px] size-2.5 animate-flow-dot rounded-full bg-(--c) shadow-[0_0_0_4px_color-mix(in_srgb,var(--c)_20%,transparent)]" />
          </div>
          <div className="rounded-2xl border-[1.5px] border-[color-mix(in_srgb,var(--c)_35%,#fff)] bg-[color-mix(in_srgb,var(--c)_9%,#fff)] px-4 py-3.5 font-semibold">
            <em className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[.08em] text-(--c) uppercase not-italic brightness-[.8]">
              <span className="grid size-[18px] place-items-center rounded-full bg-(--c) text-[11px] tracking-normal text-white">✓</span>After
            </em>
            <p className="mt-1.5 text-[15.5px] leading-[1.45]">{c.after}</p>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
