import Link from "next/link";
import { getBlogPosts } from "@/lib/content";
import { formatDate } from "@/app/utils/date";

export default function FeaturedPosts({ params }: { params?: string }) {
  const featured = getBlogPosts().filter((p) => p.slug !== params).slice(0, 3);

  if (featured.length === 0) return null;

  return (
    <div className="space-y-3">
      {featured.map((post) => (
        <Link
          key={post.slug}
          href={`/blog/${post.slug}`}
          className="block card-interactive rounded-md p-4 group"
        >
          <p className="font-mono text-[11px] text-ink-muted tabular-nums mb-1">
            {formatDate(post.date)} • {post.readTime}
          </p>
          <h4 className="font-display text-sm font-bold text-ink group-hover:text-accent transition-colors leading-snug">
            {post.title}
          </h4>
        </Link>
      ))}
    </div>
  );
}
