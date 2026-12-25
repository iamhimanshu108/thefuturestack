import Link from "next/link";
import { site, wa } from "@/lib/site";
import { LogoMark } from "./Logo";
import { Socials } from "./Socials";

export function Footer() {
  const col = "grid content-start gap-2";
  const a = "text-[#a9bdb3] [overflow-wrap:anywhere] hover:text-white";
  return (
    <footer className="bg-night px-[max(5vw,16px)] pt-12 pb-[22px] text-sm text-[#a9bdb3]">
      <div className="wrap grid grid-cols-2 gap-7 md:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]">
        <div className={`${col} col-span-2 md:col-span-1`}>
          <b className="flex items-center gap-2.5 font-display text-xl font-extrabold text-white"><LogoMark /> {site.name}</b>
          <p>{site.tagline}</p>
          <div className="mt-2"><Socials size="size-10" /></div>
        </div>
        <div className={col}>
          <b className="text-[15px] text-white">Solutions</b>
          {["Attendance and HR", "CRM and leads", "ERP and Tally", "Billing and websites"].map((l) => <Link key={l} href="/#solutions" className={a}>{l}</Link>)}
        </div>
        <div className={col}>
          <b className="text-[15px] text-white">Company</b>
          <Link href="/#projects" className={a}>Our work</Link>
          <a href={site.blog} target="_blank" rel="noopener" className={a}>Blog</a>
          <Link href="/#testimonials" className={a}>Testimonials</Link>
          <Link href="/#contact" className={a}>Contact</Link>
        </div>
        <div className={col}>
          <b className="text-[15px] text-white">Reach us</b>
          <a href={wa()} className={a}>WhatsApp chat</a>
          <a href={`mailto:${site.email}`} className={a}>{site.email}</a>
          <span>{site.city}</span>
        </div>
      </div>
      <div className="wrap mt-8 flex flex-wrap justify-between gap-2 border-t border-white/10 pt-[18px] text-[13px]">
        <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
        <span className="text-[#7f958a]">
          Photos: <a className={a} href="https://unsplash.com/license">Unsplash</a> (free licence)
        </span>
      </div>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href={wa("Hi, I found The Future Stack website")}
      aria-label="Chat on WhatsApp"
      className="fixed right-[18px] bottom-[18px] z-35 flex min-h-14 items-center gap-2.5 rounded-full bg-whatsapp px-3.5 font-bold text-[#0b3d1f] shadow-[0_14px_30px_-12px_rgb(0_0_0/0.45)] transition-transform before:absolute before:inset-0 before:animate-ping-wa before:rounded-[inherit] before:content-[''] hover:-translate-y-[3px] sm:pr-5"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-7">
        <path fill="#fff" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z" />
        <path fill="#25d366" d="M8.6 7.3c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.1-.2.3 0 .5.6 1 1.4 1.9 2.4 2.5.3.2.5.2.7 0l.8-1c.2-.2.4-.3.6-.2l1.8.9c.3.1.4.2.4.4 0 .6-.2 1.3-.6 1.7-.6.5-1.4.8-2.2.6-1.6-.4-3-1.2-4.2-2.4-1-1-1.9-2.2-2.4-3.6-.3-.9 0-1.9.7-2.5z" />
      </svg>
      <span className="hidden sm:inline">Chat with us</span>
    </a>
  );
}
