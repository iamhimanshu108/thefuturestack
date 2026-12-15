"use client";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { wa } from "@/lib/site";

type Word = [string, ("c1" | "c2" | "c3")?];

const U = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=2000&q=70`;

// Real photos from Unsplash (free licence); credits in components/Footer.tsx.
const slides: { img: string; pos?: string; label: string; tag: string; words: Word[]; sub: string }[] = [
  { img: U("photo-1577962917302-cd874c4e31d2"), pos: "object-[40%_center]", label: "Upgrade your business", tag: "AI and technology for your business", words: [["Upgrade", "c1"], ["your"], ["business.", "c2"]], sub: "Improve your business with AI and technology." },
  { img: U("photo-1604074309324-72543c99d59c"), pos: "object-[62%_center]", label: "Run your shop from your phone", tag: "Billing, stock and payments", words: [["Run"], ["your"], ["shop", "c2"], ["from"], ["your"], ["phone.", "c3"]], sub: "Sales, stock and dues live on one screen." },
  { img: U("photo-1626863905121-3b0c0ed7b94c"), pos: "object-[70%_center]", label: "Never miss a customer", tag: "CRM and lead management", words: [["Never"], ["miss"], ["a"], ["customer.", "c1"]], sub: "Every call, WhatsApp and enquiry in one list." },
  { img: U("photo-1790597035898-95815872211e"), pos: "object-[65%_center]", label: "Let AI do the daily work", tag: "Automation and AI", words: [["Let", "c1"], ["AI", "c3"], ["do"], ["the"], ["daily"], ["work.", "c2"]], sub: "Reminders, invoices and follow-ups run on their own." },
];

const wordColor = { c1: "text-[#ffc94d]", c2: "text-[#ff8a65]", c3: "text-[#ff8fb1]" };

export function Hero() {
  const still = useReducedMotion();
  const [i, setI] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const run = useCallback(() => {
    if (timer.current) clearInterval(timer.current);
    if (!still) timer.current = setInterval(() => setI((n) => (n + 1) % slides.length), 5000);
  }, [still]);

  useEffect(() => {
    run();
    const onVis = () => (document.hidden ? timer.current && clearInterval(timer.current) : run());
    document.addEventListener("visibilitychange", onVis);
    return () => { if (timer.current) clearInterval(timer.current); document.removeEventListener("visibilitychange", onVis); };
  }, [run]);

  const s = slides[i];

  return (
    <header id="home" className="relative overflow-hidden bg-[#13261d] text-white">
      {/* background photos */}
      <div className="absolute inset-0" aria-hidden="true">
        {slides.map((sl, k) => (
          <Image
            key={sl.img}
            src={sl.img}
            alt=""
            fill
            sizes="100vw"
            quality={70}
            priority={k === 0}
            className={`object-cover ${sl.pos ?? ""} transition-[opacity,scale] ease-out [transition-duration:1400ms,7000ms] ${k === i ? "scale-100 opacity-100" : "scale-[1.12] opacity-0"}`}
          />
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_22_17/0.78)_0%,rgb(10_22_17/0.6)_55%,rgb(10_22_17/0.35)_100%)] lg:bg-[linear-gradient(90deg,rgb(10_22_17/0.86)_0%,rgb(10_22_17/0.62)_42%,rgb(10_22_17/0.12)_75%)]" />
      </div>

      {/* slide dots */}
      <div className="absolute top-3 right-[max(5vw,16px)] z-[3] flex items-center gap-2 lg:top-auto lg:right-auto lg:bottom-[clamp(150px,14vw,200px)] lg:left-[max(5vw,16px)]" role="group" aria-label="Background scenes">
        {slides.map((sl, k) => (
          <button
            key={sl.label}
            type="button"
            aria-label={`Show ${sl.label}`}
            aria-pressed={k === i}
            onClick={() => { setI(k); run(); }}
            className={`relative h-3 cursor-pointer overflow-hidden rounded-full transition-all duration-300 ${k === i ? "w-[42px] bg-white/30" : "w-3 bg-white/45 hover:bg-white/70"}`}
          >
            {k === i && (
              <motion.span
                key={i}
                className="absolute inset-y-0 left-0 rounded-full bg-coral"
                initial={{ width: still ? "100%" : "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: still ? 0 : 5, ease: "linear" }}
              />
            )}
          </button>
        ))}
        <span className="ml-1.5 rounded-full bg-black/35 px-2.5 py-[3px] text-[13px] font-semibold">{s.label}</span>
      </div>

      <div className="relative z-[2] mx-auto grid min-h-[calc(100svh-66px)] max-w-[1340px] content-center px-[max(5vw,16px)] pt-[clamp(40px,6vw,80px)] pb-[clamp(120px,22vw,280px)] sm:pb-[clamp(240px,24vw,300px)] lg:pb-[clamp(200px,20vw,280px)]">
        <div className="max-w-[760px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={i}
              aria-live="polite"
              initial={still ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.45 }}
            >
              <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-white py-1.5 pr-3.5 pl-2 text-sm font-semibold text-tea shadow-[0_6px_18px_-8px_rgb(0_0_0/0.25)]">
                <i className="grid size-[22px] place-items-center rounded-full bg-red after:size-2 after:rounded-full after:bg-white after:content-['']" />
                {s.tag}
              </span>
              <h1 className="min-h-[2.85em] text-[clamp(46px,7.6vw,96px)] leading-[0.95] font-extrabold tracking-[-0.02em] sm:min-h-[1.9em]">
                {s.words.map(([w, c], j) => (
                  <motion.span
                    key={j}
                    className={`inline-block ${c ? wordColor[c] : ""}`}
                    initial={still ? false : { y: 40, scale: 0.8, opacity: 0 }}
                    animate={{ y: 0, scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 + j * 0.09 }}
                  >
                    {w}&nbsp;
                  </motion.span>
                ))}
              </h1>
              <p className="mt-5 min-h-[4.8em] max-w-[46ch] text-lg font-medium text-[#e9f1ec] [text-shadow:0_1px_2px_rgb(0_0_0/0.3)] sm:min-h-[3.2em]">{s.sub}</p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-7 flex flex-wrap gap-3">
            <a className="btn-primary" href="#contact">Book a free demo</a>
            <a className="btn-ghost" href={wa("Hi, I would like a free demo of The Future Stack")}>Chat on WhatsApp</a>
          </div>
        </div>
      </div>

      <FloatingCards still={!!still} />
      <Promises still={!!still} />

      {/* soft curve into the next section */}
      <svg aria-hidden="true" viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px z-[2] h-[clamp(24px,4vw,60px)] w-full fill-white">
        <path d="M0 60V30C240 0 480 0 720 22s480 38 720 8v30z" />
      </svg>
    </header>
  );
}

const cards = [
  { icon: "💬", title: "New enquiry on WhatsApp", sub: "Saved to your CRM", c: "bg-whatsapp", pos: "right-[6%] top-[16%]", d: 0 },
  { icon: "✓", title: "Invoice paid", sub: "GST bill sent automatically", c: "bg-gold", pos: "right-[22%] top-[42%]", d: 1.2 },
  { icon: "👥", title: "Staff checked in", sub: "Attendance updated live", c: "bg-river", pos: "right-[4%] top-[62%]", d: 2.4 },
];

/** Little "live" notifications that float over the photo on large screens. */
function FloatingCards({ still }: { still: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] hidden xl:block">
      {cards.map((c, k) => (
        <motion.div
          key={c.title}
          className={`absolute ${c.pos} flex items-center gap-3 rounded-2xl border border-white/25 bg-white/15 py-3 pr-5 pl-3 text-white shadow-[0_20px_40px_-20px_rgb(0_0_0/0.6)] backdrop-blur-md`}
          initial={still ? false : { opacity: 0, y: 30, scale: 0.9 }}
          animate={still ? undefined : { opacity: 1, y: [0, -10, 0], scale: 1 }}
          transition={{ opacity: { delay: 0.6 + k * 0.35, duration: 0.6 }, scale: { delay: 0.6 + k * 0.35, duration: 0.6 }, y: { delay: c.d, duration: 5, repeat: Infinity, ease: "easeInOut" } }}
        >
          <span className={`grid size-10 place-items-center rounded-xl text-lg font-bold text-ink ${c.c}`}>{c.icon}</span>
          <span className="grid">
            <b className="text-[15px] leading-tight">{c.title}</b>
            <small className="text-[13px] text-white/75">{c.sub}</small>
          </span>
        </motion.div>
      ))}
    </div>
  );
}

const promises = [
  { icon: '<path d="M4 12l5 5L20 6"/>', title: "Free business check", sub: "No cost, no pressure", c: "bg-gold" },
  { icon: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', title: "Live in about 2 weeks", sub: "Not months", c: "bg-coral" },
  { icon: '<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>', title: "Runs on your phone", sub: "Owner view anywhere", c: "bg-river" },
  { icon: '<path d="M4 6h16v10H8l-4 4z"/>', title: "Support on WhatsApp", sub: "Talk to a real person", c: "bg-whatsapp" },
];

/** Four plain promises along the bottom of the hero. */
function Promises({ still }: { still: boolean }) {
  return (
    <ul className="absolute inset-x-0 bottom-[clamp(36px,5vw,76px)] z-[3] mx-auto hidden max-w-[1340px] grid-cols-2 gap-3 px-[max(5vw,16px)] sm:grid lg:grid-cols-4">
      {promises.map((p, k) => (
        <motion.li
          key={p.title}
          className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-md transition-colors hover:bg-white/[0.16]"
          initial={still ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 + k * 0.12, duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <span className={`grid size-10 flex-none place-items-center rounded-xl text-ink ${p.c}`}>
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: p.icon }} />
          </span>
          <span className="grid leading-tight">
            <b className="text-[15px]">{p.title}</b>
            <small className="text-[13px] text-white/70">{p.sub}</small>
          </span>
        </motion.li>
      ))}
    </ul>
  );
}

const tools = ["Tally", "Google Sheets", "WhatsApp", "AppSheet", "Gmail", "AI assistants", "UPI payments", "GST billing"];

export function WorksWith() {
  return (
    <div className="flex items-center gap-6 border-b border-line py-5 pl-[max(5vw,16px)]">
      <span className="flex-none text-sm font-semibold text-[#6a7a72]">Works with</span>
      <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
          {[...tools, ...tools].map((b, k) => (
            <b key={k} aria-hidden={k >= tools.length || undefined} className="rounded-full border border-line bg-mist px-4 py-2 text-[15px] font-bold whitespace-nowrap text-[#2b3a33]">{b}</b>
          ))}
        </div>
      </div>
    </div>
  );
}
