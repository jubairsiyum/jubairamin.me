import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  BiLeftArrowAlt,
  BiRightArrowAlt,
  BiLinkExternal,
  BiLogoGithub,
  BiCheckCircle,
  BiLayer,
} from "react-icons/bi";
import {
  getAdjacentProjects,
  getProjectBySlug,
  getProjects,
} from "@/lib/content";
import { DOMAIN_META } from "@/content/profile";
import { DOMAIN_STYLES } from "@/content/domain-styles";
import { Reveal, StaggerGroup, StaggerItem } from "@/app/animation/MotionPrimitives";
import MarkdownRenderer from "@/app/components/shared/MarkdownRenderer";

type Props = {
  params: Promise<{ project: string }>;
};

export function generateStaticParams() {
  return getProjects().map((project) => ({
    project: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project: slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.name,
    description: project.summary,
    openGraph: {
      title: `${project.name} | Jubair Amin Siyum`,
      description: project.summary,
      url: `https://jubairamin.pro/projects/${project.slug}`,
      images: project.coverImage ? [{ url: project.coverImage }] : undefined,
    },
  };
}

function getDisplayHost(url?: string): string {
  if (!url) return "github.com/jubairsiyum";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default async function ProjectDetailPage({ params }: Props) {
  const { project: slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const domain = DOMAIN_META[project.category];
  const theme = DOMAIN_STYLES[project.category];
  const { prev, next } = getAdjacentProjects(project.slug);
  const host = getDisplayHost(project.liveUrl || project.repoUrl);

  const imageFitClass =
    project.coverFit === "contain"
      ? "object-contain p-8 bg-white"
      : project.coverFit === "center"
      ? "object-cover object-center"
      : "object-cover object-top";

  return (
    <main className="w-full min-w-0 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10 sm:space-y-12">
      {/* Breadcrumb */}
      <Reveal immediate direction="up" distance={10} duration={0.28}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-secondary hover:text-accent transition-colors group"
          >
            <BiLeftArrowAlt
              className="text-lg transition-transform duration-150 group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>Back to all projects</span>
          </Link>

          <span
            className={`inline-flex items-center px-2.5 py-1 rounded-sm border-2 border-outline font-mono text-xs font-bold uppercase tracking-wider ${theme.badge}`}
          >
            {domain.label}
          </span>
        </div>
      </Reveal>

      {/* Header */}
      <header className="space-y-6 pb-8 border-b-2 border-outline">
        <Reveal immediate direction="up" distance={14} delay={0.05} duration={0.36}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex flex-col items-start sm:flex-row sm:items-center gap-4 min-w-0">
              {project.logo && (
                project.logoWide ? (
                  <div
                    className={`h-14 max-w-[196px] px-3.5 rounded-md border-2 border-outline flex items-center justify-center shrink-0 shadow-[3px_3px_0_0_var(--shadow-hard)] ${
                      project.logoDarkBg ? "bg-[#3f444d]" : "bg-white"
                    }`}
                  >
                    <Image
                      src={project.logo}
                      alt={`${project.name} logo`}
                      width={168}
                      height={40}
                      className="h-8 w-auto max-w-[168px] object-contain"
                      unoptimized={project.logo.endsWith(".svg")}
                    />
                  </div>
                ) : (
                  <div
                    className={`h-14 w-14 rounded-md border-2 border-outline p-1.5 flex items-center justify-center shrink-0 shadow-[3px_3px_0_0_var(--shadow-hard)] ${
                      project.logoDarkBg ? "bg-[#3f444d]" : "bg-white"
                    }`}
                  >
                    <Image
                      src={project.logo}
                      alt={`${project.name} logo`}
                      width={44}
                      height={44}
                      className="h-full w-full object-contain"
                      unoptimized={project.logo.endsWith(".svg")}
                    />
                  </div>
                )
              )}
              <div className="min-w-0">
                <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-ink leading-tight break-words">
                  {project.name}
                </h1>
                <p className="text-sm sm:text-lg text-ink-secondary mt-1">
                  {project.tagline}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-11 px-4 rounded-md btn-primary text-sm font-bold"
                >
                  <span>Visit Live Site</span>
                  <BiLinkExternal className="text-base" aria-hidden="true" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-11 px-4 rounded-md btn-secondary text-sm font-bold"
                >
                  <BiLogoGithub className="text-lg" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              )}
            </div>
          </div>
        </Reveal>

        {/* Metadata Strip */}
        <StaggerGroup
          immediate
          delayChildren={0.12}
          staggerDelay={0.05}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2"
        >
          <StaggerItem>
            <div className="card-surface rounded-md p-3.5 h-full">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Role
              </p>
              <p className="text-sm font-bold text-ink mt-1">{project.role}</p>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="card-surface rounded-md p-3.5 h-full">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Client / Org
              </p>
              <p className="text-sm font-bold text-ink mt-1">{project.client}</p>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="card-surface rounded-md p-3.5 h-full">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Region
              </p>
              <p className="text-sm font-bold text-ink mt-1">
                {project.region || "International"}
              </p>
            </div>
          </StaggerItem>
          <StaggerItem>
            <div className="card-surface rounded-md p-3.5 h-full">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                Year
              </p>
              <p className="text-sm font-mono font-bold text-ink mt-1 tabular-nums">
                {project.year}
              </p>
            </div>
          </StaggerItem>
        </StaggerGroup>
      </header>

      {/* Browser-Framed Cover Image */}
      {project.coverImage && (
        <Reveal immediate direction="up" distance={18} delay={0.16} duration={0.44}>
          <div className="card-surface rounded-lg overflow-hidden">
            <div className="flex items-center justify-between gap-2 px-4 py-2.5 border-b-2 border-outline bg-subtle">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full border border-outline bg-rose-500" />
                <span className="h-2.5 w-2.5 rounded-full border border-outline bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full border border-outline bg-emerald-500" />
              </div>
              <span className="font-mono text-xs text-ink-secondary truncate max-w-[65%]">{host}</span>
            </div>
            <div className="relative aspect-[16/9] w-full bg-[#18191d]">
              <Image
                src={project.coverImage}
                alt={`${project.name} live interface screenshot`}
                fill
                className={imageFitClass}
                sizes="(max-width: 1024px) 100vw, 1024px"
                priority
              />
            </div>
          </div>
        </Reveal>
      )}

      {/* Key Metrics */}
      {project.metrics && project.metrics.length > 0 && (
        <StaggerGroup className="grid grid-cols-1 sm:grid-cols-3 gap-4" staggerDelay={0.06}>
          {project.metrics.map((metric) => (
            <StaggerItem key={metric}>
              <div
                className={`rounded-md border-2 border-outline px-4 py-3.5 text-sm font-bold shadow-[3px_3px_0_0_var(--shadow-hard)] ${theme.metricBox}`}
              >
                {metric}
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      )}

      {/* Body Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        <div className="lg:col-span-8 min-w-0 space-y-10">
          <Reveal>
            <section className="space-y-3">
              <h2 className="font-display text-2xl font-extrabold text-ink">Overview</h2>
              <p className="text-base text-ink-secondary leading-[1.8]">
                {project.summary}
              </p>
            </section>
          </Reveal>

          <section className="space-y-4">
            <Reveal>
              <h2 className="font-display text-2xl font-extrabold text-ink">
                Key Contributions &amp; Features
              </h2>
            </Reveal>
            <StaggerGroup className="space-y-3" staggerDelay={0.06}>
              {project.highlights.map((item) => (
                <StaggerItem key={item}>
                  <div className="flex items-start gap-3 card-surface rounded-md p-4 text-sm sm:text-[15px] text-ink-secondary leading-relaxed">
                    <BiCheckCircle
                      className="text-lg text-accent shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </section>

          {project.architecture && (
            <Reveal>
              <section className="space-y-3">
                <div className="flex items-center gap-2">
                  <BiLayer className="text-xl text-accent" aria-hidden="true" />
                  <h2 className="font-display text-2xl font-extrabold text-ink">
                    Technical Architecture
                  </h2>
                </div>
                <div className="card-surface rounded-md p-5 text-sm sm:text-[15px] text-ink-secondary leading-relaxed">
                  {project.architecture}
                </div>
              </section>
            </Reveal>
          )}

          {project.impact && project.impact.length > 0 && (
            <Reveal>
              <section className="space-y-3">
                <h2 className="font-display text-2xl font-extrabold text-ink">
                  Business &amp; Engineering Impact
                </h2>
                <ul className="space-y-2.5 text-sm sm:text-[15px] text-ink-secondary">
                  {project.impact.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 leading-relaxed">
                      <span className="mt-2 h-1.5 w-1.5 bg-accent shrink-0" aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          )}

          {project.bodyMarkdown && (
            <section className="pt-4 border-t-2 border-outline">
              <MarkdownRenderer content={project.bodyMarkdown} />
            </section>
          )}
        </div>

        {/* Sticky Sidebar */}
        <aside className="lg:col-span-4 min-w-0 space-y-5">
          <Reveal direction="left" distance={16}>
            <div className="card-surface rounded-lg p-5 space-y-4 lg:sticky lg:top-24">
              <h3 className="font-mono text-xs font-bold uppercase tracking-widest text-ink-muted">
                Technology Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 rounded-sm border-[1.5px] border-outline bg-canvas font-mono text-xs font-semibold text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {project.liveUrl && (
                <div className="pt-4 border-t border-line">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
                    Live URL
                  </p>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-mono font-semibold text-accent hover:underline break-all"
                  >
                    {project.liveUrl}
                  </a>
                </div>
              )}

              <div className="pt-4 border-t border-line">
                <p className="text-xs text-ink-secondary leading-relaxed mb-3">
                  Interested in building something similar?
                </p>
                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center h-10 px-4 rounded-md btn-primary text-xs font-bold"
                >
                  Discuss a similar project
                </Link>
              </div>
            </div>
          </Reveal>
        </aside>
      </div>

      {/* Previous / Next Navigation */}
      <Reveal>
        <nav
          aria-label="Project navigation"
          className="pt-10 border-t-2 border-outline grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {prev ? (
            <Link
              href={`/projects/${prev.slug}`}
              className="card-interactive rounded-md p-4 flex items-center gap-3 group"
            >
              <BiLeftArrowAlt
                className="text-xl text-ink group-hover:text-accent transition-transform duration-150 group-hover:-translate-x-0.5 shrink-0"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  Previous
                </p>
                <p className="font-display text-sm font-bold text-ink truncate group-hover:text-accent transition-colors">
                  {prev.name}
                </p>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {next ? (
            <Link
              href={`/projects/${next.slug}`}
              className="card-interactive rounded-md p-4 flex items-center justify-end gap-3 text-right group"
            >
              <div className="min-w-0">
                <p className="font-mono text-xs uppercase tracking-wider text-ink-muted">
                  Next
                </p>
                <p className="font-display text-sm font-bold text-ink truncate group-hover:text-accent transition-colors">
                  {next.name}
                </p>
              </div>
              <BiRightArrowAlt
                className="text-xl text-ink group-hover:text-accent transition-transform duration-150 group-hover:translate-x-0.5 shrink-0"
                aria-hidden="true"
              />
            </Link>
          ) : (
            <div />
          )}
        </nav>
      </Reveal>
    </main>
  );
}
