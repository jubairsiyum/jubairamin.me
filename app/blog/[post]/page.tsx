import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BiLeftArrowAlt, BiCalendar, BiTime } from "react-icons/bi";
import { getBlogPostBySlug, getBlogPosts } from "@/lib/content";
import { DOMAIN_META } from "@/content/profile";
import { formatDate } from "@/app/utils/date";
import MarkdownRenderer from "@/app/components/shared/MarkdownRenderer";
import SharePost from "@/app/components/shared/SharePost";
import FeaturedPosts from "@/app/components/pages/FeaturedPosts";
import Comments from "@/app/components/shared/Comments";

type Props = {
  params: Promise<{ post: string }>;
};

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({
    post: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { post: slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return { title: "Article Not Found" };
  }

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      url: `https://jubairamin.pro/blog/${post.slug}`,
    },
    alternates: {
      canonical: post.canonicalLink || `https://jubairamin.pro/blog/${post.slug}`,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { post: slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const domain = DOMAIN_META[post.category];

  return (
    <main className="w-full min-w-0 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="mb-8">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-secondary hover:text-accent transition-colors"
        >
          <BiLeftArrowAlt className="text-lg" aria-hidden="true" />
          <span>Back to all articles</span>
        </Link>
      </div>

      <article className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        <div className="lg:col-span-8 min-w-0 space-y-8">
          <header className="space-y-4 pb-8 border-b-2 border-outline">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-ink-muted">
              <span className="px-2.5 py-0.5 rounded-sm border border-outline bg-accent-soft text-accent font-semibold">
                {domain.label}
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

            <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-ink leading-[1.14] break-words">
              {post.title}
            </h1>

            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
              {post.description}
            </p>
          </header>

          {post.coverImage && (
            <div className="card-surface rounded-lg overflow-hidden">
              <Image
                src={post.coverImage.src}
                alt={post.coverImage.alt}
                width={900}
                height={500}
                className="w-full h-auto object-cover"
                priority
              />
            </div>
          )}

          <MarkdownRenderer content={post.content} />

          <div className="pt-8 border-t-2 border-outline">
            <Comments />
          </div>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-4 min-w-0 space-y-6">
          <div className="lg:sticky lg:top-24 space-y-6">
            <section className="card-surface rounded-lg p-5 space-y-3">
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-ink-muted">
                Written By
              </h3>
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-md border-2 border-outline bg-[#18191d] overflow-hidden shrink-0">
                  <Image
                    src={post.author.avatar}
                    alt={post.author.name}
                    width={48}
                    height={48}
                    className="h-full w-full object-cover object-[50%_18%]"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold text-ink truncate">
                    {post.author.name}
                  </p>
                  <p className="text-xs text-ink-muted truncate">
                    {post.author.role}
                  </p>
                </div>
              </div>
            </section>

            {post.tags.length > 0 && (
              <section className="card-surface rounded-lg p-5 space-y-3">
                <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-ink-muted">
                  Topics
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-sm bg-subtle border border-outline/70 font-mono text-xs font-medium text-ink"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </section>
            )}

            <SharePost
              title={post.title}
              slug={post.slug}
              description={post.description}
              basePath="/blog/"
            />

            <section className="space-y-3">
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-ink-muted">
                More Articles
              </h3>
              <FeaturedPosts params={post.slug} />
            </section>
          </div>
        </aside>
      </article>
    </main>
  );
}
