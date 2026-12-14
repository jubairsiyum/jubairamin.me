import Image from "next/image";
import Link from "next/link";
import {
  BiRightArrowAlt,
  BiEnvelope,
  BiCodeAlt,
  BiServer,
  BiCloud,
  BiBot,
} from "react-icons/bi";
import { getProfile, getProjects } from "@/lib/content";
import { DOMAIN_STYLES } from "@/content/domain-styles";
import {
  CountUpMetric,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from "@/app/animation/MotionPrimitives";
import FeaturedProjectsSection from "./components/pages/FeaturedProjectsSection";
import Job from "./components/pages/Job";
import GithubCalendarComponent from "./components/pages/GithubCalendarComponent";
import Social from "./components/shared/Social";
import HeroResumeTrigger from "./components/shared/HeroResumeTrigger";
import type { DomainCategory } from "@/content/types";

const CAPABILITY_ICONS: Record<
  DomainCategory,
  React.ComponentType<{ className?: string }>
> = {
  "full-stack": BiCodeAlt,
  "lampp-php": BiServer,
  "ai-automation": BiBot,
  "cloud-devops": BiCloud,
};

const TRUSTED_ORGS = [
  {
    name: "e-Family Court BD",
    logo: "/images/projects/efamilycourt-logo.png",
    wide: false,
  },
  {
    name: "Endow Corporation",
    logo: "/images/jobs/endow-corporation-official.png",
    wide: false,
  },
  {
    name: "Endow Tech",
    logo: "/images/jobs/endow-tech-logo-light.svg",
    wide: true,
  },
  {
    name: "Holistic Care UK",
    logo: "/images/projects/holisticcare-logo.png",
    wide: true,
  },
  {
    name: "UP Group Asia",
    logo: "/images/projects/upgroup-logo.png",
    wide: false,
  },
  {
    name: "Quantum Bytes MY",
    logo: "/images/projects/quantumbytes-logo.png",
    wide: true,
  },
  {
    name: "Farhan Logistics",
    logo: "/images/projects/farhancargo-icon.png",
    wide: false,
  },
];

export default function HomePage() {
  const profile = getProfile();
  const projects = getProjects();

  return (
    <main className="flex-1">
      {/* =====================================================================
          HERO BAND — LARAVEL-FIRST 5-SECOND PITCH + DIRECT RESUME ACCESS
      ====================================================================== */}
      <section className="relative band-hero border-b-2 border-outline overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-editorial-grid [mask-image:radial-gradient(ellipse_80%_75%_at_50%_20%,black,transparent)]"
        />

        <div className="relative max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-12 sm:py-18 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Choreographed Editorial Intro */}
            <div className="lg:col-span-7 space-y-6">
              <Reveal immediate direction="up" distance={12} duration={0.34}>
                <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-md border-2 border-outline bg-surface shadow-[3px_3px_0_0_var(--shadow-hard)] text-xs">
                  <span
                    className="h-2.5 w-2.5 rounded-full bg-accent animate-pulse motion-reduce:animate-none"
                    aria-hidden="true"
                  />
                  <span className="font-mono font-bold text-accent">
                    Laravel Specialist
                  </span>
                  <span className="text-ink-muted" aria-hidden="true">
                    •
                  </span>
                  <span className="font-mono font-semibold text-ink">
                    Tech Lead @ Endow Corporation
                  </span>
                </div>
              </Reveal>

              <Reveal immediate direction="up" distance={16} delay={0.06} duration={0.4}>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-[-0.03em] text-ink leading-[1.06]">
                  Tech Lead shipping{" "}
                  <span className="text-accent underline decoration-4 underline-offset-4">
                    Laravel
                  </span>
                  , Next.js &amp; AI systems that scale.
                </h1>
              </Reveal>

              <Reveal immediate direction="up" distance={14} delay={0.12} duration={0.4}>
                <p className="text-base sm:text-lg text-ink-secondary leading-[1.65] max-w-[60ch]">
                  I&apos;m{" "}
                  <strong className="font-bold text-ink">
                    {profile.fullName}
                  </strong>
                  —{profile.shortBio}
                </p>
              </Reveal>

              {/* Unified CTAs + Direct Resume Preview for Hiring Managers */}
              <Reveal immediate direction="up" distance={14} delay={0.17} duration={0.4}>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 h-12 px-6 rounded-md btn-primary text-sm font-bold group"
                  >
                    <BiEnvelope className="text-base" aria-hidden="true" />
                    <span>Hire Me</span>
                  </Link>
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 h-12 px-5 rounded-md btn-secondary text-sm font-bold group"
                  >
                    <span>View Case Studies ({projects.length})</span>
                    <BiRightArrowAlt
                      className="text-lg transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <HeroResumeTrigger resumeURL={profile.resumeUrl} />
                </div>
              </Reveal>

              {/* Credible, Attributed 4-Stat Strip */}
              <StaggerGroup
                immediate
                delayChildren={0.22}
                staggerDelay={0.06}
                className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2"
              >
                {profile.stats.map((stat) => (
                  <StaggerItem key={stat.label}>
                    <div className="rounded-md border-2 border-outline bg-surface p-3.5 shadow-[3px_3px_0_0_var(--shadow-hard)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_var(--shadow-accent)] transition-[transform,box-shadow] duration-150 h-full">
                      <p className="font-display text-2xl font-extrabold text-ink tabular-nums leading-none">
                        <CountUpMetric value={stat.value} />
                      </p>
                      <p className="text-xs font-medium text-ink-secondary mt-1.5 leading-snug">
                        {stat.label}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>

              {/* Strictly Professional Hero Socials (GitHub, LinkedIn, X) */}
              <Reveal immediate direction="up" distance={10} delay={0.32} duration={0.36}>
                <div className="pt-1">
                  <Social type="social" professionalOnly limit={3} />
                </div>
              </Reveal>
            </div>

            {/* Right: Executive Studio Portrait Frame */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <Reveal
                immediate
                direction="left"
                distance={24}
                delay={0.14}
                duration={0.48}
                className="w-full max-w-[360px]"
              >
                <div className="frame-portrait rounded-lg overflow-hidden group transition-[transform,box-shadow] duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[9px_9px_0_0_var(--shadow-accent)]">
                  <div className="relative aspect-[3/3.6] w-full bg-[#18181c] overflow-hidden border-b-2 border-outline">
                    <Image
                      src={profile.profileImage.src}
                      alt={profile.profileImage.alt}
                      fill
                      sizes="(max-width: 1024px) 90vw, 360px"
                      className="object-cover object-[50%_14%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      priority
                    />
                  </div>

                  {/* Crisp Architectural Caption Bar (WCAG AA >= 12px) */}
                  <div className="bg-surface p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="font-display text-base font-extrabold text-ink leading-tight">
                          {profile.fullName}
                        </p>
                        <p className="text-xs font-mono text-ink-muted mt-0.5">
                          {profile.location} • {profile.timezone}
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-sm border-2 border-outline bg-emerald-700 text-white font-mono text-xs font-bold uppercase tracking-wider shrink-0">
                        Open
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2.5 border-t border-line">
                      <span className="px-2.5 py-0.5 rounded-sm border-2 border-accent bg-accent-soft font-mono text-xs font-bold text-accent">
                        Laravel
                      </span>
                      {["Next.js", "MySQL", "AI Automation", "Cloud"].map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-sm border border-outline/60 bg-canvas font-mono text-xs font-semibold text-ink"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SOCIAL PROOF BAR — ORGANIZATIONS & PLATFORMS SHIPPED FOR
      ====================================================================== */}
      <section
        aria-label="Organizations and platforms delivered for"
        className="bg-surface border-b-2 border-outline py-6"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-ink-muted shrink-0">
            Shipped Production Systems For
          </p>
          <div className="flex flex-wrap items-center gap-3">
            {TRUSTED_ORGS.map((org) => (
              <div
                key={org.name}
                className="inline-flex items-center gap-2 h-10 px-3 rounded-md border-2 border-outline bg-white text-slate-900 shadow-[2px_2px_0_0_var(--shadow-hard)]"
              >
                <Image
                  src={org.logo}
                  alt={org.name}
                  width={org.wide ? 88 : 22}
                  height={22}
                  className={
                    org.wide
                      ? "h-5 w-auto max-w-[88px] object-contain"
                      : "h-5 w-5 object-contain shrink-0"
                  }
                  unoptimized={org.logo.endsWith(".svg")}
                />
                {!org.wide && (
                  <span className="font-display text-xs font-bold text-slate-900 whitespace-nowrap">
                    {org.name}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          BAND 01 — CALM MIST SLATE / AREAS OF EXPERTISE (LARAVEL FIRST)
      ====================================================================== */}
      <section
        aria-labelledby="capabilities-heading"
        className="band-tint-a border-b-2 border-outline py-16 sm:py-20 lg:py-24"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
          <Reveal>
            <div className="pb-4 border-b-2 border-outline flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-accent mb-2">
                  01 / Core Capabilities
                </p>
                <h2
                  id="capabilities-heading"
                  className="font-display text-2xl sm:text-[32px] font-extrabold tracking-tight text-ink leading-[1.15]"
                >
                  Laravel engineering, Full-Stack &amp; AI automation
                </h2>
              </div>
              <p className="text-[15px] text-ink-secondary max-w-[44ch] leading-relaxed">
                Four complementary disciplines combined to architect, deploy, and scale
                business-critical production systems.
              </p>
            </div>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6" staggerDelay={0.08}>
            {profile.capabilities.map((cap, idx) => {
              const Icon = CAPABILITY_ICONS[cap.id];
              const theme = DOMAIN_STYLES[cap.id];
              const isCoreSpecialty = cap.id === "lampp-php";

              return (
                <StaggerItem key={cap.id}>
                  <div className="card-interactive rounded-lg overflow-hidden h-full flex flex-col justify-between group">
                    <div className={`h-1.5 w-full ${theme.topBar}`} aria-hidden="true" />
                    <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <div
                              className={`h-10 w-10 rounded-md border-2 border-outline flex items-center justify-center shadow-[2px_2px_0_0_var(--shadow-hard)] transition-transform duration-200 group-hover:scale-105 ${theme.iconBox}`}
                            >
                              <Icon className="text-xl" aria-hidden="true" />
                            </div>
                            <span className="font-mono text-xs font-bold text-ink-muted tabular-nums">
                              0{idx + 1}
                            </span>
                            {isCoreSpecialty && (
                              <span className="px-2 py-0.5 rounded-sm border border-accent bg-accent-soft font-mono text-xs font-bold text-accent">
                                Core Specialty
                              </span>
                            )}
                          </div>
                          <Link
                            href={`/projects?category=${cap.id}`}
                            className="text-xs font-mono font-bold text-ink hover:text-accent transition-colors shrink-0"
                          >
                            Related work →
                          </Link>
                        </div>

                        <div>
                          <h3 className="font-display text-lg sm:text-xl font-extrabold text-ink">
                            {cap.title}
                          </h3>
                          <p className="font-mono text-xs text-ink-muted mt-1">
                            {cap.subtitle}
                          </p>
                        </div>

                        <p className="text-[15px] text-ink-secondary leading-[1.65] max-w-[60ch]">
                          {cap.description}
                        </p>
                      </div>

                      <ul className="pt-3 border-t-2 border-line space-y-2 text-xs sm:text-[13px] font-medium text-ink-secondary">
                        {cap.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              className={`mt-1.5 h-1.5 w-1.5 shrink-0 ${theme.bullet}`}
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </section>

      {/* =====================================================================
          BAND 02 — WARM PARCHMENT / FEATURED WORK (3 FLAGSHIP CASE STUDIES)
      ====================================================================== */}
      <div className="band-tint-b border-b-2 border-outline py-16 sm:py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <FeaturedProjectsSection projects={projects} />
        </div>
      </div>

      {/* =====================================================================
          BAND 03 — CALM MIST SLATE / WORK EXPERIENCE TIMELINE
      ====================================================================== */}
      <div className="band-tint-a border-b-2 border-outline py-16 sm:py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <Job includeLeadership={false} />
        </div>
      </div>

      {/* =====================================================================
          BAND 04 — WARM PARCHMENT / OPEN SOURCE & GITHUB ACTIVITY (GREEN)
      ====================================================================== */}
      <div className="band-tint-b border-b-2 border-outline py-16 sm:py-20 lg:py-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <GithubCalendarComponent />
        </div>
      </div>

      {/* =====================================================================
          CLOSING CTA BAND — ZERO EXTRA VOID ABOVE FOOTER
      ====================================================================== */}
      <div className="bg-canvas py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal>
            <section
              aria-labelledby="cta-heading"
              className="band-midnight rounded-lg border-2 border-outline p-8 sm:p-12 shadow-[6px_6px_0_0_var(--shadow-accent)] relative overflow-hidden"
            >
              <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="space-y-3 max-w-2xl">
                  <span className="inline-block px-2.5 py-1 rounded-sm border border-white/25 bg-accent text-white font-mono text-xs font-bold uppercase tracking-widest">
                    Available for Work
                  </span>
                  <h2
                    id="cta-heading"
                    className="font-display text-2xl sm:text-[32px] font-extrabold tracking-tight text-white leading-[1.15]"
                  >
                    Hiring a Laravel / Full-Stack Tech Lead or AI Engineer?
                  </h2>
                  <p className="text-[15px] sm:text-base text-slate-300 leading-relaxed max-w-[58ch]">
                    Open to full-time remote engineering roles and select freelance builds
                    (Laravel ERPs, Next.js apps, MySQL scaling, and AI automation pipelines).
                    Typically replies within 24 hours.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 h-12 px-6 rounded-md bg-accent text-white border-2 border-white/25 hover:bg-white hover:text-slate-950 text-sm font-bold shadow-[3px_3px_0_0_#000000] pressable group"
                  >
                    <span>Hire Me</span>
                    <BiRightArrowAlt
                      className="text-lg transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 h-12 px-5 rounded-md bg-white/10 text-white border-2 border-white/25 hover:bg-white/20 text-sm font-mono font-semibold pressable"
                  >
                    <span>{profile.email}</span>
                  </a>
                </div>
              </div>
            </section>
          </Reveal>
        </div>
      </div>
    </main>
  );
}
