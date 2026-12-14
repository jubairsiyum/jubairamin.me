"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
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
    <div className="space-y-8 w-full min-w-0">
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
              className={`relative px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold border-2 border-outline transition-colors cursor-pointer ${
                active
                  ? "text-canvas shadow-[3px_3px_0_0_var(--shadow-accent)]"
                  : "bg-surface text-ink shadow-[2px_2px_0_0_var(--shadow-hard)] hover:bg-subtle"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="til-category-pill"
                  transition={{ type: "spring", stiffness: 460, damping: 34 }}
                  className="absolute inset-0 rounded-[4px] bg-ink"
                />
              )}
              <span className="relative z-10">{CATEGORY_LABELS[cat] || cat}</span>
            </button>
          );
        })}
      </div>

      <motion.div layout className="space-y-5">
        <AnimatePresence mode="popLayout">
          {filtered.map((note, idx) => (
            <motion.article
              key={note.slug}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{
                duration: 0.28,
                delay: idx * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="card-interactive rounded-lg p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full min-w-0 group"
            >
              <div className="space-y-2 max-w-2xl min-w-0">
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
                        className="px-2 py-0.5 rounded-sm bg-canvas border border-outline/60 font-mono text-xs font-medium text-ink"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href={`/til/${note.slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink hover:text-accent transition-colors shrink-0 group/link"
              >
                <span>Read note</span>
                <BiRightArrowAlt
                  className="text-lg transition-transform duration-150 group-hover/link:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
