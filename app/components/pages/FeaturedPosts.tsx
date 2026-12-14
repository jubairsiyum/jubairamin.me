import Link from "next/link";
import Image from "next/image";
import { postsQuery } from "@/lib/sanity.query";
import type { PostType } from "@/types";
import { sanityFetch } from "@/lib/sanity.client";

const fallbackImage: string =
  "https://res.cloudinary.com/jubairamin/image/upload/v1763563395/blog_xkuntv.png";

export default async function FeaturedPosts({ params }: { params?: string }) {
  const featuredPosts: PostType[] = await sanityFetch({
    query: postsQuery,
    tags: ["Post"],
  });

  const visible = (featuredPosts ?? []).filter(
    (post) =>
      post.featured === true &&
      post.isPublished === true &&
      post.slug !== params
  );

  if (visible.length === 0) return null;

  return (
    <div className="space-y-4">
      {visible.map((post) => (
        <article key={post._id}>
          <Link
            href={`/blog/${post.slug}`}
            className="group flex flex-col gap-3 bg-surface border-4 border-ink p-4 shadow-brutal-xs hover:-translate-y-0.5 hover:shadow-brutal-sm transition-[transform,box-shadow] duration-150"
          >
            <div className="relative w-full aspect-[16/9] border-2 border-ink overflow-hidden bg-surface-warm">
              <Image
                src={post.coverImage?.image || fallbackImage}
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                alt={post.coverImage?.alt || post.title}
                fill
                sizes="(max-width: 1024px) 100vw, 320px"
                placeholder={post.coverImage?.lqip ? "blur" : "empty"}
                blurDataURL={post.coverImage?.lqip || ""}
              />
            </div>
            <div>
              <h4 className="font-display font-black uppercase text-base tracking-tight text-ink group-hover:text-brand transition-colors duration-150 mb-1.5 line-clamp-2">
                {post.title}
              </h4>
              <p className="text-muted text-xs font-medium line-clamp-2">
                {post.description}
              </p>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}
