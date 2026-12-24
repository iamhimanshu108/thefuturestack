import type { MetadataRoute } from "next";
import { posts } from "@/data/posts";
import { projects } from "@/data/projects";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const newest = posts.map((p) => p.updated ?? p.date).sort().at(-1);
  return [
    { url: `${site.url}/` },
    { url: `${site.url}/blog`, lastModified: newest },
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: p.updated ?? p.date })),
    ...projects.map((p) => ({ url: `${site.url}/projects/${p.slug}` })),
  ];
}
