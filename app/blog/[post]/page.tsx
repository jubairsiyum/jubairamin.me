import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import type { PostType } from "@/types";
import { singlePostQuery } from "@/lib/sanity.query";
import { PortableText, toPlainText } from "@portabletext/react";
import { CustomPortableText } from "../../components/shared/CustomPortableText";
import { BiArrowBack, BiSolidTime } from "react-icons/bi";
import { formatDate } from "../../utils/date";
import SharePost from "../../components/shared/SharePost";
import FeaturedPosts from "../../components/pages/FeaturedPosts";
import { Slide } from "../../animation/Slide";
import { urlFor } from "@/lib/sanity.image";
import Comments from "@/app/components/shared/Comments";
import { HiCalendar, HiChat } from "react-icons/hi";
import { sanityFetch } from "@/lib/sanity.client";
import { readTime } from "@/app/utils/readTime";
import PageHeading from "@/app/components/shared/PageHeading";

type Props = {
  params: Promise<{
    post: string;
  }>;
};

const fallbackImage: string =
  "https://res.cloudinary.com/jubairamin/image/upload/v1763563395/blog_xkuntv.png";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { post: slug } = await params;
  const post: PostType = await sanityFetch({
    query: singlePostQuery,
    tags: ["Post"],
    qParams: { slug },
  });

  if (!post) {
    notFound();
  }

  const twitterHandle = post.author?.twitterUrl
    ? post.author.twitterUrl.split("twitter.com/")[1]
    : undefined;

  return {
    title: `${post.title} | Jubair Amin`,
    metadataBase: new URL(`https://jubairamin.me/blog/${post.slug}`),
    description: post.description,
    publisher: post.author?.name,
    keywords: post.tags,
    alternates: {
      canonical:
        post.canonicalLink || `https://jubairamin.me/blog/${post.slug}`,
    },
    openGraph: {
      images: post.coverImage?.image
        ? urlFor(post.coverImage.image).width(1200).height(630).url()
        : fallbackImage,
      url: `https://jubairamin.me/blog/${post.slug}`,
      title: post.title,
      description: post.description,
      type: "article",
      siteName: "jubairamin.me",
      authors: post.author?.name,
      tags: post.tags,
      publishedTime: post._createdAt,
      modifiedTime: post._updatedAt || "",
    },
    twitter: {
      title: post.title,
      description: post.description,
      images: post.coverImage?.image
        ? urlFor(post.coverImage.image).width(680).height(340).url()
        : fallbackImage,
      ...(twitterHandle
        ? { creator: `@${twitterHandle}`, site: `@${twitterHandle}` }
        : {}),
      card: "summary_large_image",
    },
  };
}

