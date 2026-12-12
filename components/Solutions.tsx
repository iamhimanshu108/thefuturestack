"use client";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { type CSSProperties, useState } from "react";
import { changes, groups, solutions, steps } from "@/data/solutions";
import { Reveal } from "./Reveal";

const pad = (n: number) => String(n).padStart(2, "0");
const ease = [0.2, 0.8, 0.2, 1] as const;

const Check = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3">
    <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** Ask the contact form to pre-select a solution. */
export const askAbout = (need: string) => dispatchEvent(new CustomEvent("tfs:need", { detail: need }));

export function Solutions() {
  const still = useReducedMotion();
  const [group, setGroup] = useState<string>("all");
  const shown = solutions.filter((s) => group === "all" || s.group === group);

  return (
    <section id="kits" className="band bg-mist">
      <div className="wrap">
        <Reveal>
          <h2 className="h2">Business software that fits how you work</h2>
          <p className="lead">Start with one. Add more as you grow.</p>
        </Reveal>

        <div className="mt-7 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap" role="group" aria-label="Filter solutions">
          {groups.map((g) => (
            <button key={g.id} type="button" className="pill flex-none" aria-pressed={group === g.id} onClick={() => setGroup(g.id)}>
              {g.label}
            </button>
          ))}
        </div>

        <motion.div layout={!still} className="mt-[22px] grid grid-cols-[repeat(auto-fill,minmax(min(100%,290px),1fr))] gap-[18px]" aria-label="Our business solutions">
          <AnimatePresence mode="popLayout">
            {shown.map((s) => {
              const i = solutions.indexOf(s);
              return (
                <motion.article
                  key={s.title}
                  layout={!still}
                  initial={still ? false : { y: 36, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  exit={{ scale: 0.96, opacity: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.8, delay: (i % 3) * 0.1, ease }}
                  style={{ "--c": s.color } as CSSProperties}
                  className="card group relative flex flex-col gap-2.5 overflow-hidden p-5 transition-[box-shadow,border-color] duration-500 hover:border-[color-mix(in_srgb,var(--c)_40%,#e3ebe6)] hover:shadow-[0_26px_40px_-24px_rgb(15_42_32/0.45)] sm:p-6"
                >
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 origin-left bg-(--c)"
                    initial={still ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: (i % 3) * 0.1 + 0.15, ease }}
                  />
                  <span aria-hidden="true" className="pointer-events-none absolute -top-[60px] -right-[60px] size-40 rounded-full bg-(--c) opacity-[0.07] transition duration-500 group-hover:scale-[1.6] group-hover:opacity-[0.11]" />
                  <div className="relative z-[1] flex items-center justify-between">
                    <span className="grid size-[50px] place-items-center rounded-[15px] bg-(--c) shadow-[0_10px_20px_-10px_var(--c)] transition-transform duration-500 ease-bounce group-hover:scale-[1.08] group-hover:-rotate-[8deg]">
                      <svg viewBox="0 0 24 24" className="size-[26px]" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: s.icon }} />
                    </span>
                    <span className="font-display text-[30px] font-extrabold tracking-[-0.02em] text-(--c) opacity-[0.18]">{pad(i + 1)}</span>
                  </div>
                  <h3 className="relative mt-1.5 text-[21px] leading-[1.15] font-extrabold">{s.title}</h3>
                  <p className="relative text-[15px] leading-normal text-soft">{s.summary}</p>
                  <ul className="relative mt-1.5 mb-1 grid gap-2">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-[14.5px] text-[#2b3a33]">
                        <i className="mt-px grid size-5 flex-none place-items-center rounded-full bg-[color-mix(in_srgb,var(--c)_14%,#fff)] text-(--c)"><Check /></i>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <a href="#contact" onClick={() => askAbout(s.title)} className="relative mt-auto self-start pt-2 text-[15px] font-bold text-(--c) brightness-[.85]">
                    Ask about this <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-[5px]">→</span>
                  </a>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        <Reveal className="mt-[clamp(56px,7vw,90px)]">
          <h2 className="h2">What changes after the upgrade</h2>
        </Reveal>
        <div className="mt-[34px] grid grid-cols-[repeat(auto-fill,minmax(min(100%,340px),1fr))] gap-[18px]">
          {changes.map((c, i) => (
            <motion.article
              key={c.tag + i}
              initial={still ? false : { y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: (i % 2) * 0.1, ease }}
              whileHover={still ? undefined : { y: -6 }}
              style={{ "--c": c.color } as CSSProperties}
              className="card relative overflow-hidden p-4 sm:p-5"
            >
              <div className="mb-3.5 flex items-center justify-between">
                <span className="rounded-full bg-[color-mix(in_srgb,var(--c)_13%,#fff)] px-3 py-[5px] text-[13px] font-bold text-(--c) brightness-[.85]">{c.tag}</span>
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

        <Reveal className="mt-[clamp(56px,7vw,90px)]">
          <h2 className="h2">How we work with you</h2>
        </Reveal>
        <Reveal className="mt-11 grid gap-[18px] md:grid-cols-3">
          {steps.map((s, i) => (
            <div key={s.title} style={{ "--c": s.color } as CSSProperties} className="card grid content-start gap-2 p-6">
              <b className="grid size-[46px] place-items-center rounded-[14px] bg-(--c) font-display text-xl font-extrabold text-white">{i + 1}</b>
              <h3 className="text-[21px] leading-[1.2] font-bold">{s.title}</h3>
              <p className="text-[15px] text-soft">{s.text}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
