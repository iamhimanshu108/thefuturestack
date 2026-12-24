import Link from "next/link";
import type { CSSProperties } from "react";
import { postDate, type Post } from "@/data/posts";

export function PostCard({ post, as: Title = "h2" }: { post: Post; as?: "h2" | "h3" }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      style={{ "--c": post.color } as CSSProperties}
      className="group card flex h-full flex-col gap-3 overflow-hidden border-t-[6px] border-t-(--c) p-[26px] transition-transform duration-300 hover:-translate-y-1"
    >
      <span className="text-[13px] font-bold tracking-[0.04em] text-tea">{post.topic}</span>
      <Title className="font-display text-[21px] leading-[1.25] font-extrabold">{post.title}</Title>
      <p className="text-[15px] text-soft">{post.description}</p>
      <span className="mt-auto pt-2 text-[13.5px] text-soft">
        <time dateTime={post.date}>{postDate(post.date)}</time> · {post.minutes} min read
      </span>
    </Link>
  );
}