export default async function Post({ params }: Props) {
  const { post: slug } = await params;
  const post: PostType = await sanityFetch({
    query: singlePostQuery,
    tags: ["Post"],
    qParams: { slug },
  });

  if (!post) {
    notFound();
  }

  const words = toPlainText(post.body);

  return (
    <main className="flex-1 bg-surface py-12 sm:py-20 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-brutal-grid pointer-events-none opacity-40"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Breadcrumb */}
        <header className="mb-10 pb-5 border-b-4 border-ink flex items-center gap-3 min-w-0">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-display font-black text-xs uppercase tracking-widest px-4 py-2 bg-surface border-4 border-ink shadow-brutal-xs hover:bg-ink hover:text-surface transition-colors duration-150 shrink-0"
          >
            <BiArrowBack className="w-4 h-4" aria-hidden="true" />
            <span>Blog</span>
          </Link>
          <span className="font-mono font-bold text-muted" aria-hidden="true">
            /
          </span>
          <p className="text-muted text-sm font-mono font-bold truncate min-w-0">
            {post.title}
          </p>
        </header>

        <article>
          <Slide className="grid lg:grid-cols-[minmax(0,1fr)_340px] grid-cols-1 gap-10 lg:gap-12 relative">
            <div className="min-w-0">
              {/* Meta pills */}
              <div className="flex items-center flex-wrap gap-3 text-xs mb-6 font-mono font-bold">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface-cream border-2 border-ink text-ink tabular-nums">
                  <HiCalendar aria-hidden="true" />
                  <time dateTime={post.date ? post.date : post._createdAt}>
                    {post.date
                      ? formatDate(post.date)
                      : formatDate(post._createdAt)}
                  </time>
                </span>

                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface-sky border-2 border-ink text-ink tabular-nums">
                  <BiSolidTime aria-hidden="true" />
                  <span>{readTime(words)}</span>
                </span>

                <Link
                  href="#comments"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface border-2 border-ink text-ink hover:bg-brand hover:text-white transition-colors duration-150"
                >
                  <HiChat aria-hidden="true" />
                  <span>Comments</span>
                </Link>
              </div>

              <PageHeading title={post.title} description={post.description} />

              <div className="relative w-full aspect-[16/9] border-4 border-ink shadow-brutal-lg overflow-hidden bg-black mb-10">
                <Image
                  className="object-cover"
                  fill
                  sizes="(max-width: 1024px) 100vw, 800px"
                  src={post.coverImage?.image || fallbackImage}
                  alt={post.coverImage?.alt || post.title}
                  quality={95}
                  priority
                  placeholder={post.coverImage?.lqip ? "blur" : "empty"}
                  blurDataURL={post.coverImage?.lqip || ""}
                />
              </div>

              <div className="card-brutal p-6 sm:p-10">
                <PortableText value={post.body} components={CustomPortableText} />
              </div>
            </div>

            {/* Sidebar */}
            <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:self-start">
              {post.author && (
                <section className="p-6 bg-surface-elevated border-4 border-ink shadow-brutal-sm">
                  <h3 className="font-display font-black uppercase tracking-widest text-xs text-brand mb-4">
                    Written By
                  </h3>
                  <address className="flex items-center gap-x-4 not-italic">
                    {post.author.photo?.image && (
                      <div className="relative w-14 h-14 shrink-0 border-4 border-ink overflow-hidden bg-surface-cream">
                        <Image
                          src={urlFor(post.author.photo.image)
                            .width(120)
                            .height(120)
                            .url()}
                          alt={post.author.photo.alt || post.author.name}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="font-display font-black uppercase text-base tracking-tight text-ink">
                        {post.author.name}
                      </p>
                      {post.author.twitterUrl && (
                        <a
                          href={post.author.twitterUrl}
                          className="text-brand text-xs font-mono font-bold hover:underline"
                          rel="noreferrer noopener"
                          target="_blank"
                        >
                          {`@${post.author.twitterUrl.split("twitter.com/")[1]}`}
                        </a>
                      )}
                    </div>
                  </address>
                </section>
              )}

              {post.tags && post.tags.length > 0 && (
                <section className="p-6 bg-surface-elevated border-4 border-ink shadow-brutal-sm">
                  <h3 className="font-display font-black uppercase tracking-widest text-sm text-ink mb-4 border-b-4 border-ink inline-block pb-1">
                    Tags
                  </h3>
                  <ul className="flex flex-wrap items-center gap-2">
                    {post.tags.map((tag, id) => (
                      <li
                        key={id}
                        className="bg-surface-warm border-2 border-ink px-3 py-1 text-xs font-mono font-bold uppercase text-ink"
                      >
                        #{tag}
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <SharePost
                title={post.title}
                slug={post.slug}
                description={post.description}
              />

              <section className="p-6 bg-surface-warm border-4 border-ink shadow-brutal-sm">
                <h3 className="font-display font-black uppercase tracking-widest text-sm text-ink mb-4 border-b-4 border-ink inline-block pb-1">
                  Featured
                </h3>
                <FeaturedPosts params={slug} />
              </section>
            </aside>
          </Slide>
        </article>

        <section
          id="comments"
          className="max-w-4xl mt-16 border-t-8 border-ink pt-12"
        >
          <h2 className="font-display font-black uppercase tracking-tighter text-3xl sm:text-4xl text-ink mb-8">
            Discussion<span className="text-brand">.</span>
          </h2>
          <div className="card-brutal p-6">
            <Comments />
          </div>
        </section>
      </div>
    </main>
  );
}
