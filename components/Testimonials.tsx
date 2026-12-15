"use client";
import { useReducedMotion } from "motion/react";
import { type CSSProperties, useEffect, useRef } from "react";
import { testimonials, testimonialsAreSamples } from "@/data/testimonials";
import { Reveal } from "./Reveal";
import { Mark } from "./Mark";

export function Testimonials() {
  const still = useReducedMotion();
  const rail = useRef<HTMLDivElement>(null);
  const hold = useRef(false);

  const step = (d: number) => {
    const r = rail.current, q = r?.querySelector("figure");
    if (r && q) r.scrollBy({ left: d * (q.offsetWidth + 20), behavior: still ? "auto" : "smooth" });
  };

  useEffect(() => {
    if (still) return;
    const t = setInterval(() => {
      const r = rail.current;
      if (!r || hold.current) return;
      if (r.scrollLeft + r.clientWidth >= r.scrollWidth - 4) r.scrollTo({ left: 0, behavior: "smooth" });
      else step(1);
    }, 4500);
    return () => clearInterval(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [still]);

  const arrow = "size-[52px] cursor-pointer rounded-full bg-deep text-xl text-white transition-transform hover:scale-[1.08]";

  return (
    <section id="testimonials" className="band bg-mist">
      <div className="wrap">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">Testimonials</span>
            <h2 className="h2">What clients <Mark color="var(--color-pink)">say</Mark></h2>
            {testimonialsAreSamples && <span className="mt-1.5 inline-block rounded-full border border-line bg-white px-3 py-1.5 text-[13px] text-soft">Sample quotes</span>}
          </div>
          <div className="flex gap-2.5">
            <button type="button" className={arrow} aria-label="Previous testimonial" onClick={() => step(-1)}>←</button>
            <button type="button" className={arrow} aria-label="Next testimonial" onClick={() => step(1)}>→</button>
          </div>
        </Reveal>

        <div
          ref={rail}
          tabIndex={0}
          aria-label="Testimonials"
          onPointerEnter={() => (hold.current = true)}
          onPointerLeave={() => (hold.current = false)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
            if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
          }}
          className="mt-9 flex snap-x snap-mandatory gap-5 overflow-x-auto px-0.5 pt-1.5 pb-[18px] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.map((t) => (
            <figure
              key={t.who}
              style={{ "--c": t.color } as CSSProperties}
              className="card m-0 grid flex-[0_0_min(400px,84vw)] snap-start content-between gap-4 rounded-[26px] p-[26px] transition-transform duration-300 hover:-translate-y-1"
            >
              <blockquote className="m-0 font-display text-xl leading-[1.35] font-semibold before:mb-1.5 before:block before:text-[60px] before:leading-[.6] before:text-(--c) before:content-['“']">
                {t.quote}
              </blockquote>
              <figcaption className="flex items-center gap-3">
                <span className="grid size-[46px] place-items-center rounded-full bg-(--c) font-display text-lg font-extrabold text-white">{t.who[0]}</span>
                <div>
                  <b>{t.who}</b>
                  <small className="block text-[13px] text-[#4e6157]">{t.place}{testimonialsAreSamples && " · sample"}</small>
                </div>
                <span className="ml-auto tracking-[2px] text-coral" aria-label="5 stars">★★★★★</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
