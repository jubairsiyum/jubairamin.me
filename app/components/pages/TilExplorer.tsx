"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { BiCalendar, BiRightArrowAlt } from "react-icons/bi";
import type { TilNote } from "@/content/types";
import { formatDate } from "@/app/utils/date";
import EmptyState from "../shared/EmptyState";

const CATEGORY_LABELS: Record<string, string> = {
  all: "All Notes",
  "php-laravel": "PHP & Laravel",
  databases: "MySQL & Databases",
  "ai-automation": "AI & Automation",
  javascript: "JavaScript / TS",
  devops: "Cloud & DevOps",
  other: "General",
};

interface TilExplorerProps {
  notes: TilNote[];
}

export default function TilExplorer({ notes }: TilExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const availableCategories = useMemo(() => {
    const unique = Array.from(new Set(notes.map((n) => n.category)));
    return ["all", ...unique];
  }, [notes]);

  const filtered = useMemo(() => {
    if (selectedCategory === "all") return notes;
    return notes.filter((n) => n.category === selectedCategory);
  }, [notes, selectedCategory]);

  if (notes.length === 0) {
    return (
      <EmptyState
        title="No T.I.L. notes yet"
        message="Quick engineering snippets and lessons learned will appear here."
      />
    );
  }

  return (
    <div className="space-y-8">
      <div
        role="tablist"
        aria-label="Filter TIL notes by topic"
        className="flex flex-wrap items-center gap-2.5"
      >
        {availableCategories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold border-2 transition-colors cursor-pointer ${
                active
                  ? "bg-ink text-canvas border-outline shadow-[3px_3px_0_0_var(--shadow-accent)]"
                  : "bg-surface text-ink border-outline shadow-[2px_2px_0_0_var(--shadow-hard)] hover:bg-subtle"
              }`}
            >
              {CATEGORY_LABELS[cat] || cat}
            </button>
          );
        })}
      </div>

      <div className="space-y-5">
        {filtered.map((note) => (
          <article
            key={note.slug}
            className="card-interactive rounded-lg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 group"
          >
            <div className="space-y-2 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-ink-muted">
                <span className="px-2 py-0.5 rounded-sm border border-outline bg-accent-soft text-accent font-semibold">
                  {CATEGORY_LABELS[note.category] || note.category}
                </span>
                <span className="capitalize px-2 py-0.5 rounded-sm bg-subtle border border-outline/70 text-ink font-medium">
                  {note.difficulty}
                </span>
                <span className="inline-flex items-center gap-1 tabular-nums">
                  <BiCalendar aria-hidden="true" />
                  <time dateTime={note.date}>{formatDate(note.date)}</time>
                </span>
              </div>

              <h2 className="font-display text-lg sm:text-xl font-extrabold text-ink group-hover:text-accent transition-colors leading-snug">
                <Link href={`/til/${note.slug}`}>{note.title}</Link>
              </h2>

              <p className="text-sm text-ink-secondary leading-relaxed">
                {note.summary}
              </p>

              {note.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {note.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-sm bg-canvas border border-outline/60 font-mono text-[11px] font-medium text-ink"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <Link
              href={`/til/${note.slug}`}
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink hover:text-accent transition-colors shrink-0"
            >
              <span>Read note</span>
              <BiRightArrowAlt className="text-lg" aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
