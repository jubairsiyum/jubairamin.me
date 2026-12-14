import { Metadata } from "next";
import { Slide } from "../animation/Slide";
import PageHeading from "@/app/components/shared/PageHeading";
import { TILType } from "@/types";
import { sanityFetch } from "@/lib/sanity.client";
import { tilsQuery } from "@/lib/sanity.query";
import Link from "next/link";
import { BiCalendar, BiTag } from "react-icons/bi";
import { HiLightBulb } from "react-icons/hi";
import EmptyState from "../components/shared/EmptyState";

export const metadata: Metadata = {
  title: "Today I Learned | Jubair Amin",
  metadataBase: new URL("https://jubairamin.me/til"),
  description:
    "Quick learnings and insights from daily backend development exploration. Bite-sized knowledge from building with PHP, Laravel, MySQL, and more.",
  openGraph: {
    title: "Today I Learned | Jubair Amin",
    url: "https://jubairamin.me/til",
    description:
      "Quick learnings and insights from daily backend development exploration. Bite-sized knowledge from building with PHP, Laravel, MySQL, and more.",
    images:
      "https://res.cloudinary.com/jubairamin/image/upload/v1763562854/Jubair_amin_xggdyo.png",
  },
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
  backend: "Backend",
  frontend: "Frontend",
  database: "Database",
  devops: "DevOps & Cloud",
  architecture: "Architecture",
  security: "Security",
  performance: "Performance",
  testing: "Testing",
  tools: "Tools & CLI",
  "best-practices": "Best Practices",
  api: "API Design",
  "php-laravel": "PHP & Laravel",
  javascript: "JavaScript",
  other: "Other",
};

const difficultyBadges: Record<string, { color: string; label: string }> = {
  beginner: { color: "bg-surface-mint text-ink", label: "Beginner" },
  intermediate: { color: "bg-surface-cream text-ink", label: "Intermediate" },
  advanced: { color: "bg-brand text-white", label: "Advanced" },
};

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
});

export default async function TIL() {
  const tils: TILType[] = await sanityFetch({
    query: tilsQuery,
    tags: ["til"],
  });

  return (
    <main className="flex-1 bg-surface py-16 sm:py-24 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-brutal-grid pointer-events-none opacity-50"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <PageHeading
          eyebrow="Bite-Sized Knowledge"
          title="Today I Learned"
          description="Quick learnings, gotchas, and engineering notes from daily backend development. Small discoveries that save hours later."
        />

        {!tils || tils.length === 0 ? (
          <Slide delay={0.08}>
            <EmptyState
              icon={<HiLightBulb />}
              title="No Learnings Shared Yet"
              message="Quick engineering notes will appear here as soon as they are published."
            />
          </Slide>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {tils.map((til, index) => {
              const difficulty =
                difficultyBadges[til.difficulty] || difficultyBadges.beginner;
              return (
                <Slide key={til._id} delay={0.05 * (index % 6)}>
                  <Link
                    href={`/til/${til.slug}`}
                    className="group card-brutal-interactive flex flex-col h-full overflow-hidden"
                  >
                    {/* Header Tint */}
                    <div
                      className={`${categoryBg[til.category] || categoryBg.other} border-b-4 border-ink p-4 flex flex-wrap items-center justify-between gap-2`}
                    >
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-display font-black uppercase tracking-widest bg-ink text-surface">
                        <BiTag className="w-3 h-3" aria-hidden="true" />
                        {categoryLabels[til.category] || til.category}
                      </span>
                      <span
                        className={`inline-flex items-center px-2.5 py-1 text-[10px] font-display font-black uppercase tracking-widest border-2 border-ink shadow-brutal-xs ${difficulty.color}`}
                      >
                        {difficulty.label}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="p-6 flex-1 flex flex-col">
                      <h2 className="font-display font-black uppercase tracking-tight text-xl sm:text-2xl text-ink group-hover:text-brand transition-colors duration-150 line-clamp-2 mb-3">
                        {til.title}
                      </h2>

                      <p className="text-sm text-muted font-medium leading-relaxed mb-5 line-clamp-3 flex-1">
                        {til.summary}
                      </p>

                      {til.tags && til.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-5">
                          {til.tags.slice(0, 3).map((tag, i) => (
                            <span
                              key={i}
                              className="px-2 py-0.5 text-[11px] font-mono font-bold bg-surface-warm border-2 border-ink text-ink"
                            >
                              #{tag}
                            </span>
                          ))}
                          {til.tags.length > 3 && (
                            <span className="px-2 py-0.5 text-[11px] font-mono font-bold text-muted tabular-nums">
                              +{til.tags.length - 3}
                            </span>
                          )}
                        </div>
                      )}

                      <div className="mt-auto pt-4 border-t-4 border-ink flex items-center justify-between text-xs font-mono font-bold text-ink">
                        <span className="inline-flex items-center gap-1.5 tabular-nums">
                          <BiCalendar className="w-4 h-4" aria-hidden="true" />
                          <time dateTime={til.date}>
                            {dateFormatter.format(new Date(til.date))}
                          </time>
                        </span>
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
                </Slide>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
