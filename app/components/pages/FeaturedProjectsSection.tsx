"use client";

import { useState } from "react";
import Link from "next/link";
import { BiRightArrowAlt } from "react-icons/bi";
import type { DomainCategory, Project } from "@/content/types";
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
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b-2 border-outline">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent mb-2">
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
          className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md btn-secondary text-sm font-semibold self-start md:self-auto"
        >
          <span>Explore all {projects.length} projects</span>
          <BiRightArrowAlt className="text-lg" aria-hidden="true" />
        </Link>
      </div>

      {/* Category Filter Tabs */}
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
              className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold border-2 transition-colors cursor-pointer ${
                isActive
                  ? "bg-ink text-canvas border-outline shadow-[3px_3px_0_0_var(--shadow-accent)]"
                  : "bg-surface text-ink border-outline shadow-[2px_2px_0_0_var(--shadow-hard)] hover:bg-subtle"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* 3-Column Showcase Grid with Browser Previews */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} showPreview={true} />
        ))}
      </div>
    </section>
  );
}
