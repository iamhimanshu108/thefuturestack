"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { groups, solId, solutions } from "@/data/solutions";
import { projects } from "@/data/projects";
import { site } from "@/lib/site";
import { LogoMark } from "./Logo";

type Item = { href: string; label: string; sub?: string; color: string };
type Menu = { title: string; items: Item[] }[];

const solutionMenu: Menu = groups
  .filter((g) => g.id !== "all")
  .map((g) => ({
    title: g.label,
    items: solutions.filter((s) => s.group === g.id).map((s) => ({ href: `/#${solId(s.title)}`, label: s.title, sub: s.summary, color: s.color })),
  }));

const projectMenu: Menu = [
  {
    title: "Our projects",
    items: projects.map((p) => ({ href: `/projects/${p.slug}`, label: p.title, sub: p.kind === "real" ? "Live project" : `Client concept · ${p.status}`, color: p.color })),
  },
];

const links: { id: string; label: string; /** Another site, opened in a new tab. */ href?: string; menu?: Menu; cols?: string }[] = [
  { id: "home", label: "Home" },
  { id: "solutions", label: "Solutions", menu: solutionMenu, cols: "lg:grid-cols-3 lg:w-[860px]" },
  { id: "projects", label: "Projects", menu: projectMenu, cols: "lg:w-[640px]" },
  { id: "testimonials", label: "Testimonials" },
  { id: "blog", label: "Blog", href: site.blog },
  { id: "contact", label: "Contact" },
];

