import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { PostCard } from "@/components/PostCard";
import { posts } from "@/data/posts";
import { breadcrumbs } from "@/lib/seo";
import { pageMeta } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Blog: business, AI and tech",
  description: "The Future Stack blog: plain, practical articles on AI, GST, Tally, CRM and technology for small and growing businesses in India.",
  path: "/blog",
});

export default function Blog() {
  return (
    <main className="band min-h-[70vh] bg-mist">
      <JsonLd graph={[breadcrumbs([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }])]} />
      <div className="wrap">
        <span className="eyebrow">Blog</span>
        <h1 className="h2">The Future Stack blog</h1>
        <p className="lead">Business, AI and technology in plain words, for owners who would rather run the shop than read a manual.</p>
        <div className="mt-9 grid gap-[22px] md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      </div>
    </main>
  );
}
