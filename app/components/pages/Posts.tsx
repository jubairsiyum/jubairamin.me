import Link from "next/link";
import { BiCalendar, BiTime, BiRightArrowAlt } from "react-icons/bi";
import { getBlogPosts } from "@/lib/content";
import { DOMAIN_META } from "@/content/profile";
import { formatDate } from "@/app/utils/date";
import { StaggerGroup, StaggerItem } from "@/app/animation/MotionPrimitives";
import EmptyState from "../shared/EmptyState";

export default function Posts() {
  const posts = getBlogPosts();

  if (posts.length === 0) {
    return (
      <EmptyState
        title="Articles coming soon"
        message="I am writing deep-dive engineering notes on AI automation, MySQL architecture, and production Laravel systems."
      />
    );
  }

  return (
    <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6" staggerDelay={0.08} immediate>
      {posts.map((post) => {
        const domain = DOMAIN_META[post.category];
        return (
          <StaggerItem key={post.slug} className="flex min-w-0 w-full">
            <article className="card-interactive rounded-lg p-5 sm:p-6 w-full min-w-0 flex-1 flex flex-col justify-between gap-5 group">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-ink-muted">
                  <span className="px-2 py-0.5 rounded-sm border border-outline bg-accent-soft text-accent font-semibold">
                    {domain.shortLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <BiCalendar aria-hidden="true" />
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                  </span>
                  <span className="inline-flex items-center gap-1 tabular-nums">
                    <BiTime aria-hidden="true" />
                    <span>{post.readTime}</span>
                  </span>
                </div>

                <h2 className="font-display text-xl font-extrabold tracking-tight text-ink group-hover:text-accent transition-colors leading-snug">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>

                <p className="text-sm text-ink-secondary leading-relaxed line-clamp-3">
                  {post.description}
                </p>
              </div>

              <div className="pt-4 border-t-2 border-line flex items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-sm bg-subtle border border-outline/60 font-mono text-xs font-medium text-ink"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-wider text-ink hover:text-accent transition-colors shrink-0 group/link"
                >
                  <span>Read</span>
                  <BiRightArrowAlt
                    className="text-base transition-transform duration-150 group-hover/link:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </article>
          </StaggerItem>
        );
      })}
    </StaggerGroup>
  );
}
