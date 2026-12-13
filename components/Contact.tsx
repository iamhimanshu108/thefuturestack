"use client";
import { motion } from "motion/react";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { businessTypes, solutions } from "@/data/solutions";
import { site, wa } from "@/lib/site";
import { Reveal } from "./Reveal";

const selectArrow =
  "appearance-none cursor-pointer pr-10 bg-[url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='9'%3E%3Cpath d='M1 1l6 6 6-6' fill='none' stroke='%2313261d' stroke-width='2'/%3E%3C/svg%3E\")] bg-no-repeat bg-[right_14px_center]";

export function Contact() {
  const [need, setNeed] = useState("");
  const [done, setDone] = useState<{ text: string; link?: string } | null>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  // "Ask about this" on a solution, or /?need=CRM#contact, pre-selects a solution
  useEffect(() => {
    const n = new URLSearchParams(location.search).get("need");
    if (n) setNeed(n);
    const on = (e: Event) => setNeed((e as CustomEvent<string>).detail);
    addEventListener("tfs:need", on);
    return () => removeEventListener("tfs:need", on);
  }, []);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    if (!name) {
      nameRef.current?.focus();
      setDone({ text: "Please add your name so we know who to reply to." });
      return;
    }
    const type = String(f.get("type") ?? "");
    const msg = `Hi, I'm ${name}. I'm interested in: ${need || "a free demo"}.${type ? ` Business type: ${type}.` : ""} ${String(f.get("message") ?? "").trim()}`.trim();
    setDone({ text: `Thanks, ${name}! Tap below to send your enquiry to us on WhatsApp.`, link: wa(msg) });
  };

  const label = "grid gap-1.5 text-sm font-semibold text-[#4e6157]";

  return (
    <section id="contact" className="band relative overflow-hidden bg-deep text-white">
      <div className="wrap relative grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <Reveal>
          <h2 className="h2">Ready to upgrade your business?</h2>
          <p className="lead text-[#c9dbd2]">We reply within a day.</p>
          <div className="mt-7 grid gap-3.5">
            {[
              { href: wa(), icon: "wa", bg: "bg-whatsapp", small: "WhatsApp", text: site.whatsappDisplay },
              { href: `mailto:${site.email}`, icon: "@", bg: "bg-gold", small: "Email", text: site.email },
            ].map((c) => (
              <a key={c.small} href={c.href} className="flex items-center gap-3.5 rounded-[18px] bg-white/[0.08] px-4 py-3.5 transition-colors hover:bg-white/[0.16]">
                <i className={`grid size-11 flex-none place-items-center rounded-[14px] font-display text-base font-extrabold text-ink not-italic ${c.bg}`}>{c.icon}</i>
                <div>
                  <small className="block text-[13px] text-[#b5d8c1]">{c.small}</small>
                  <span className="font-semibold [overflow-wrap:anywhere]">{c.text}</span>
                </div>
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal>
          <form onSubmit={submit} noValidate className="grid gap-3.5 rounded-[28px] bg-white p-[clamp(20px,3vw,32px)] text-ink shadow-[0_30px_60px_-30px_rgb(0_0_0/0.5)]">
            <h3 className="text-[26px] leading-[1.2] font-bold">Book your free business check</h3>
            <div className="grid gap-3.5 sm:grid-cols-2">
              <label className={label}>Your name<input ref={nameRef} name="name" autoComplete="name" className="field" /></label>
              <label className={label}>Phone or WhatsApp<input name="phone" type="tel" autoComplete="tel" inputMode="tel" className="field" /></label>
            </div>
            <div className="grid gap-3.5 sm:grid-cols-2">
              <label className={label}>
                What do you need?
                <select value={need} onChange={(e) => setNeed(e.target.value)} className={`field ${selectArrow}`}>
                  <option value="">Choose a solution</option>
                  {solutions.map((s) => <option key={s.title}>{s.title}</option>)}
                  <option>Not sure, need advice</option>
                </select>
              </label>
              <label className={label}>
                Business type
                <select name="type" defaultValue="" className={`field ${selectArrow}`}>
                  <option value="">Choose your business</option>
                  {businessTypes.map((b) => <option key={b}>{b}</option>)}
                </select>
              </label>
            </div>
            <label className={label}>Message (optional)<textarea name="message" rows={3} placeholder="Anything we should know?" className="field min-h-[90px] resize-y" /></label>
            <button type="submit" className="btn-primary justify-self-start">Send on WhatsApp</button>
            {done && (
              <motion.div role="status" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 400, damping: 15 }} className="rounded-[14px] bg-[#d9f2e1] px-4 py-3.5 text-[15px] font-medium text-tea">
                {done.text}
                {done.link && (
                  <><br /><a href={done.link} target="_blank" rel="noopener" className="mt-2.5 inline-flex min-h-11 items-center rounded-full bg-whatsapp px-[18px] font-bold text-[#0b3d1f]">Open WhatsApp and send</a></>
                )}
              </motion.div>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}
