import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BiLeftArrowAlt, BiCalendar, BiLinkExternal } from "react-icons/bi";
import { getTilNoteBySlug, getTilNotes } from "@/lib/content";
import { formatDate } from "@/app/utils/date";
import MarkdownRenderer from "@/app/components/shared/MarkdownRenderer";
import CodeBlock from "@/app/components/shared/CodeBlock";
import SharePost from "@/app/components/shared/SharePost";

type Props = {
  params: Promise<{ post: string }>;
};

export function generateStaticParams() {
  return getTilNotes().map((note) => ({
    post: note.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { post: slug } = await params;
  const note = getTilNoteBySlug(slug);

  if (!note) {
    return { title: "T.I.L. Note Not Found" };
  }

  return {
    title: `${note.title} | Notes`,
    description: note.summary,
    keywords: note.tags,
  };
}

export default async function TilDetailPage({ params }: Props) {
  const { post: slug } = await params;
  const note = getTilNoteBySlug(slug);

  if (!note) {
    notFound();
  }

  return (
    <main className="w-full min-w-0 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      <div>
        <Link
          href="/til"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary hover:text-ink transition-colors"
        >
          <BiLeftArrowAlt className="text-lg" aria-hidden="true" />
          <span>Back to all T.I.L. notes</span>
        </Link>
      </div>

      <article className="space-y-8 min-w-0">
        <header className="space-y-4 pb-8 border-b border-line">
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-ink-muted">
            <span className="px-2.5 py-0.5 rounded-md bg-accent-soft text-accent font-medium">
              {note.category}
            </span>
            <span className="capitalize px-2.5 py-0.5 rounded-md bg-subtle border border-line text-ink-secondary">
              {note.difficulty}
            </span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <BiCalendar aria-hidden="true" />
              <time dateTime={note.date}>{formatDate(note.date)}</time>
            </span>
          </div>

          <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-ink leading-tight break-words">
            {note.title}
          </h1>

          <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
            {note.summary}
          </p>

          {note.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {note.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded-md bg-subtle border border-line font-mono text-xs text-ink-secondary"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </header>

        <MarkdownRenderer content={note.content} />

        {note.codeExample && (
          <section className="space-y-2">
            <h2 className="font-display text-xl font-bold text-ink">
              Code Example
            </h2>
            <CodeBlock value={note.codeExample} />
          </section>
        )}

        {note.resources && note.resources.length > 0 && (
          <section className="card-surface rounded-2xl p-6 space-y-3">
            <h2 className="font-mono text-xs uppercase tracking-wider text-ink-muted">
              References &amp; Further Reading
            </h2>
            <ul className="space-y-2">
              {note.resources.map((res) => (
                <li key={res.url}>
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline break-words"
                  >
                    <span>{res.title}</span>
                    <BiLinkExternal className="text-sm" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="pt-4">
          <SharePost
            title={note.title}
            slug={note.slug}
            description={note.summary}
            basePath="/til/"
          />
        </div>
      </article>
    </main>
  );
}
