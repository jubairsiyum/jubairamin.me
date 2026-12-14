import { Suspense } from "react";
import type { Metadata } from "next";
import { getProjects } from "@/lib/content";
import PageHeading from "../components/shared/PageHeading";
import ProjectsExplorer from "../components/pages/ProjectsExplorer";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore 20+ production platforms across Full-Stack systems, LAMPP & Laravel ERPs, AI Automation integrations, national e-judiciary portals, and cloud infrastructure.",
};

export default function ProjectsPage() {
  const projects = getProjects();

  return (
    <main className="w-full min-w-0 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 lg:py-20">
      <PageHeading
        eyebrow="Selected & Production Work"
        title="Projects & Case Studies"
        description="Enterprise software, national digital portals, AI-enhanced support desks, multi-warehouse ERPs, and international web platforms shipped across Bangladesh, South Korea, Singapore, Malaysia, and the UK."
      />

      <Suspense
        fallback={
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-72 rounded-2xl border border-line bg-surface animate-pulse"
              />
            ))}
          </div>
        }
      >
        <ProjectsExplorer projects={projects} />
      </Suspense>
    </main>
  );
}
