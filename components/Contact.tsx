"use client";
import { motion } from "motion/react";
import { type ComponentProps, type FormEvent, useEffect, useState } from "react";
import { businessTypes, solutions } from "@/data/solutions";
import { site, wa } from "@/lib/site";
import { Reveal } from "./Reveal";
import { Mark } from "./Mark";
import { Combobox, type Option } from "./Combobox";
import { Socials } from "./Socials";

const needOptions: Option[] = [
  ...solutions.map((s) => ({ value: s.title, color: s.color, hint: s.summary })),
  { value: "Not sure, need advice" },
];
const typeOptions: Option[] = businessTypes.map((b) => ({ value: b }));

export function Contact() {
  const [need, setNeed] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState<{ kind: "ok" | "error"; text: string; link?: string } | null>(null);
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // "Ask about this" on a solution, or /?need=CRM#contact, pre-selects a solution
  useEffect(() => {
    const n = new URLSearchParams(location.search).get("need");
    if (n) setNeed(n);
    const on = (e: Event) => setNeed((e as CustomEvent<string>).detail);
    addEventListener("tfs:need", on);
    return () => removeEventListener("tfs:need", on);
  }, []);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const data = { name: get("name"), email: get("email"), phone: get("phone"), message: get("message") };

    const errs: Record<string, string> = {};
    if (!data.name) errs.name = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errs.email = "Please add a valid email.";
    if (data.phone.replace(/\D/g, "").length < 10) errs.phone = "Please add a 10-digit phone number.";
    setErrors(errs);
    if (Object.keys(errs).length) {
      form.querySelector<HTMLInputElement>(`[name="${Object.keys(errs)[0]}"]`)?.focus();
      setStatus(null);
      return;
    }
    // Honeypot: bots fill the hidden field, people never see it.
    if (f.get("botcheck")) {
      setStatus({ kind: "ok", text: `Thanks, ${data.name}! We got your enquiry.` });
      return;
    }

    if (!site.web3formsKey) {
      const msg = `Hi, I'm ${data.name}. I'm interested in: ${need || "a free demo"}.${type ? ` Business type: ${type}.` : ""} Email: ${data.email}. ${data.message}`.trim();
      setStatus({ kind: "ok", text: `Thanks, ${data.name}! Tap below to send your enquiry to us on WhatsApp.`, link: wa(msg) });
      return;
    }

    setSending(true);
    setStatus(null);
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: site.web3formsKey,
          subject: `New enquiry: ${data.name}${need ? ` (${need})` : ""}`,
          from_name: `${site.name} website`,
          botcheck: false,
          ...data,
          need: need || "-",
          business_type: type || "-",
          page: location.href,
        }),
      });
      const out = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!out.success) throw new Error();
      form.reset();
      setNeed("");
      setType("");
      setStatus({ kind: "ok", text: `Thanks, ${data.name}! We got your enquiry and will reply to ${data.email} within a day.` });
    } catch (err) {
      setStatus({
        kind: "error",
        text: (err instanceof Error && err.message) || "Sorry, that didn't go through. Please try again, or chat with us on WhatsApp.",
        link: wa(`Hi, I'm ${data.name}. I'm interested in: ${need || "a free demo"}.`),
      });
    } finally {
      setSending(false);
    }
  };

  const label = "grid gap-1.5 text-sm font-semibold text-[#4e6157]";

  return (
    <section id="contact" className="band relative overflow-hidden bg-deep text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <span className="absolute -top-24 -left-24 size-[420px] animate-blob rounded-full bg-leaf/25 blur-[90px]" />
        <span className="absolute -right-20 bottom-0 size-[380px] animate-blob rounded-full bg-coral/20 blur-[90px] [animation-delay:-6s]" />
        <span className="absolute top-1/3 left-1/2 size-[300px] animate-blob rounded-full bg-river/20 blur-[90px] [animation-delay:-3s]" />
      </div>
      <div className="wrap relative grid gap-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <Reveal>
          <span className="eyebrow bg-white/10 text-[#b5f0c8]">Contact</span>
          <h2 className="h2">Ready to <Mark color="var(--color-gold)">upgrade</Mark> your business?</h2>
          <p className="lead text-[#c9dbd2]">We reply within a day.</p>
          <div className="mt-7 grid gap-3.5">
            {[
              { href: wa(), icon: "wa", bg: "bg-whatsapp", small: "WhatsApp", text: site.whatsappDisplay },
              { href: `mailto:${site.email}`, icon: "@", bg: "bg-gold", small: "Email", text: site.email },
            ].map((c) => (
              <a key={c.small} href={c.href} className="group flex items-center gap-3.5 rounded-[18px] border border-white/10 bg-white/[0.08] px-4 py-3.5 backdrop-blur transition duration-300 hover:-translate-y-1 hover:bg-white/[0.16]">
                <i className={`grid size-11 flex-none place-items-center rounded-[14px] font-display text-base font-extrabold text-ink not-italic transition-transform duration-500 ease-bounce group-hover:scale-110 group-hover:-rotate-6 ${c.bg}`}>{c.icon}</i>
                <div>
                  <small className="block text-[13px] text-[#b5d8c1]">{c.small}</small>
                  <span className="font-semibold [overflow-wrap:anywhere]">{c.text}</span>
                </div>
              </a>
            ))}
          </div>
          <div className="mt-6">
            <small className="mb-2.5 block text-[13px] text-[#b5d8c1]">Follow us</small>
            <Socials withName />
          </div>
        </Reveal>

        <Reveal>
          <form onSubmit={submit} noValidate className="relative grid gap-3.5 rounded-[28px] bg-white p-[clamp(20px,3vw,32px)] text-ink shadow-[0_30px_60px_-30px_rgb(0_0_0/0.5)]">
            <h3 className="text-[26px] leading-[1.2] font-bold">Book your free business check</h3>
            <div className="grid gap-3.5 sm:grid-cols-2">
              <Field label="Your name" name="name" autoComplete="name" error={errors.name} />
              <Field label="Phone number" name="phone" type="tel" autoComplete="tel" inputMode="tel" error={errors.phone} />
            </div>
            <Field label="Email" name="email" type="email" autoComplete="email" inputMode="email" error={errors.email} />
            <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
              <label>Leave this empty<input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" /></label>
            </div>
            <div className="grid gap-3.5 sm:grid-cols-2">
              <Combobox label="What do you need?" options={needOptions} value={need} onChange={setNeed} placeholder="Type to search, e.g. payroll" />
              <Combobox label="Business type" options={typeOptions} value={type} onChange={setType} placeholder="Type to search, e.g. shop" />
            </div>
            <label className={label}>Message (optional)<textarea name="message" rows={3} placeholder="Anything we should know?" className="field min-h-[90px] resize-y" /></label>
            <button type="submit" disabled={sending} className="btn-primary justify-self-start disabled:opacity-60">{sending ? "Sending..." : "Send enquiry"}</button>
            {status && (
              <motion.div role={status.kind === "error" ? "alert" : "status"} initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: "spring", stiffness: 400, damping: 15 }} className={`rounded-[14px] px-4 py-3.5 text-[15px] font-medium ${status.kind === "error" ? "bg-[#fde4dc] text-[#9a3412]" : "bg-[#d9f2e1] text-tea"}`}>
                {status.text}
                {status.link && (
                  <><br /><a href={status.link} target="_blank" rel="noopener" className="mt-2.5 inline-flex min-h-11 items-center rounded-full bg-whatsapp px-[18px] font-bold text-[#0b3d1f]">{status.kind === "error" ? "Chat on WhatsApp instead" : "Open WhatsApp and send"}</a></>
                )}
              </motion.div>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, error, ...input }: { label: string; error?: string } & ComponentProps<"input">) {
  return (
    <label className="grid gap-1.5 text-sm font-semibold text-[#4e6157]">
      {label}
      <input {...input} required aria-invalid={!!error} className={`field ${error ? "border-coral!" : ""}`} />
      {error && <span className="text-[13px] font-medium text-[#c2410c]">{error}</span>}
    </label>
  );
}
