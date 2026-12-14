import Image from "next/image";
import Link from "next/link";
import { BiLinkExternal, BiLogoGithub, BiRightArrowAlt } from "react-icons/bi";
import { DOMAIN_META } from "@/content/profile";
import { DOMAIN_STYLES } from "@/content/domain-styles";
import type { Project } from "@/content/types";

interface ProjectCardProps {
  project: Project;
  showPreview?: boolean;
}

function getInitials(name: string): string {
  const words = name.replace(/[^a-zA-Z0-9\s]/g, "").trim().split(/\s+/);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0] ?? ""}${words[1][0] ?? ""}`.toUpperCase();
}

export default function ProjectCard({
  project,
  showPreview = false,
}: ProjectCardProps) {
  const domain = DOMAIN_META[project.category];
  const theme = DOMAIN_STYLES[project.category];
  const primaryMetric = project.metrics?.[0];

  const imageFitClass =
    project.coverFit === "contain"
      ? "object-contain p-4 bg-white"
      : project.coverFit === "center"
      ? "object-cover object-center"
      : "object-cover object-top";

  return (
    <article className="card-interactive rounded-lg overflow-hidden w-full min-w-0 flex-1 flex flex-col justify-between group relative">
      {/* Colored domain accent stripe */}
      <div className={`h-1 w-full shrink-0 ${theme.topBar}`} aria-hidden="true" />

      {/* Native 2:1 Real Interface Preview (matches 1850x925 / 1440x720 screenshots) */}
      {showPreview && (
        <Link
          href={`/projects/${project.slug}`}
          className="block border-b-2 border-outline bg-[#18191d] overflow-hidden shrink-0"
          aria-label={`View ${project.name} case study`}
        >
          <div className="relative aspect-[2/1] w-full overflow-hidden">
            {project.coverImage ? (
              <Image
                src={project.coverImage}
                alt={`${project.name}: ${project.tagline} interface preview`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className={`${imageFitClass} transition-transform duration-300 group-hover:scale-[1.03]`}
              />
            ) : (
              <div
                className={`relative h-full w-full p-4 flex flex-col justify-between bg-gradient-to-br ${theme.blueprintGradient} text-white`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(255,255,255,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.16) 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                  }}
                />
                <div className="relative flex items-center justify-between gap-2">
                  <span className="px-2 py-0.5 rounded-sm bg-white/15 border border-white/25 text-white font-mono text-xs font-semibold">
                    {domain.shortLabel}
                  </span>
                  <span className="font-mono text-xs text-white/80 tabular-nums">
                    {project.region || project.year}
                  </span>
                </div>
                <div className="relative">
                  <p className="font-display text-lg font-extrabold tracking-tight text-white leading-tight">
                    {project.name}
                  </p>
                  {primaryMetric && (
                    <p className="font-mono text-xs text-violet-200 font-medium mt-0.5">
                      ↗ {primaryMetric}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </Link>
      )}

      {/* Compact Balanced Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
        <div className="space-y-2.5">
          {/* Compact Meta Row: Logo + Domain Badge + Year */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              {project.logo ? (
                project.logoWide ? (
                  <div
                    className={`h-8 max-w-[116px] sm:max-w-[144px] px-2 rounded-sm border border-outline flex items-center justify-center shrink-0 overflow-hidden ${
                      project.logoDarkBg ? "bg-[#3f444d]" : "bg-white"
                    }`}
                  >
                    <Image
                      src={project.logo}
                      alt={`${project.name} logo`}
                      width={132}
                      height={26}
                      className="h-5 w-auto max-w-[100px] sm:max-w-[128px] object-contain"
                      unoptimized={project.logo.endsWith(".svg")}
                    />
                  </div>
                ) : (
                  <div
                    className={`h-8 w-8 rounded-sm border border-outline p-1 flex items-center justify-center shrink-0 overflow-hidden ${
                      project.logoDarkBg ? "bg-[#3f444d]" : "bg-white"
                    }`}
                  >
                    <Image
                      src={project.logo}
                      alt={`${project.name} logo`}
                      width={24}
                      height={24}
                      className="h-full w-full object-contain"
                      unoptimized={project.logo.endsWith(".svg")}
                    />
                  </div>
                )
              ) : (
                <div
                  aria-hidden="true"
                  className={`h-7 w-7 rounded-sm border border-outline font-display font-extrabold text-xs flex items-center justify-center shrink-0 ${theme.iconBox}`}
                >
                  {getInitials(project.name)}
                </div>
              )}

              <span
                className={`inline-flex items-center px-2 py-0.5 rounded-sm border font-mono text-xs font-bold truncate ${theme.badge}`}
              >
                {domain.shortLabel}
              </span>
            </div>

            <span className="font-mono text-xs font-semibold text-ink-muted tabular-nums shrink-0">
              {project.year}
            </span>
          </div>

          {/* Title + Tight 2-Line Summary + Inline Metric */}
          <div>
            <h3 className="font-display text-lg font-extrabold tracking-tight text-ink group-hover:text-accent transition-colors leading-snug line-clamp-1">
              <Link href={`/projects/${project.slug}`} className="focus:outline-none">
                {project.name}
              </Link>
            </h3>
            <p className="mt-1 text-sm text-ink-secondary leading-[1.5] line-clamp-2">
              {project.summary}
            </p>
            {primaryMetric && (
              <p className="mt-1.5 font-mono text-xs font-bold text-accent truncate">
                ↗ {primaryMetric}
              </p>
            )}
          </div>
        </div>

        {/* Compact Footer: Single-Row Tech Stack + Actions */}
        <div className="pt-3 border-t border-line space-y-2.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {project.stack.slice(0, 3).map((tech) => {
              const isLaravel = tech.toLowerCase().includes("laravel");
              return (
                <span
                  key={tech}
                  className={`px-2 py-0.5 rounded-sm font-mono text-xs ${
                    isLaravel
                      ? "border-[1.5px] border-accent bg-accent-soft text-accent font-bold"
                      : "bg-canvas border border-line-strong/40 text-ink-secondary font-medium"
                  }`}
                >
                  {tech}
                </span>
              );
            })}
            {project.stack.length > 3 && (
              <span className="font-mono text-xs text-ink-muted tabular-nums">
                +{project.stack.length - 3}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between gap-2">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1 min-h-[40px] sm:min-h-[32px] text-xs font-bold uppercase tracking-wider text-ink hover:text-accent transition-colors group/link"
            >
              <span>Case study</span>
              <BiRightArrowAlt
                className="text-lg transition-transform duration-150 group-hover/link:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <div className="flex items-center gap-1.5 shrink-0">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} GitHub source code`}
                  title="View Source Code"
                  className="h-10 w-10 sm:h-8 sm:w-8 rounded-md border-2 border-outline bg-canvas text-ink hover:bg-ink hover:text-canvas shadow-[2px_2px_0_0_var(--shadow-hard)] pressable flex items-center justify-center"
                >
                  <BiLogoGithub className="text-base" aria-hidden="true" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.name} live site`}
                  title="Visit Live Site"
                  className="h-10 w-10 sm:h-8 sm:w-8 rounded-md border-2 border-outline bg-canvas text-ink hover:bg-accent hover:text-white shadow-[2px_2px_0_0_var(--shadow-hard)] pressable flex items-center justify-center"
                >
                  <BiLinkExternal className="text-sm" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
