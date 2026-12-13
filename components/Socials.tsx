import { site } from "@/lib/site";

const icons = {
  linkedin: {
    label: "LinkedIn",
    bg: "bg-[#0a66c2]",
    path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.5h.06c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.77 2.5 4.77 5.75v5.7h-4v-5.05c0-1.2-.02-2.75-1.7-2.75-1.7 0-1.95 1.3-1.95 2.66v5.14h-4z",
  },
  instagram: {
    label: "Instagram",
    bg: "bg-[linear-gradient(45deg,#f9a825,#e1306c_50%,#833ab4)]",
    path: "M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4zm0 7.7a3 3 0 1 1 0-6 3 3 0 0 1 0 6zm4.9-8.95a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2zM12 4.2c2.5 0 2.8 0 3.8.06 2.6.12 3.8 1.35 3.9 3.9.06 1 .07 1.3.07 3.84s0 2.8-.07 3.8c-.12 2.55-1.3 3.8-3.9 3.9-1 .05-1.3.06-3.8.06s-2.8 0-3.8-.06c-2.6-.12-3.8-1.36-3.9-3.9C4.2 14.8 4.2 14.5 4.2 12s0-2.8.06-3.8c.12-2.56 1.32-3.8 3.9-3.9 1-.05 1.3-.06 3.84-.06zM12 2.5c-2.6 0-2.9 0-3.9.06-3.5.16-5.4 2.1-5.6 5.6C2.5 9.1 2.5 9.4 2.5 12s0 2.9.06 3.9c.16 3.5 2.1 5.4 5.6 5.6 1 .05 1.3.06 3.9.06s2.9 0 3.9-.06c3.5-.16 5.4-2.1 5.6-5.6.05-1 .06-1.3.06-3.9s0-2.9-.06-3.9c-.16-3.5-2.1-5.4-5.6-5.6C14.9 2.5 14.6 2.5 12 2.5z",
  },
  substack: {
    label: "Substack",
    bg: "bg-[#ff6719]",
    path: "M4 3h16v2.6H4zM4 7.7h16v2.6H4zM4 12.4h16V21l-8-4.4L4 21z",
  },
  medium: {
    label: "Medium",
    bg: "bg-black ring-1 ring-white/30",
    path: "M7 6a6 6 0 1 1 0 12A6 6 0 0 1 7 6zm9.5.5c1.66 0 3 2.46 3 5.5s-1.34 5.5-3 5.5-3-2.46-3-5.5 1.34-5.5 3-5.5zm4.75 1c.55 0 1 2 1 4.5s-.45 4.5-1 4.5-1-2-1-4.5.45-4.5 1-4.5z",
  },
} as const;

/** Links to our social pages; a page without a link in lib/site.ts is left out. */
export function Socials({ size = "size-11", withName = false }: { size?: string; withName?: boolean }) {
  const list = (Object.keys(icons) as (keyof typeof icons)[]).filter((k) => site.socials[k]);
  if (!list.length) return null;
  return (
    <div className="flex flex-wrap gap-2.5">
      {list.map((k) => (
        <a
          key={k}
          href={site.socials[k]}
          target="_blank"
          rel="noopener"
          aria-label={`${site.name} on ${icons[k].label}`}
          className={`group flex items-center gap-2.5 rounded-full transition duration-300 hover:-translate-y-1 ${withName ? "bg-white/[0.08] py-1.5 pr-4 pl-1.5 hover:bg-white/[0.16]" : ""}`}
        >
          <span className={`grid ${size} place-items-center rounded-full text-white transition-transform duration-500 ease-bounce group-hover:scale-110 group-hover:-rotate-6 ${icons[k].bg}`}>
            <svg viewBox="0 0 24 24" aria-hidden="true" className="w-1/2 fill-current"><path d={icons[k].path} /></svg>
          </span>
          {withName && <span className="font-semibold">{icons[k].label}</span>}
        </a>
      ))}
    </div>
  );
}
