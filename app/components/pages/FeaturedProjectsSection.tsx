"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { BiRightArrowAlt } from "react-icons/bi";
import type { DomainCategory, Project } from "@/content/types";
import { Reveal } from "@/app/animation/MotionPrimitives";
import ProjectCard from "./ProjectCard";

const FILTER_TABS: { id: DomainCategory | "all"; label: string }[] = [
  { id: "all", label: "Featured" },
  { id: "lampp-php", label: "Laravel & PHP" },
  { id: "full-stack", label: "Full-Stack" },
  { id: "ai-automation", label: "AI & Automation" },
  { id: "cloud-devops", label: "Cloud & DevOps" },
];

interface FeaturedProjectsSectionProps {
  projects: Project[];
}

export default function FeaturedProjectsSection({
  projects,
}: FeaturedProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<DomainCategory | "all">("all");

  const counts = useMemo(() => {
    const map: Record<string, number> = {
      all: projects.filter((p) => p.featured).length,
    };
    for (const tab of FILTER_TABS) {
      if (tab.id === "all") continue;
      map[tab.id] = projects.filter(
        (p) =>
          p.category === tab.id ||
          p.secondaryCategories?.includes(tab.id as DomainCategory)
      ).length;
    }
    return map;
  }, [projects]);

  const filtered =
    activeCategory === "all"
      ? projects.filter((p) => p.featured)
      : projects
          .filter(
            (p) =>
              p.category === activeCategory ||
              p.secondaryCategories?.includes(activeCategory)
          )
          .slice(0, 6);

  return (
    <section aria-labelledby="selected-work-heading" className="space-y-8">
      <Reveal>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b-2 border-outline">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-accent mb-2">
              01 / Featured Work
            </p>
            <h2
              id="selected-work-heading"
              className="font-display text-2xl sm:text-[32px] font-extrabold tracking-tight text-ink leading-[1.15]"
            >
              Flagship production platforms
            </h2>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 h-11 px-4 rounded-md btn-secondary text-sm font-bold self-start md:self-auto group"
          >
            <span>Explore all {projects.length} projects</span>
            <BiRightArrowAlt
              className="text-lg transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </Reveal>

      {/* Wrapped Responsive Filter Tabs with Live Counts */}
      <Reveal delay={0.05}>
        <div
          role="tablist"
          aria-label="Filter projects by domain"
          className="flex flex-wrap items-center gap-2 sm:gap-2.5 w-full min-w-0"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab.id)}
                className={`relative shrink-0 inline-flex items-center gap-1.5 sm:gap-2 min-h-[40px] sm:min-h-[38px] px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-md text-xs sm:text-sm font-bold border-2 border-outline pressable cursor-pointer ${
                  isActive
                    ? "text-canvas shadow-[3px_3px_0_0_var(--shadow-accent)]"
                    : "bg-surface text-ink shadow-[2px_2px_0_0_var(--shadow-hard)] hover:bg-subtle"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="featured-filter-pill"
                    transition={{ type: "spring", stiffness: 460, damping: 34 }}
                    className="absolute inset-0 rounded-[4px] bg-ink"
                  />
                )}
                <span className="relative z-10 whitespace-nowrap">{tab.label}</span>
                <span
                  className={`relative z-10 font-mono text-xs tabular-nums px-1.5 py-0.5 rounded-sm ${
                    isActive
                      ? "bg-canvas/20 text-canvas"
                      : "bg-subtle text-ink-muted"
                  }`}
                >
                  {counts[tab.id] ?? 0}
                </span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Animated 3-Column Showcase Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 w-full min-w-0"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => (
            <motion.div
              key={`${activeCategory}-${project.slug}`}
              layout
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{
                duration: 0.3,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex min-w-0 w-full"
            >
              <ProjectCard project={project} showPreview={true} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
