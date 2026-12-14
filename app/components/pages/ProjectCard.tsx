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

  const imageFitClass =
    project.coverFit === "contain"
      ? "object-contain p-5 bg-white"
      : project.coverFit === "center"
      ? "object-cover object-center"
      : "object-cover object-top";

  return (
    <article className="card-interactive rounded-lg overflow-hidden flex-1 flex flex-col justify-between group relative">
      {/* Subtle colored domain accent top bar */}
      <div className={`h-1 w-full ${theme.topBar}`} aria-hidden="true" />

      {/* Browser-Framed Visual Preview */}
      {showPreview && (
        <Link
          href={`/projects/${project.slug}`}
          className="block border-b-2 border-outline bg-subtle overflow-hidden"
          aria-label={`Preview ${project.name}`}
        >
          <div className="flex items-center justify-between gap-2 px-3 py-2 border-b-2 border-outline bg-surface">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full border border-outline bg-rose-500" />
              <span className="h-2.5 w-2.5 rounded-full border border-outline bg-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full border border-outline bg-emerald-500" />
            </div>
            <span className="font-mono text-[11px] text-ink-muted truncate">
              {host}
            </span>
          </div>

          <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0e1018]">
            {project.coverImage ? (
              <Image
                src={project.coverImage}
                alt={`${project.name} real interface screenshot`}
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
                  <span className="px-2 py-0.5 rounded-sm bg-white/15 border border-white/25 text-white font-mono text-[10px] font-semibold uppercase tracking-widest">
                    {domain.shortLabel}
                  </span>
                  <span className="font-mono text-[11px] text-white/75 tabular-nums">
                    {project.region || project.year}
                  </span>
                </div>

                <div className="relative space-y-1.5">
                  <p className="font-display text-xl font-extrabold tracking-tight text-white leading-tight">
                    {project.name}
                  </p>
                  {project.metrics?.[0] && (
                    <p className="font-mono text-xs text-violet-200 font-medium">
                      ↗ {project.metrics[0]}
                    </p>
                  )}
                </div>

                <div className="relative flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 3).map((item) => (
                    <span
                      key={item}
                      className="px-2 py-0.5 rounded-sm border border-white/20 bg-white/10 font-mono text-[10px] text-white/90"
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

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
        <div className="space-y-4">
          {/* Header Row: Properly Fitted Official Logo + Domain Badge + Actions */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              {project.logo ? (
                project.logoWide ? (
                  <div className="h-10 max-w-[132px] px-2.5 rounded-md border-2 border-outline bg-white flex items-center justify-center shrink-0 overflow-hidden">
                    <Image
                      src={project.logo}
                      alt={`${project.name} logo`}
                      width={116}
                      height={32}
                      className="h-6 w-auto max-w-[112px] object-contain"
                      unoptimized={project.logo.endsWith(".svg")}
                    />
                  </div>
                ) : (
                  <div className="h-10 w-10 rounded-md border-2 border-outline bg-white p-1 flex items-center justify-center shrink-0 overflow-hidden">
                    <Image
                      src={project.logo}
                      alt={`${project.name} logo`}
                      width={34}
                      height={34}
                      className="h-full w-full object-contain"
                      unoptimized={project.logo.endsWith(".svg")}
                    />
                  </div>
                )
              ) : (
                <div
                  aria-hidden="true"
                  className={`h-10 w-10 rounded-md border-2 border-outline font-display font-extrabold text-xs flex items-center justify-center shrink-0 ${theme.iconBox}`}
                >
                  {getInitials(project.name)}
                </div>
              )}

              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-sm border font-mono text-[11px] font-bold ${theme.badge}`}
                  >
                    {domain.shortLabel}
                  </span>
                  <span className="font-mono text-xs text-ink-muted tabular-nums">
                    {project.year}
                  </span>
                </div>
                <p className="text-xs text-ink-muted truncate mt-1">
                  {project.client}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} GitHub repository`}
                  title="View Source Code"
                  className="h-8 w-8 rounded-md border-2 border-outline bg-canvas text-ink hover:bg-ink hover:text-canvas flex items-center justify-center transition-colors"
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
                  className="h-8 w-8 rounded-md border-2 border-outline bg-canvas text-ink hover:bg-accent hover:text-white flex items-center justify-center transition-colors"
                >
                  <BiLinkExternal className="text-base" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Title & Summary */}
          <div>
            <h3 className="font-display text-lg font-extrabold tracking-tight text-ink group-hover:text-accent transition-colors leading-snug">
              <Link href={`/projects/${project.slug}`} className="focus:outline-none">
                {project.name}
              </Link>
            </h3>
            <p className="mt-1.5 text-sm text-ink-secondary leading-relaxed line-clamp-3">
              {project.summary}
            </p>
          </div>

          {/* Highlight Metrics */}
          {project.metrics && project.metrics.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {project.metrics.slice(0, 2).map((metric) => (
                <span
                  key={metric}
                  className={`inline-flex items-center px-2.5 py-1 rounded-sm border text-[11px] font-semibold ${theme.metricBox}`}
                >
                  {metric}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Footer: Tech Stack & Case Study Link */}
        <div className="pt-4 border-t-2 border-line space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="px-2 py-0.5 rounded-sm bg-canvas border border-line-strong/40 font-mono text-[11px] text-ink-secondary"
              >
                {tech}
              </span>
            ))}
            {project.stack.length > 4 && (
              <span className="px-2 py-0.5 font-mono text-[11px] text-ink-muted tabular-nums">
                +{project.stack.length - 4}
              </span>
            )}
          </div>

          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink hover:text-accent transition-colors group/link"
          >
            <span>Read case study</span>
            <BiRightArrowAlt
              className="text-base transition-transform group-hover/link:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
