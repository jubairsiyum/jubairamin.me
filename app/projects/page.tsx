import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { projectsQuery } from "@/lib/sanity.query";
import type { ProjectType } from "@/types";
import EmptyState from "../components/shared/EmptyState";
import { Slide } from "../animation/Slide";
import { sanityFetch } from "@/lib/sanity.client";
import PageHeading from "../components/shared/PageHeading";

export const metadata: Metadata = {
  title: "Projects | Jubair Amin",
  metadataBase: new URL("https://jubairamin.me/projects"),
  description: "Explore projects built by Jubair Amin",
  openGraph: {
    title: "Projects | Jubair Amin",
    url: "https://jubairamin.me/projects",
    description: "Explore projects built by Jubair Amin",
    images:
      "https://res.cloudinary.com/jubairamin/image/upload/v1763563263/projects_h5a9hf.png",
  },
};

const CARD_TINTS = [
  "bg-surface-cream",
  "bg-surface-sky",
  "bg-surface-mint",
  "bg-surface-lavender",
];

export default async function Project() {
  const projects: ProjectType[] = await sanityFetch({
    query: projectsQuery,
    tags: ["project"],
  });

  return (
    <main className="flex-1 bg-surface py-16 sm:py-24 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-brutal-grid pointer-events-none opacity-50"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <PageHeading
          eyebrow="Selected Work"
          title="Projects"
          description="Production systems, backend tools, and open-source projects I’ve built over the years. Dive into any build to inspect the architecture and repository."
        />

        <Slide delay={0.08}>
          {projects.length > 0 ? (
            <section className="grid xl:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-8">
              {projects.map((project, idx) => (
                <Link
                  href={`/projects/${project.slug}`}
                  key={project._id}
                  className="group card-brutal-interactive flex flex-col h-full"
                >
                  <div
                    className={`${CARD_TINTS[idx % CARD_TINTS.length]} border-b-4 border-ink p-6 flex items-center justify-between gap-4`}
                  >
                    {project.logo ? (
                      <div className="w-16 h-16 bg-surface border-4 border-ink shadow-brutal-xs p-2 flex items-center justify-center shrink-0">
                        <Image
                          src={project.logo}
                          width={48}
                          height={48}
                          alt={`${project.name} logo`}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    ) : (
                      <div className="w-16 h-16 bg-surface border-4 border-ink shadow-brutal-xs flex items-center justify-center font-display font-black text-2xl text-brand shrink-0">
                        {project.name.slice(0, 1).toUpperCase()}
                      </div>
                    )}
                    <span className="font-mono font-bold text-xs uppercase tracking-widest px-2.5 py-1 bg-surface border-2 border-ink text-ink tabular-nums">
                      #{String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="flex-1 flex flex-col p-6">
                    <h2 className="font-display font-black uppercase tracking-tight text-2xl text-ink group-hover:text-brand transition-colors duration-150 mb-3">
                      {project.name}
                    </h2>
                    <p className="text-sm sm:text-base text-muted font-medium leading-relaxed mb-6 flex-1">
                      {project.tagline}
                    </p>
                    <div className="pt-4 border-t-4 border-ink flex items-center justify-between">
                      <span className="font-display font-black text-xs uppercase tracking-widest text-ink">
                        Inspect Build
                      </span>
                      <span className="w-9 h-9 border-2 border-ink bg-surface text-ink flex items-center justify-center group-hover:bg-brand group-hover:border-brand group-hover:text-white transition-colors duration-150">
                        <svg
                          className="w-5 h-5 group-hover:translate-x-0.5 transition-transform duration-150"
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
              ))}
            </section>
          ) : (
            <EmptyState value="Projects" />
          )}
        </Slide>
      </div>
    </main>
  );
}