const Chevron = ({ up }: { up: boolean }) => (
  <svg viewBox="0 0 12 8" aria-hidden="true" className={`w-2.5 transition-transform duration-300 ${up ? "rotate-180" : ""}`}>
    <path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export function Navbar() {
  const still = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const leave = useRef<ReturnType<typeof setTimeout> | null>(null);
  const path = usePathname();
  const onHome = path === "/";
  const [active, setActive] = useState("home");
  const current = onHome ? active : path.startsWith("/projects") ? "projects" : "";

  // Highlight the section in view while scrolling the single page.
  useEffect(() => {
    if (!onHome) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    links.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [onHome]);

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 20);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(false), setMenu(null));
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("keydown", onKey);
    return () => { removeEventListener("scroll", onScroll); removeEventListener("keydown", onKey); };
  }, []);

  const desktop = () => matchMedia("(min-width: 1024px) and (hover: hover)").matches;
  const enter = (id: string) => {
    if (!desktop()) return;
    if (leave.current) clearTimeout(leave.current);
    setMenu(id);
  };
  const exit = () => {
    if (!desktop()) return;
    leave.current = setTimeout(() => setMenu(null), 160);
  };
  const done = () => { setOpen(false); setMenu(null); };

  return (
    <nav
      className={`sticky top-0 z-30 border-b px-[max(5vw,16px)] text-white transition-[background-color,border-color,box-shadow] duration-500 ${
        scrolled ? "border-white/10 bg-deep/90 shadow-[0_10px_30px_-18px_rgb(0_0_0/0.7)] backdrop-blur-lg" : "border-transparent bg-deep"
      }`}
    >
      <div className={`wrap flex items-center gap-4 transition-[min-height] duration-500 ${scrolled ? "min-h-[60px]" : "min-h-[70px]"}`}>
        <Link href="/#home" onClick={done} className="group flex items-center gap-2.5 font-display text-[21px] font-extrabold whitespace-nowrap">
          <span className="transition-transform duration-500 ease-bounce group-hover:-translate-y-0.5 group-hover:scale-110"><LogoMark /></span> The Future Stack
        </Link>

        <ul
          id="navlist"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full max-h-[calc(100svh-60px)] flex-col gap-1.5 overflow-y-auto border-b-[3px] border-leaf bg-deep px-[max(5vw,16px)] pt-3 pb-[18px] shadow-[0_24px_40px_-20px_rgb(0_0_0/0.6)] lg:static lg:ml-auto lg:flex lg:max-h-none lg:flex-row lg:gap-1 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
        >
          {links.map(({ id, label, href, menu: m, cols }) => {
            const on = current === id;
            const expanded = menu === id;
            return (
              <li key={id} className="relative" onMouseEnter={() => m && enter(id)} onMouseLeave={() => m && exit()}>
                <div className="flex items-center">
                  <Link
                    href={href ?? `/#${id}`}
                    {...(href && { target: "_blank", rel: "noopener" })}
                    onClick={done}
                    aria-current={on ? "true" : undefined}
                    className={`relative isolate block flex-1 rounded-[14px] px-4 py-3.5 text-[17px] font-bold transition-colors lg:rounded-full lg:px-3.5 lg:py-2.5 lg:text-[15px] lg:font-semibold ${
                      on ? "text-white" : "bg-white/[0.07] text-[#e6f0eb] hover:text-white lg:bg-transparent"
                    } ${m ? "lg:pr-1.5" : ""}`}
                  >
                    {on && (
                      <motion.span
                        layoutId={still ? undefined : "nav-pill"}
                        className="absolute inset-0 -z-[1] rounded-[inherit] bg-leaf"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      />
                    )}
                    {label}
                  </Link>
                  {m && (
                    <button
                      type="button"
                      aria-label={`${expanded ? "Hide" : "Show"} ${label.toLowerCase()} menu`}
                      aria-expanded={expanded}
                      onClick={() => setMenu(expanded ? null : id)}
                      className="ml-1.5 grid size-[50px] cursor-pointer place-items-center rounded-[14px] bg-white/[0.07] text-[#e6f0eb] hover:text-white lg:ml-0 lg:size-8 lg:rounded-full lg:bg-transparent"
                    >
                      <Chevron up={expanded} />
                    </button>
                  )}
                </div>

                <AnimatePresence>
                  {m && expanded && (
                    <motion.div
                      initial={still ? false : { opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.98 }}
                      transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
                      className="mt-2 lg:absolute lg:top-full lg:left-1/2 lg:mt-0 lg:-translate-x-1/2 lg:pt-3"
                    >
                      <div className={`grid gap-4 rounded-[22px] bg-white/[0.06] p-3 text-ink lg:bg-white lg:p-5 lg:shadow-[0_30px_60px_-24px_rgb(0_0_0/0.55)] ${cols}`}>
                        {m.map((col, c) => (
                          <div key={col.title} className={`grid content-start gap-1 ${m.length === 1 ? "lg:grid-cols-2" : ""}`}>
                            <b className="col-span-full px-3 pb-1 text-xs font-bold tracking-[0.08em] text-[#9fc3b0] uppercase lg:text-[#6a7a72]">{col.title}</b>
                            {col.items.map((it, k) => (
                              <motion.div
                                key={it.href}
                                initial={still ? false : { opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.04 * (c * 2 + k), duration: 0.25 }}
                              >
                                <Link href={it.href} onClick={done} className="group/it flex items-start gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-white/10 lg:hover:bg-mist">
                                  <i className="mt-1 size-3 flex-none rounded-[4px] transition-transform duration-300 group-hover/it:scale-125 group-hover/it:rotate-45" style={{ background: it.color }} />
                                  <span className="grid">
                                    <span className="text-[15px] font-bold text-white lg:text-ink">{it.label}</span>
                                    {it.sub && <small className="text-[13px] text-[#b9cfc4] lg:text-soft">{it.sub}</small>}
                                  </span>
                                </Link>
                              </motion.div>
                            ))}
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>

        <Link href="/#contact" className="btn-primary hidden min-h-[42px] px-[18px] text-[15px] lg:inline-flex">
          Free demo
        </Link>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="navlist"
          onClick={() => setOpen((o) => !o)}
          className="ml-auto grid size-[46px] cursor-pointer place-items-center rounded-[14px] border-2 border-white/25 bg-white/[0.08] lg:hidden"
        >
          <span className="relative block h-[18px] w-5">
            <span className={`absolute left-0 top-0 h-[2.5px] w-5 rounded bg-white transition ${open ? "translate-y-[7.5px] rotate-45" : ""}`} />
            <span className={`absolute left-0 top-[7.5px] h-[2.5px] w-5 rounded bg-white transition ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 top-[15px] h-[2.5px] w-5 rounded bg-white transition ${open ? "-translate-y-[7.5px] -rotate-45" : ""}`} />
          </span>
        </button>
      </div>
    </nav>
  );
}
