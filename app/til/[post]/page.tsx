import { Metadata } from "next";
import { Slide } from "../../animation/Slide";
import { TILType } from "@/types";
import { sanityFetch } from "@/lib/sanity.client";
import { singleTilQuery, tilsQuery } from "@/lib/sanity.query";
import { PortableText } from "@portabletext/react";
import { CustomPortableText } from "@/app/components/shared/CustomPortableText";
import Image from "next/image";
import Link from "next/link";
import { BiArrowBack, BiCalendar, BiTag, BiLink } from "react-icons/bi";
import { HiLightBulb } from "react-icons/hi";
import { notFound } from "next/navigation";
import Clipoboard from "@/app/components/shared/Clipoboard";

type Props = {
  params: Promise<{
    post: string;
  }>;
};

const categoryBg: Record<string, string> = {
  backend: "bg-surface-sky",
  frontend: "bg-surface-lavender",
  database: "bg-surface-mint",
  devops: "bg-surface-cream",
  architecture: "bg-surface-sky",
  security: "bg-surface-cream",
  performance: "bg-surface-lime",
  testing: "bg-surface-mint",
  tools: "bg-surface-warm",
  "best-practices": "bg-surface-lavender",
  api: "bg-surface-sky",
  "php-laravel": "bg-surface-cream",
  javascript: "bg-surface-lime",
  other: "bg-surface-warm",
};

const categoryLabels: Record<string, string> = {
  backend: "Backend Development",
  frontend: "Frontend Development",
  database: "Database",
  devops: "DevOps & Cloud",
  architecture: "Architecture & Design",
  security: "Security",
  performance: "Performance",
  testing: "Testing",
  tools: "Tools & CLI",
  "best-practices": "Best Practices",
  api: "API Development",
  "php-laravel": "PHP & Laravel",
  javascript: "JavaScript & Node.js",
  other: "Other",
};

const difficultyBadges: Record<string, { color: string; label: string }> = {
  beginner: { color: "bg-surface-mint text-ink", label: "Beginner" },
  intermediate: { color: "bg-surface-cream text-ink", label: "Intermediate" },
  advanced: { color: "bg-brand text-white", label: "Advanced" },
};

const longDateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { post: slug } = await params;
  const til: TILType = await sanityFetch({
    query: singleTilQuery,
    tags: [`til:${slug}`],
    qParams: { slug },
  });

  if (!til) {
    return { title: "TIL Not Found" };
  }

  return {
    title: `${til.title} | TIL`,
    metadataBase: new URL(`https://jubairamin.me/til/${til.slug}`),
    description: til.summary,
    openGraph: {
      title: `${til.title} | TIL`,
      url: `https://jubairamin.me/til/${til.slug}`,
      description: til.summary,
      images:
        "https://res.cloudinary.com/jubairamin/image/upload/v1763562854/Jubair_amin_xggdyo.png",
    },
  };
}

export async function generateStaticParams() {
  const tils: TILType[] = await sanityFetch({
    query: tilsQuery,
    tags: ["til"],
  });

  return (tils ?? []).map((til) => ({
    post: til.slug,
  }));
}

