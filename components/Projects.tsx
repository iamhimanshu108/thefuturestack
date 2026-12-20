"use client";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { type CSSProperties, type PointerEvent, useState } from "react";
import { projects } from "@/data/projects";
import { projectArt } from "@/data/art";
import { Reveal } from "./Reveal";
import { Mark } from "./Mark";

const cats = [
  { id: "all", label: "All" },
  { id: "real", label: "Live projects" },
  { id: "sample", label: "Client concepts" },
];

export function Projects() {
  const still = useReducedMotion();
  const [cat, setCat] = useState("all");

  const tilt = (e: PointerEvent<HTMLElement>) => {
    if (still || e.pointerType !== "mouse") return;
    const c = e.currentTarget, r = c.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    c.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-6px)`;
  };

  return (
    <section id="projects" className="band">
      <div className="wrap">
        <Reveal className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <span className="eyebrow">Projects</span>
            <h2 className="h2">Our <Mark color="var(--color-gold)">work</Mark></h2>
            <p className="lead">Live tools and client concepts. Tap a card for details.</p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {cats.map((c) => (
              <button key={c.id} type="button" className="pill" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>{c.label}</button>
            ))}
          </div>
        </Reveal>

        <div className="mt-9 grid gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
          {projects.filter((p) => cat === "all" || p.kind === cat).map((p, i) => {
            // The live project gets a wide, side-by-side card when everything is showing.
            const feat = cat === "all" && i === 0;
            return (
            <motion.div
              key={p.slug + cat}
              className={feat ? "lg:col-span-2" : undefined}
              initial={still ? false : { y: 24, scale: 0.95, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 18, delay: i * 0.04 }}
            >
              <Link
                href={`/projects/${p.slug}`}
                onPointerMove={tilt}
                onPointerLeave={(e) => (e.currentTarget.style.transform = "")}
                className={`group card flex h-full flex-col overflow-hidden ${feat ? "lg:flex-row" : ""} rounded-[26px] shadow-none transition-[transform,box-shadow] duration-300 hover:shadow-[0_30px_50px_-28px_rgb(0_0_0/0.5)]`}
              >
                <div style={{ "--c": p.color } as CSSProperties} className={`relative grid aspect-[16/11] place-items-center ${feat ? "lg:aspect-auto lg:w-[56%] lg:flex-none" : ""} overflow-hidden bg-(--c) before:absolute before:-top-[30%] before:-right-[20%] before:aspect-square before:w-[70%] before:rounded-full before:bg-white/[0.18] before:content-['']`}>
                  <span className="absolute top-3.5 left-3.5 z-[1] flex items-center gap-1.5 rounded-full bg-white px-3 py-[5px] text-[13px] font-semibold text-ink">
                    <i className={`size-2 rounded-full ${p.kind === "real" ? "bg-leaf" : "bg-gold"}`} />
                    {p.kind === "real" ? "Live project" : "Sample concept"}
                  </span>
                  <div className="art relative w-[76%] transition-transform duration-500 ease-spring group-hover:scale-[1.07] group-hover:-rotate-2 [&_svg]:h-auto [&_svg]:w-full" dangerouslySetInnerHTML={{ __html: projectArt[p.slug] ?? "" }} />
                </div>
                <div className={`grid gap-2 px-[22px] pt-5 pb-6 ${feat ? "lg:content-center lg:px-9" : ""}`}>
                  <h3 className={`flex items-center gap-3 leading-[1.2] font-bold ${feat ? "text-[21px] lg:text-[28px]" : "text-[21px]"}`}>
                    {p.logo && <img src={p.logo} alt="" width={40} height={40} className={`flex-none rounded-[10px] ${feat ? "lg:size-12" : "size-10"}`} />}
                    {p.title}
                  </h3>
                  <p className="text-[15px] text-soft">{p.description}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.tags.map((t) => <em key={t} className="rounded-full border border-line bg-white px-2.5 py-[3px] text-[13px] not-italic">{t}</em>)}
                  </div>
                  <span className="mt-1.5 text-[15px] font-bold text-tea">
                    View project page <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-[5px]">→</span>
                  </span>
                </div>
              </Link>
            </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
