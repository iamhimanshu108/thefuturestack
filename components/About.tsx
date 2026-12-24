import Link from "next/link";
import { posts } from "@/data/posts";
import { Mark } from "./Mark";
import { PostCard } from "./PostCard";
import { Reveal } from "./Reveal";

/** Who we are in plain words, followed by the latest blog articles. */
export function About() {
  return (
    <section id="about" className="band">
      <div className="wrap">
        <Reveal>
          <span className="eyebrow">About us</span>
          <h2 className="h2">What is <Mark color="var(--color-leaf)">The Future Stack</Mark>?</h2>
          <p className="lead">
            The Future Stack is a technology company that helps businesses save time with AI and simple software. We set up attendance, HR and
            payroll, CRM, ERP, Tally integration, billing and websites, then train your team and stay on call.
          </p>
        </Reveal>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-3">
          <h3 className="font-display text-2xl font-extrabold">From our blog</h3>
          <Link href="/blog" className="inline-flex min-h-11 items-center font-bold text-tea">See all articles →</Link>
        </div>
        <div className="mt-5 grid gap-[22px] md:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 3).map((p) => <PostCard key={p.slug} post={p} as="h3" />)}
        </div>
      </div>
    </section>
  );
}
