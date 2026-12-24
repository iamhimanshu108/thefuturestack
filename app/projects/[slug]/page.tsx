import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { getProject, projects } from "@/data/projects";
import { projectArt } from "@/data/art";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbs } from "@/lib/seo";
import { pageMeta, wa } from "@/lib/site";
import { ChangeCards } from "@/components/ChangeCards";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? pageMeta({ title: p.title, description: p.description, path: `/projects/${p.slug}` }) : {};
}

const statusDot = { Live: "bg-leaf", Testing: "bg-river", Demo: "bg-gold" };

function LinkButton({ url, label, icon }: { url: string; label: string; icon: string }) {
  return url ? (
    <a href={url} target="_blank" rel="noopener" className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-[18px] text-[15px] font-bold text-ink">{icon} {label} ↗</a>
  ) : (
    <span className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-dashed border-white/50 bg-white/[0.14] px-[18px] text-[15px] font-bold text-white">
      {icon} {label}<small className="ml-1 text-xs font-medium opacity-80">Coming soon</small>
    </span>
  );
}

export default async function ProjectPage({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  const box = "rounded-[22px] border border-line bg-white p-[clamp(20px,3vw,30px)]";
  const h2 = "mb-4 font-display text-2xl font-extrabold";

  return (
    <main style={{ "--c": p.color } as CSSProperties} className="bg-mist">
      <JsonLd graph={[breadcrumbs([{ name: "Home", path: "/" }, { name: p.title, path: `/projects/${p.slug}` }])]} />
      <div className="flex items-center justify-between gap-3 bg-deep px-[max(5vw,16px)] pb-3 text-white">
        <Link href="/#projects" className="inline-flex min-h-11 items-center rounded-full border border-white/25 bg-white/[0.08] px-4 text-[15px] font-semibold">← Back to projects</Link>
        <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-bold text-ink">
          <i className={`size-[9px] animate-blink rounded-full ${statusDot[p.status]}`} />{p.status}
        </span>
      </div>

      <header className="bg-[linear-gradient(135deg,color-mix(in_srgb,var(--c)_92%,#000),color-mix(in_srgb,var(--c)_60%,#0f2a20))] px-[max(5vw,16px)] py-[clamp(32px,6vw,64px)] text-white">
        <div className="mx-auto grid max-w-[1100px] items-center gap-8 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
          <div>
            {p.logo && <img src={p.logo} alt={`${p.title} logo`} width={64} height={64} className="mb-4 size-16 rounded-2xl shadow-[0_10px_30px_-10px_rgb(0_0_0/0.5)]" />}
            <small className="font-semibold opacity-85">{p.kind === "real" ? "Live project" : "Client concept"} · The Future Stack</small>
            <h1 className="mt-2.5 mb-3 text-[clamp(30px,5vw,50px)] leading-[1.05] font-extrabold tracking-[-0.02em]">{p.title}</h1>
            <p className="mb-[22px] max-w-[52ch] text-[17px] opacity-[.92]">{p.description}</p>
            <div className="flex flex-wrap gap-2.5">
              <LinkButton url={p.demo} label="Demo" icon="▶" />
              <LinkButton url={p.live} label="Live site" icon="◉" />
              <LinkButton url={p.video} label="Demo video" icon="🎬" />
            </div>
          </div>
          <div className="art -order-1 grid max-w-80 place-items-center rounded-[22px] bg-white/[0.12] p-[18px] md:order-none md:max-w-none [&_svg]:h-auto [&_svg]:w-full [&_svg]:max-w-[360px]" dangerouslySetInnerHTML={{ __html: projectArt[p.slug] ?? "" }} />
        </div>
      </header>

      <div className="mx-auto grid max-w-[1100px] gap-[22px] px-[max(5vw,16px)] pt-[clamp(28px,5vw,56px)] pb-[70px]">
        {p.changes.length > 0 && (
          <section className={box}>
            <h2 className={h2}>What changes after the upgrade</h2>
            <ChangeCards changes={p.changes} color={p.color} />
          </section>
        )}

        <section className={box}>
          <h2 className={h2}>Features</h2>
          <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,260px),1fr))] gap-3">
            {p.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5 rounded-[14px] bg-mist px-3.5 py-3">
                <i className="grid size-[22px] flex-none place-items-center rounded-full bg-(--c) text-[13px] text-white not-italic">✓</i>{f}
              </li>
            ))}
          </ul>
        </section>

        <section className={box}>
          <h2 className={h2}>Pricing</h2>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,220px),1fr))] gap-3">
            {p.pricing.map((x) => (
              <div key={x.name} className="grid gap-1.5 rounded-[18px] border-2 border-line p-[18px] transition-colors hover:border-(--c)">
                <b className="text-[17px]">{x.name}</b>
                <strong className="font-display text-[22px] font-extrabold text-(--c) brightness-[.85]">{x.price || "Price on request"}</strong>
                <span className="text-[14.5px] text-soft">{x.details}</span>
              </div>
            ))}
          </div>
          <p className="mt-3.5 text-[14.5px] text-soft">Final price depends on your business size and changes needed. Ask for a quote on WhatsApp.</p>
        </section>

        <section className={box}>
          <h2 className={h2}>What we need from you</h2>
          <ol className="grid list-decimal gap-2 pl-[22px]">{p.needs.map((n) => <li key={n}>{n}</li>)}</ol>
          {p.time && <p className="mt-3 text-[14.5px] text-soft">Typical setup time: <b>{p.time}</b></p>}
        </section>

        <section className="rounded-[22px] bg-deep p-[clamp(20px,3vw,30px)] text-center text-white">
          <h2 className={h2}>Want this for your business?</h2>
          <p className="mb-[18px] text-[#c9dbd2]">Get a free demo and a fixed quote within a day.</p>
          <a className="btn-primary" target="_blank" rel="noopener" href={wa(`Hi, I would like a demo of: ${p.title}`)}>Ask on WhatsApp</a>
        </section>
      </div>
    </main>
  );
}
