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

function getDisplayHost(url?: string): string {
  if (!url) return "github.com/jubairsiyum";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function ProjectCard({
  project,
  showPreview = false,
}: ProjectCardProps) {
  const domain = DOMAIN_META[project.category];
  const theme = DOMAIN_STYLES[project.category];
  const host = getDisplayHost(project.liveUrl || project.repoUrl);
  const primaryOutcome =
    project.metrics?.[0] || `${project.role} • ${project.region || project.year}`;

  const imageFitClass =
    project.coverFit === "contain"
      ? "object-contain p-5 bg-white"
      : project.coverFit === "center"
      ? "object-cover object-center"
      : "object-cover object-top";

  return (
    <article className="card-interactive rounded-lg overflow-hidden flex-1 flex flex-col justify-between group relative">
      {/* Colored domain accent stripe */}
      <div className={`h-1.5 w-full ${theme.topBar}`} aria-hidden="true" />

      {/* 1. Browser-Framed Visual Preview */}
      {showPreview && (
        <Link
          href={`/projects/${project.slug}`}
          className="block border-b-2 border-outline bg-subtle overflow-hidden"
          aria-label={`View ${project.name} case study`}
        >
          <div className="flex items-center justify-between gap-2 px-3 py-2 border-b-2 border-outline bg-surface">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full border border-outline bg-rose-500" />
              <span className="h-2.5 w-2.5 rounded-full border border-outline bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full border border-outline bg-emerald-500" />
            </div>
            <span className="font-mono text-xs text-ink-muted truncate">
              {host}
            </span>
          </div>

          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0e1018]">
            {project.coverImage ? (
              <Image
                src={project.coverImage}
                alt={`${project.name} — ${project.tagline} interface preview`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className={`${imageFitClass} transition-transform duration-300 group-hover:scale-[1.03]`}
              />
            ) : (
              <div
                className={`relative h-full w-full p-5 flex flex-col justify-between bg-gradient-to-br ${theme.blueprintGradient} text-white`}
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
                  <span className="px-2 py-0.5 rounded-sm bg-white/15 border border-white/25 text-white font-mono text-xs font-semibold uppercase tracking-wider">
                    {domain.shortLabel}
                  </span>
                  <span className="font-mono text-xs text-white/80 tabular-nums">
                    {project.region || project.year}
                  </span>
                </div>

                <div className="relative space-y-1">
                  <p className="font-display text-xl font-extrabold tracking-tight text-white leading-tight">
                    {project.name}
                  </p>
                  <p className="font-mono text-xs text-violet-200 font-medium">
                    ↗ {primaryOutcome}
                  </p>
                </div>

                <div className="relative flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 3).map((item) => (
                    <span
                      key={item}
                      className="px-2 py-0.5 rounded-sm border border-white/20 bg-white/10 font-mono text-xs text-white/90"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Link>
      )}

      {/* Card Body — Uniform 6-Element Rhythm */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-3.5">
          {/* 2. Logo + Domain Pill + Year */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              {project.logo ? (
                project.logoWide ? (
                  <div className="h-9 max-w-[120px] px-2 rounded-md border-2 border-outline bg-white flex items-center justify-center shrink-0 overflow-hidden">
                    <Image
                      src={project.logo}
                      alt={`${project.name} logo`}
                      width={108}
                      height={28}
                      className="h-5 w-auto max-w-[104px] object-contain"
                      unoptimized={project.logo.endsWith(".svg")}
                    />
                  </div>
                ) : (
                  <div className="h-9 w-9 rounded-md border-2 border-outline bg-white p-1 flex items-center justify-center shrink-0 overflow-hidden">
                    <Image
                      src={project.logo}
                      alt={`${project.name} logo`}
                      width={28}
                      height={28}
                      className="h-full w-full object-contain"
                      unoptimized={project.logo.endsWith(".svg")}
                    />
                  </div>
                )
              ) : (
                <div
                  aria-hidden="true"
                  className={`h-9 w-9 rounded-md border-2 border-outline font-display font-extrabold text-xs flex items-center justify-center shrink-0 ${theme.iconBox}`}
                >
                  {getInitials(project.name)}
                </div>
              )}

              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-sm border font-mono text-xs font-bold truncate ${theme.badge}`}
              >
                {domain.shortLabel}
              </span>
            </div>

            <span className="font-mono text-xs font-semibold text-ink-muted tabular-nums shrink-0">
              {project.year}
            </span>
          </div>

          {/* 3. Title + Uniform 2-Line Summary */}
          <div>
            <h3 className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-ink group-hover:text-accent transition-colors leading-snug">
              <Link href={`/projects/${project.slug}`} className="focus:outline-none">
                {project.name}
              </Link>
            </h3>
            <p className="mt-1.5 text-[15px] text-ink-secondary leading-[1.55] line-clamp-2">
              {project.summary}
            </p>
          </div>

          {/* 4. Prominent Single Impact / Outcome Strip (consistent height on all cards) */}
          <div
            className={`px-3 py-1.5 rounded-sm border font-mono text-xs font-semibold truncate ${theme.metricBox}`}
          >
            ↗ {primaryOutcome}
          </div>
        </div>

        {/* 5. Tech Stack (Laravel Visually Emphasized) + 6. Action Footer */}
        <div className="pt-4 border-t-2 border-line space-y-3.5">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 4).map((tech) => {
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
            {project.stack.length > 4 && (
              <span className="px-1.5 py-0.5 font-mono text-xs text-ink-muted tabular-nums">
                +{project.stack.length - 4}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between gap-2">
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 min-h-[44px] sm:min-h-[36px] text-xs font-bold uppercase tracking-wider text-ink hover:text-accent transition-colors group/link"
            >
              <span>Read case study</span>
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
                  className="h-11 w-11 sm:h-9 sm:w-9 rounded-md border-2 border-outline bg-canvas text-ink hover:bg-ink hover:text-canvas shadow-[2px_2px_0_0_var(--shadow-hard)] pressable flex items-center justify-center"
                >
                  <BiLogoGithub className="text-lg" aria-hidden="true" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${project.name} live site`}
                  title="Visit Live Site"
                  className="h-11 w-11 sm:h-9 sm:w-9 rounded-md border-2 border-outline bg-canvas text-ink hover:bg-accent hover:text-white shadow-[2px_2px_0_0_var(--shadow-hard)] pressable flex items-center justify-center"
                >
                  <BiLinkExternal className="text-base" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
