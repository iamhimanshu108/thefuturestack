"use client";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { asset, wa } from "@/lib/site";

type Word = [string, ("c1" | "c2" | "c3")?];

const W = "https://upload.wikimedia.org/wikipedia/commons/thumb";

// Real photos. Wikimedia Commons; credits in components/Footer.tsx.
const slides: { img: string; pos?: string; flip?: boolean; label: string; tag: string; words: Word[]; sub: string }[] = [
  { img: `${W}/e/e0/A_view_of_the_server_room_at_The_National_Archives.jpg/1920px-A_view_of_the_server_room_at_The_National_Archives.jpg`, pos: "object-center", label: "Upgrade your business", tag: "AI and technology for your business", words: [["Upgrade", "c1"], ["your"], ["business.", "c2"]], sub: "Improve your business with AI and technology." },
  { img: `${W}/f/f4/Man_with_smartphone_and_laptop_%28Unsplash%29.jpg/1920px-Man_with_smartphone_and_laptop_%28Unsplash%29.jpg`, flip: true, pos: "object-[30%_center]", label: "Your business on your phone", tag: "Live dashboards", words: [["Your"], ["business,"], ["on", "c2"], ["your", "c2"], ["phone.", "c3"]], sub: "Sales, payments and staff in one live dashboard." },
  { img: `${W}/7/7f/Code_on_computer_monitor_%28Unsplash%29.jpg/1920px-Code_on_computer_monitor_%28Unsplash%29.jpg`, pos: "object-[60%_center]", label: "Let AI do the daily work", tag: "Smart automation", words: [["Let", "c1"], ["AI", "c3"], ["do"], ["the"], ["daily"], ["work.", "c2"]], sub: "Reminders, invoices and follow-ups run on their own." },
  { img: "/img/city.jpg", pos: "object-[70%_center]", label: "Get found in Guwahati", tag: "Websites and online growth", words: [["Get", "c1"], ["found.", "c1"], ["Get"], ["calls."], ["Grow.", "c3"]], sub: "A website that brings calls and WhatsApp enquiries." },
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
    <header className="relative overflow-hidden bg-[#13261d] text-white">
      {/* background photos */}
      <div className="absolute inset-0" aria-hidden="true">
        {slides.map((sl, k) => (
          <Image
            key={sl.img}
            src={sl.img.startsWith("/") ? asset(sl.img) : sl.img}
            alt=""
            fill
            sizes="100vw"
            quality={70}
            priority={k === 0}
            className={`object-cover ${sl.pos ?? ""} ${sl.flip ? "-scale-x-100" : ""} transition-[opacity,scale] duration-[1400ms] ease-out ${k === i ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_22_17/0.78)_0%,rgb(10_22_17/0.6)_55%,rgb(10_22_17/0.35)_100%)] lg:bg-[linear-gradient(90deg,rgb(10_22_17/0.86)_0%,rgb(10_22_17/0.62)_42%,rgb(10_22_17/0.12)_75%)]" />
      </div>

      {/* slide dots */}
      <div className="absolute top-3 right-[max(5vw,16px)] z-[3] flex items-center gap-2 lg:top-auto lg:right-auto lg:bottom-[clamp(170px,20vw,250px)] lg:left-[max(5vw,16px)]" role="group" aria-label="Background scenes">
        {slides.map((sl, k) => (
          <button
            key={sl.label}
            type="button"
            aria-label={`Show ${sl.label}`}
            aria-pressed={k === i}
            onClick={() => { setI(k); run(); }}
            className={`h-3 cursor-pointer rounded-full transition-all duration-300 ${k === i ? "w-[34px] bg-coral" : "w-3 bg-white/45"}`}
          />
        ))}
        <span className="ml-1.5 rounded-full bg-black/35 px-2.5 py-[3px] text-[13px] font-semibold">{s.label}</span>
      </div>

      <div className="relative z-[2] mx-auto grid min-h-[calc(100svh-66px)] max-w-[1340px] content-center px-[max(5vw,16px)] pt-[clamp(40px,6vw,80px)] pb-[clamp(170px,22vw,280px)]">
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
                {s.tag} · Guwahati, Assam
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
            <Link className="btn-primary" href="/contact">Book a free demo</Link>
            <a className="btn-ghost" href={wa("Hi, I would like a free demo of The Future Stack")}>Chat on WhatsApp</a>
          </div>
        </div>
      </div>
    </header>
  );
}

export function WorksWith() {
  return (
    <div className="border-b border-line px-[max(5vw,16px)] py-[18px]">
      <div className="wrap flex flex-wrap items-center justify-center gap-x-[26px] gap-y-2.5">
        <span className="text-sm font-medium text-[#6a7a72]">Works with</span>
        {["Tally", "Google Sheets", "WhatsApp", "AppSheet", "Gmail", "AI assistants"].map((b) => (
          <b key={b} className="text-[17px] font-bold text-[#2b3a33] opacity-75">{b}</b>
        ))}
      </div>
    </div>
  );
}
