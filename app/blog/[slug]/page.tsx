import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { getPost, postDate, posts } from "@/data/posts";
import { getProject } from "@/data/projects";
import { breadcrumbs, organization } from "@/lib/seo";
import { pageMeta, site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return pageMeta({ title: p.title, description: p.description, path: `/blog/${p.slug}`, article: { published: p.date, modified: p.updated ?? p.date } });
}

export default async function BlogPost({ params }: Props) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const path = `/blog/${p.slug}`;
  const project = p.related ? getProject(p.related) : undefined;

  return (
    <main className="bg-white px-[max(5vw,16px)] pt-8 pb-20">
      <JsonLd
        graph={[
          {
            "@type": "BlogPosting",
            headline: p.title,
            description: p.description,
            image: `${site.url}/og.png`,
            datePublished: p.date,
            dateModified: p.updated ?? p.date,
            mainEntityOfPage: `${site.url}${path}`,
            author: { "@type": "Organization", name: site.name, url: `${site.url}/` },
            publisher: { "@id": organization["@id"] },
          },
          breadcrumbs([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: p.title, path }]),
        ]}
      />
      <article className="mx-auto max-w-[720px]">
        <Link href="/blog" className="inline-flex min-h-11 items-center font-semibold text-tea">← All articles</Link>
        <p className="mt-5 text-sm font-bold text-tea">{p.topic}</p>
        <h1 className="mt-2 font-display text-[clamp(30px,5vw,46px)] leading-[1.1] font-extrabold tracking-[-0.02em]">{p.title}</h1>
        <p className="mt-4 text-[15px] text-soft">
          By {site.name} · <time dateTime={p.date}>{postDate(p.date)}</time> · {p.minutes} min read
        </p>

        <div className="mt-8 grid gap-4 text-[18px] leading-[1.7]">
          {p.sections.map((s, i) => (
            <section key={i} className="grid gap-4">
              {s.heading && <h2 className="mt-5 font-display text-[26px] leading-[1.2] font-extrabold">{s.heading}</h2>}
              {s.text.map((t) => <p key={t}>{t}</p>)}
              {s.list && <ul className="grid list-disc gap-2.5 pl-6 marker:text-coral">{s.list.map((l) => <li key={l}>{l}</li>)}</ul>}
            </section>
          ))}
        </div>

        {p.sources && (
          <div className="mt-10 border-t border-line pt-6 text-[15px]">
            <h2 className="font-bold">Sources</h2>
            <ul className="mt-2 grid gap-1.5">
              {p.sources.map((s) => <li key={s.url}><a href={s.url} target="_blank" rel="noopener" className="text-tea underline underline-offset-4">{s.label}</a></li>)}
            </ul>
          </div>
        )}

        <aside className="mt-10 rounded-[22px] bg-deep p-[clamp(22px,4vw,32px)] text-white">
          <h2 className="font-display text-2xl font-extrabold">Want help with this in your business?</h2>
          <p className="mt-2 text-[#c9dbd2]">Tell us what takes up your team&apos;s time. The first business check is free.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/#contact" className="btn-primary">Book a free check</Link>
            {project && <Link href={`/projects/${project.slug}`} className="btn-ghost">See {project.title}</Link>}
          </div>
        </aside>
      </article>
    </main>
  );
}
