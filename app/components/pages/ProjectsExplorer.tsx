"use client";

import { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BiSearch, BiX } from "react-icons/bi";
import type { DomainCategory, Project } from "@/content/types";
import ProjectCard from "./ProjectCard";
import EmptyState from "../shared/EmptyState";

const CATEGORIES: { id: DomainCategory | "all"; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "lampp-php", label: "Laravel & PHP" },
  { id: "full-stack", label: "Full-Stack" },
  { id: "ai-automation", label: "AI & Automation" },
  { id: "cloud-devops", label: "Cloud & DevOps" },
];

interface ProjectsExplorerProps {
  projects: Project[];
}

export default function ProjectsExplorer({ projects }: ProjectsExplorerProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const rawCategory = searchParams.get("category") || "all";
  const validCategory: DomainCategory | "all" = CATEGORIES.some(
    (c) => c.id === rawCategory
  )
    ? (rawCategory as DomainCategory | "all")
    : "all";
  const query = searchParams.get("q") || "";

  function updateParams(nextCategory: string, nextQuery: string) {
    const params = new URLSearchParams();
    if (nextCategory && nextCategory !== "all") {
      params.set("category", nextCategory);
    }
    if (nextQuery.trim()) {
      params.set("q", nextQuery);
    }
    const qs = params.toString();
    router.replace(qs ? `/projects?${qs}` : "/projects", { scroll: false });
  }

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: projects.length };
    for (const cat of CATEGORIES) {
      if (cat.id === "all") continue;
      counts[cat.id] = projects.filter(
        (p) =>
          p.category === cat.id ||
          p.secondaryCategories?.includes(cat.id as DomainCategory)
      ).length;
    }
    return counts;
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        validCategory === "all" ||
        project.category === validCategory ||
        project.secondaryCategories?.includes(validCategory);

      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const haystack = [
        project.name,
        project.tagline,
        project.summary,
        project.client,
        project.region || "",
        ...project.stack,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [projects, validCategory, query]);

  return (
    <div className="space-y-6 sm:space-y-8 w-full min-w-0">
      {/* Filter Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b-2 border-outline w-full min-w-0">
        <div
          role="tablist"
          aria-label="Filter projects by engineering domain"
          className="flex flex-wrap items-center gap-2 sm:gap-2.5 w-full lg:w-auto min-w-0"
        >
          {CATEGORIES.map((cat) => {
            const active = validCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => updateParams(cat.id, query)}
                className={`relative shrink-0 inline-flex items-center gap-1.5 sm:gap-2 min-h-[40px] sm:min-h-[38px] px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-md text-xs sm:text-sm font-bold border-2 border-outline pressable cursor-pointer ${
                  active
                    ? "text-canvas shadow-[3px_3px_0_0_var(--shadow-accent)]"
                    : "bg-surface text-ink shadow-[2px_2px_0_0_var(--shadow-hard)] hover:bg-subtle"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="projects-category-pill"
                    transition={{ type: "spring", stiffness: 460, damping: 34 }}
                    className="absolute inset-0 rounded-[4px] bg-ink"
                  />
                )}
                <span className="relative z-10 whitespace-nowrap">{cat.label}</span>
                <span
                  className={`relative z-10 font-mono text-xs tabular-nums px-1.5 py-0.5 rounded-sm ${
                    active
                      ? "bg-canvas/20 text-canvas"
                      : "bg-subtle text-ink-muted"
                  }`}
                >
                  {categoryCounts[cat.id] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:w-72 shrink-0">
          <BiSearch
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted text-base pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => updateParams(validCategory, e.target.value)}
            placeholder="Search Laravel, AI, client…"
            aria-label="Search projects"
            className="w-full h-11 pl-10 pr-10 rounded-md border-2 border-outline bg-surface text-sm text-ink placeholder:text-ink-muted shadow-[2px_2px_0_0_var(--shadow-hard)] focus:border-accent focus:outline-none transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => updateParams(validCategory, "")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-sm text-ink-muted hover:text-ink flex items-center justify-center cursor-pointer"
            >
              <BiX className="text-lg" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Results meta */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-ink-muted">
        <p className="tabular-nums font-semibold">
          Showing {filteredProjects.length} of {projects.length} projects
        </p>
        {(validCategory !== "all" || query) && (
          <button
            type="button"
            onClick={() => updateParams("all", "")}
            className="text-accent font-bold hover:underline cursor-pointer"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Animated Project Grid */}
      {filteredProjects.length > 0 ? (
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 w-full min-w-0"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.28,
                  delay: Math.min(idx * 0.03, 0.24),
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex min-w-0 w-full"
              >
                <ProjectCard project={project} showPreview={true} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
        >
          <EmptyState
            title="No matching projects"
            message={`No projects matched "${query}" in this category. Try another keyword or reset the filter.`}
          />
        </motion.div>
      )}
    </div>
  );
}
