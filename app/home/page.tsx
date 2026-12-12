import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Hero, WorksWith } from "@/components/Hero";
import { CtaBand } from "@/components/CtaBand";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = { alternates: { canonical: "/home" } };

const explore = [
  { href: "/solutions", title: "Solutions", text: "Attendance, HR, CRM, ERP, Tally, billing, automation and websites.", color: "#2fa35a" },
  { href: "/projects", title: "Projects", text: "Live tools and client concepts, each with its own page.", color: "#ff6a3d" },
  { href: "/testimonials", title: "Testimonials", text: "What business owners say after the upgrade.", color: "#1e88c9" },
  { href: "/contact", title: "Contact", text: "Book a free business check on WhatsApp or email.", color: "#e8407a" },
];

export default function HomePage() {
  return (
    <main>
      <Hero />
      <WorksWith />
      <section className="band bg-mist">
        <div className="wrap">
          <Reveal>
            <h2 className="h2">How can we help?</h2>
            <p className="lead">Pick where you want to start.</p>
          </Reveal>
          <Reveal className="mt-9 grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
            {explore.map((e) => (
              <Link key={e.href} href={e.href} style={{ "--c": e.color } as CSSProperties} className="card group relative grid content-start gap-2 overflow-hidden p-6 transition-transform duration-300 hover:-translate-y-1.5">
                <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-(--c)" />
                <h3 className="text-[22px] font-extrabold">{e.title}</h3>
                <p className="text-[15px] text-soft">{e.text}</p>
                <span className="mt-2 font-bold text-(--c) brightness-[.85]">Open <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-[5px]">→</span></span>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </main>
  );
}
