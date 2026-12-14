import Image from "next/image";
import Link from "next/link";
import { postsQuery } from "@/lib/sanity.query";
import { PostType } from "@/types";
import EmptyState from "../shared/EmptyState";
import { BiSolidTime } from "react-icons/bi";
import { formatDate } from "../../utils/date";
import { HiCalendar } from "react-icons/hi";
import { sanityFetch } from "@/lib/sanity.client";
import { readTime } from "@/app/utils/readTime";
import { toPlainText } from "@portabletext/react";

const fallbackImage: string =
  "https://res.cloudinary.com/jubairamin/image/upload/v1763563395/blog_xkuntv.png";

export default async function Posts() {
  const posts: PostType[] = await sanityFetch({
    query: postsQuery,
    tags: ["Post"],
  });

  const published = (posts ?? []).filter((post) => post.isPublished === true);

  return (
    <section>
      {published.length > 0 ? (
        <div className="grid lg:grid-cols-2 grid-cols-1 gap-8 mb-12">
          {published.map((post) => (
            <article key={post._id}>
              <Link
                href={`/blog/${post.slug}`}
                className="group card-brutal-interactive flex flex-col h-full overflow-hidden"
              >
                <div className="relative w-full aspect-[16/9] bg-black border-b-4 border-ink overflow-hidden">
                  <Image
                    src={post.coverImage?.image || fallbackImage}
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    alt={post.coverImage?.alt || post.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    placeholder={post.coverImage?.lqip ? "blur" : "empty"}
                    blurDataURL={post.coverImage?.lqip || ""}
                  />
                  {post.featured && (
                    <span className="absolute right-3 top-3 bg-ink text-surface border-2 border-surface px-2.5 py-1 text-[10px] font-display font-black uppercase tracking-widest shadow-brutal-brand-sm">
                      Featured
                    </span>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <h2 className="font-display font-black uppercase tracking-tight text-2xl text-ink group-hover:text-brand transition-colors duration-150 mb-3 line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="text-muted font-medium text-sm sm:text-base leading-relaxed flex-1 line-clamp-3">
                    {post.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-4 mt-6 pt-4 border-t-4 border-ink text-xs font-mono font-bold text-ink">
                    <div className="flex items-center gap-4">
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <HiCalendar aria-hidden="true" />
                        <time
                          dateTime={post.date ? post.date : post._createdAt}
                        >
                          {post.date
                            ? formatDate(post.date)
                            : formatDate(post._createdAt)}
                        </time>
                      </span>
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <BiSolidTime aria-hidden="true" />
                        <span>{readTime(toPlainText(post.body))}</span>
                      </span>
                    </div>

                    <span className="w-8 h-8 border-2 border-ink bg-surface flex items-center justify-center group-hover:bg-brand group-hover:border-brand group-hover:text-white transition-colors duration-150">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={3}
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="square"
                          strokeLinejoin="miter"
                          d="M14 5l7 7m0 0l-7 7m7-7H3"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState value="Blog Post" />
      )}
    </section>
  );
}
