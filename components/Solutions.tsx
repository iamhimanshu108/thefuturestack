"use client";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { type CSSProperties, useState } from "react";
import { groups, solId, solutions, steps } from "@/data/solutions";
import { Reveal } from "./Reveal";
import { Mark } from "./Mark";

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
    <section id="solutions" className="band bg-mist">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow">Solutions</span>
          <h2 className="h2">Business software that <Mark>fits how you work</Mark></h2>
          <p className="lead">Start with one. Add more as you grow.</p>
        </Reveal>

        <div className="mt-7 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap" role="group" aria-label="Filter solutions">
          {groups.map((g) => (
            <button key={g.id} type="button" className="pill flex-none" aria-pressed={group === g.id} onClick={() => setGroup(g.id)}>
              {g.label}
            </button>
          ))}
        </div>

        <motion.div layout={!still} className="mt-[22px] grid gap-[18px] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-label="Our business solutions">
          <AnimatePresence mode="popLayout">
            {shown.map((s) => {
              const i = solutions.indexOf(s);
              // With all ten showing, the last two cards stretch so the grid ends on a full row.
              const wide = group === "all" ? (i === 9 ? "lg:col-span-3 xl:col-span-2" : i === 8 ? "xl:col-span-2" : "") : "";
              return (
                <motion.article
                  key={s.title}
                  id={solId(s.title)}
                  layout={!still}
                  initial={still ? false : { y: 36, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  exit={{ scale: 0.96, opacity: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.8, delay: (i % 3) * 0.1, ease }}
                  style={{ "--c": s.color } as CSSProperties}
                  onPointerMove={(e) => {
                    const r = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
                    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
                  }}
                  className={`card group relative scroll-mt-24 ${wide} before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(320px_circle_at_var(--x,50%)_var(--y,0%),color-mix(in_srgb,var(--c)_14%,transparent),transparent_70%)] before:opacity-0 before:transition-opacity before:duration-500 before:content-[''] hover:-translate-y-1.5 hover:before:opacity-100 flex flex-col gap-2.5 overflow-hidden p-5 transition-[box-shadow,border-color,translate] duration-500 hover:border-[color-mix(in_srgb,var(--c)_40%,#e3ebe6)] hover:shadow-[0_26px_40px_-24px_rgb(15_42_32/0.45)] sm:p-6 ${wide ? "lg:[&_ul]:grid-cols-3" : ""}`}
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
          <h2 className="h2">How we <Mark color="var(--color-river)">work with you</Mark></h2>
        </Reveal>
        <div className="relative mt-11 grid gap-[18px] md:grid-cols-3">
          {/* line that joins the three steps */}
          <motion.span
            aria-hidden="true"
            className="absolute top-[23px] right-[16%] left-[16%] hidden h-[3px] origin-left rounded-full bg-[linear-gradient(90deg,#ff6a3d,#1e88c9,#2fa35a)] md:block"
            initial={still ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.4, ease }}
          />
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              style={{ "--c": s.color } as CSSProperties}
              className="grid content-start justify-items-center gap-4"
              initial={still ? false : { y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, delay: 0.25 + i * 0.35, ease }}
            >
              <b className="grid size-[46px] place-items-center rounded-full bg-(--c) font-display text-xl font-extrabold text-white shadow-[0_0_0_7px_var(--color-mist),0_10px_20px_-8px_var(--c)]">{i + 1}</b>
              <div className="card grid w-full content-start gap-2 p-6 text-center transition-[translate,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_26px_40px_-24px_rgb(15_42_32/0.45)]">
                <small className="text-[12px] font-bold tracking-[0.1em] text-(--c) uppercase brightness-[.85]">Step {i + 1}</small>
                <h3 className="text-[21px] leading-[1.2] font-bold">{s.title}</h3>
                <p className="text-[15px] text-soft">{s.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
