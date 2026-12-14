"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { BiRightArrowAlt } from "react-icons/bi";
import type { DomainCategory, Project } from "@/content/types";
import { Reveal } from "@/app/animation/MotionPrimitives";
import ProjectCard from "./ProjectCard";

const FILTER_TABS: { id: DomainCategory | "all"; label: string }[] = [
  { id: "all", label: "Featured (3)" },
  { id: "full-stack", label: "Full-Stack" },
  { id: "lampp-php", label: "LAMPP & PHP" },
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
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-indigo-700 dark:text-indigo-300 mb-2">
              02 / Featured Work
            </p>
            <h2
              id="selected-work-heading"
              className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-ink"
            >
              Flagship production platforms
            </h2>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md btn-secondary text-sm font-semibold self-start md:self-auto group"
          >
            <span>Explore all {projects.length} projects</span>
            <BiRightArrowAlt
              className="text-lg transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </Reveal>

      {/* Animated Category Filter Tabs with Sliding Pill */}
      <Reveal delay={0.05}>
        <div
          role="tablist"
          aria-label="Filter projects by domain"
          className="flex flex-wrap items-center gap-2.5"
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
                className={`relative px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold border-2 border-outline transition-colors cursor-pointer ${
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
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Animated 3-Column Showcase Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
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
                duration: 0.32,
                delay: idx * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex"
            >
              <ProjectCard project={project} showPreview={true} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
