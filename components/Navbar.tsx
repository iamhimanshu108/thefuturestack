"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LogoMark } from "./Logo";

const links = [
  { id: "home", label: "Home" },
  { id: "solutions", label: "Solutions" },
  { id: "projects", label: "Projects" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const onHome = path === "/";
  const [active, setActive] = useState(onHome ? "home" : path.startsWith("/projects") ? "projects" : "");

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
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);

  return (
    <nav className="sticky top-0 z-30 border-b border-white/10 bg-deep px-[max(5vw,16px)] text-white">
      <div className="wrap flex min-h-[66px] items-center gap-4">
        <Link href="/#home" className="flex items-center gap-2.5 font-display text-[21px] font-extrabold whitespace-nowrap">
          <LogoMark /> The Future Stack
        </Link>

        <ul
          id="navlist"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-1.5 border-b-[3px] border-leaf bg-deep px-[max(5vw,16px)] pt-3 pb-[18px] shadow-[0_24px_40px_-20px_rgb(0_0_0/0.6)] lg:static lg:ml-auto lg:flex lg:flex-row lg:gap-1 lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none`}
        >
          {links.map(({ id, label }) => (
            <li key={id}>
              <Link
                href={`/#${id}`}
                onClick={() => setOpen(false)}
                aria-current={active === id ? "true" : undefined}
                className={`block rounded-[14px] px-4 py-3.5 text-[17px] font-bold transition lg:rounded-full lg:px-3.5 lg:py-2.5 lg:text-[15px] lg:font-semibold ${
                  active === id ? "bg-leaf text-white" : "bg-white/[0.07] text-[#e6f0eb] hover:bg-white/10 lg:bg-transparent"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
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