export default async function TILDetail({ params }: Props) {
  const { post: slug } = await params;
  const til: TILType = await sanityFetch({
    query: singleTilQuery,
    tags: [`til:${slug}`],
    qParams: { slug },
  });

  if (!til) {
    notFound();
  }

  const difficulty =
    difficultyBadges[til.difficulty] || difficultyBadges.beginner;

  return (
    <main className="flex-1 bg-surface py-12 sm:py-20 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-brutal-grid pointer-events-none opacity-40"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <Slide>
          <Link
            href="/til"
            className="inline-flex items-center gap-2 font-display font-black text-xs uppercase tracking-widest px-4 py-2 bg-surface border-4 border-ink shadow-brutal-xs hover:bg-ink hover:text-surface transition-colors duration-150 mb-8"
          >
            <BiArrowBack className="w-4 h-4" aria-hidden="true" />
            <span>Back to All Learnings</span>
          </Link>

          {/* Header Card */}
          <header
            className={`${categoryBg[til.category] || categoryBg.other} p-6 sm:p-8 border-4 border-ink shadow-brutal-lg mb-10`}
          >
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-display font-black uppercase tracking-widest bg-ink text-surface">
                <BiTag className="w-3.5 h-3.5" aria-hidden="true" />
                {categoryLabels[til.category] || til.category}
              </span>
              <span
                className={`inline-flex items-center px-3 py-1 text-xs font-display font-black uppercase tracking-widest border-2 border-ink shadow-brutal-xs ${difficulty.color}`}
              >
                {difficulty.label}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 text-xs font-mono font-bold bg-surface border-2 border-ink text-ink tabular-nums">
                <BiCalendar className="w-3.5 h-3.5" aria-hidden="true" />
                <time dateTime={til.date}>
                  {longDateFormatter.format(new Date(til.date))}
                </time>
              </span>
            </div>

            <h1 className="font-display font-black uppercase tracking-tighter text-3xl sm:text-5xl leading-[0.95] text-ink mb-4">
              {til.title}
            </h1>
            <p className="text-base sm:text-lg text-ink/85 font-medium leading-relaxed">
              {til.summary}
            </p>

            {til.tags && til.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-6 pt-5 border-t-4 border-ink">
                {til.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 text-xs font-mono font-bold bg-surface border-2 border-ink text-ink"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </header>

          {/* Main Code Example */}
          {til.codeExample && (
            <section className="mb-10">
              <h2 className="font-display font-black uppercase tracking-tight text-2xl text-ink mb-4 flex items-center gap-2">
                <HiLightBulb className="w-6 h-6 text-brand" aria-hidden="true" />
                <span>Code Example</span>
              </h2>
              <div className="border-4 border-ink shadow-brutal overflow-hidden">
                <div className="flex items-center justify-between bg-surface-cream border-b-4 border-ink px-4 py-2.5">
                  <span className="font-mono text-xs font-bold uppercase text-ink">
                    {til.codeExample.filename ||
                      til.codeExample.language ||
                      "snippet"}
                  </span>
                  <Clipoboard content={til.codeExample.code} />
                </div>
                <pre className="p-5 overflow-x-auto bg-[#141417] text-zinc-100 text-sm font-mono">
                  <code>{til.codeExample.code}</code>
                </pre>
              </div>
            </section>
          )}

          {/* Detailed Body */}
          <article className="card-brutal p-6 sm:p-10 mb-10">
            <PortableText value={til.body} components={CustomPortableText} />
          </article>

          {/* Useful Resources */}
          {til.resources && til.resources.length > 0 && (
            <section className="mb-8 p-6 bg-surface-sky border-4 border-ink shadow-brutal-sm">
              <h2 className="font-display font-black uppercase tracking-tight text-xl text-ink mb-4 flex items-center gap-2">
                <BiLink className="w-6 h-6 text-brand" aria-hidden="true" />
                <span>Useful Resources</span>
              </h2>
              <ul className="space-y-2.5">
                {til.resources.map((resource, i) => (
                  <li key={i}>
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-bold text-ink hover:text-brand underline decoration-2 underline-offset-4 transition-colors duration-150"
                    >
                      <span>{resource.title}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Related Post */}
          {til.relatedTo && (
            <section className="mb-8 p-6 bg-surface-cream border-4 border-ink shadow-brutal-sm">
              <h3 className="font-display font-black uppercase text-xs tracking-widest text-brand mb-2">
                Related Deep Dive
              </h3>
              <Link
                href={`/blog/${til.relatedTo.slug}`}
                className="font-display font-black uppercase text-xl text-ink hover:text-brand transition-colors duration-150"
              >
                {til.relatedTo.title} &rarr;
              </Link>
            </section>
          )}

          {/* Author */}
          {til.author && (
            <footer className="mt-10 pt-8 border-t-4 border-ink flex items-center gap-4">
              {til.author.photo?.image && (
                <div className="relative w-14 h-14 border-4 border-ink overflow-hidden shrink-0">
                  <Image
                    src={til.author.photo.image}
                    alt={til.author.photo.alt || til.author.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
              )}
              <div>
                <p className="font-mono text-xs uppercase font-bold text-muted">
                  Documented by
                </p>
                <p className="font-display font-black uppercase text-lg text-ink">
                  {til.author.name}
                </p>
              </div>
            </footer>
          )}
        </Slide>
      </div>
    </main>
  );
}
