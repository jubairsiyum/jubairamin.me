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

const STAT_TINTS = [
  "bg-indigo-50/90 dark:bg-indigo-950/40",
  "bg-emerald-50/90 dark:bg-emerald-950/40",
  "bg-amber-50/90 dark:bg-amber-950/40",
  "bg-rose-50/90 dark:bg-rose-950/40",
];

export default function HomePage() {
  const profile = getProfile();
  const projects = getProjects();

  return (
    <main className="flex-1">
      {/* =====================================================================
          HERO BAND — WARM EDITORIAL ALABASTER WITH SOFT INDIGO/CRIMSON WARMTH
      ====================================================================== */}
      <section className="relative band-hero border-b-2 border-outline overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-editorial-grid [mask-image:radial-gradient(ellipse_80%_75%_at_50%_20%,black,transparent)]"
        />

        <div className="relative max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-22">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Choreographed Editorial Intro */}
            <div className="lg:col-span-7 space-y-6">
              <Reveal immediate direction="up" distance={12} duration={0.34}>
                <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-md border-2 border-outline bg-surface shadow-[3px_3px_0_0_var(--shadow-hard)] text-xs">
                  <span
                    className="h-2 w-2 rounded-full bg-accent animate-pulse"
                    aria-hidden="true"
                  />
                  <span className="font-mono font-bold text-ink">
                    Tech Lead @ Endow Corporation
                  </span>
                  <span className="text-ink-muted" aria-hidden="true">
                    /
                  </span>
                  <span className="font-mono text-ink-secondary">
                    Tech • Education • Travel
                  </span>
                </div>
              </Reveal>

              <Reveal immediate direction="up" distance={16} delay={0.06} duration={0.4}>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-ink leading-[1.06]">
                  Engineering scalable{" "}
                  <span className="text-accent">Full-Stack</span>, LAMPP &amp;{" "}
                  <span className="inline-block border-b-4 border-indigo-600 dark:border-indigo-400 pb-0.5">
                    AI-powered
                  </span>{" "}
                  systems.
                </h1>
              </Reveal>

              <Reveal immediate direction="up" distance={14} delay={0.12} duration={0.4}>
                <p className="text-base sm:text-lg text-ink-secondary leading-relaxed max-w-2xl">
                  I&apos;m{" "}
                  <strong className="font-bold text-ink">
                    {profile.fullName}
                  </strong>
                  . {profile.shortBio}
                </p>
              </Reveal>

              <Reveal immediate direction="up" distance={14} delay={0.17} duration={0.4}>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-2 h-12 px-6 rounded-md btn-primary text-sm font-bold group"
                  >
                    <span>View All Projects ({projects.length})</span>
                    <BiRightArrowAlt
                      className="text-lg transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 h-12 px-5 rounded-md btn-secondary text-sm font-bold"
                  >
                    <BiEnvelope className="text-base" aria-hidden="true" />
                    <span>Get in Touch</span>
                  </Link>
                </div>
              </Reveal>

              {/* Softly Tinted 4-Stat Strip */}
              <StaggerGroup
                immediate
                delayChildren={0.22}
                staggerDelay={0.06}
                className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2"
              >
                {profile.stats.map((stat, idx) => (
                  <StaggerItem key={stat.label}>
                    <div
                      className={`rounded-md border-2 border-outline p-3 shadow-[3px_3px_0_0_var(--shadow-hard)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_var(--shadow-accent)] transition-[transform,box-shadow] duration-150 ${
                        STAT_TINTS[idx % STAT_TINTS.length]
                      }`}
                    >
                      <p className="font-display text-xl font-extrabold text-ink tabular-nums">
                        <CountUpMetric value={stat.value} />
                      </p>
                      <p className="text-[11px] font-medium text-ink-secondary mt-0.5 leading-snug">
                        {stat.label}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>

              <Reveal immediate direction="up" distance={10} delay={0.32} duration={0.36}>
                <div className="pt-1">
                  <Social type="social" limit={5} />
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
                className="w-full max-w-[380px]"
              >
                <div className="frame-portrait rounded-lg overflow-hidden group transition-[transform,box-shadow] duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[9px_9px_0_0_var(--shadow-accent)]">
                  <div className="relative aspect-[3/3.65] w-full bg-[#18181c] overflow-hidden border-b-2 border-outline">
                    <Image
                      src={profile.profileImage.src}
                      alt={profile.profileImage.alt}
                      fill
                      sizes="(max-width: 1024px) 90vw, 380px"
                      className="object-cover object-[50%_14%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      priority
                    />
                  </div>

                  {/* Crisp Architectural Caption Bar */}
                  <div className="bg-surface p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="font-display text-base font-extrabold text-ink leading-tight">
                          {profile.fullName}
                        </p>
                        <p className="text-xs font-mono text-ink-secondary mt-0.5">
                          Tech Lead • {profile.location}
                        </p>
                      </div>
                      <span className="px-2 py-1 rounded-sm border-2 border-outline bg-emerald-600 text-white font-mono text-[10px] font-bold uppercase tracking-wider shrink-0">
                        Available
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-line">
                      {[
                        { label: "Next.js", cls: "bg-indigo-50 text-indigo-900 dark:bg-indigo-500/20 dark:text-indigo-200" },
                        { label: "Laravel", cls: "bg-amber-50 text-amber-950 dark:bg-amber-500/20 dark:text-amber-200" },
                        { label: "MySQL", cls: "bg-sky-50 text-sky-950 dark:bg-sky-500/20 dark:text-sky-200" },
                        { label: "AI Automation", cls: "bg-violet-50 text-violet-950 dark:bg-violet-500/20 dark:text-violet-200" },
                        { label: "Cloud", cls: "bg-teal-50 text-teal-950 dark:bg-teal-500/20 dark:text-teal-200" },
                      ].map((tag) => (
                        <span
                          key={tag.label}
                          className={`px-2 py-0.5 rounded-sm border border-outline/40 font-mono text-[10px] font-semibold ${tag.cls}`}
                        >
                          {tag.label}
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
          BAND 01 — BOTANICAL SAGE / AREAS OF EXPERTISE
      ====================================================================== */}
      <section
        aria-labelledby="capabilities-heading"
        className="band-sage border-b-2 border-outline py-20"
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 space-y-8">
          <Reveal>
            <div className="pb-4 border-b-2 border-outline flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-teal-700 dark:text-teal-300 mb-2">
                  01 / Areas of Expertise
                </p>
                <h2
                  id="capabilities-heading"
                  className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-ink"
                >
                  From relational databases to intelligent automation
                </h2>
              </div>
              <p className="text-sm text-ink-secondary max-w-md leading-relaxed">
                Four core disciplines combined to architect, deploy, and scale business-critical
                production systems.
              </p>
            </div>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 gap-6" staggerDelay={0.08}>
            {profile.capabilities.map((cap, idx) => {
              const Icon = CAPABILITY_ICONS[cap.id];
              const theme = DOMAIN_STYLES[cap.id];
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
                          </div>
                          <Link
                            href={`/projects?category=${cap.id}`}
                            className="text-xs font-mono font-bold text-ink hover:text-accent transition-colors"
                          >
                            Related work →
                          </Link>
                        </div>

                        <div>
                          <h3 className="font-display text-lg font-extrabold text-ink">
                            {cap.title}
                          </h3>
                          <p className="font-mono text-xs text-ink-muted mt-0.5">
                            {cap.subtitle}
                          </p>
                        </div>

                        <p className="text-sm text-ink-secondary leading-relaxed">
                          {cap.description}
                        </p>
                      </div>

                      <ul className="pt-3 border-t-2 border-line space-y-1.5 text-xs font-medium text-ink-secondary">
                        {cap.highlights.map((item) => (
                          <li key={item} className="flex items-center gap-2">
                            <span
                              className={`h-1.5 w-1.5 shrink-0 ${theme.bullet}`}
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
          BAND 02 — CALM SKY SLATE / FEATURED WORK (REAL SNAPSHOTS)
      ====================================================================== */}
      <div className="band-sky border-b-2 border-outline py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <FeaturedProjectsSection projects={projects} />
        </div>
      </div>

      {/* =====================================================================
          BAND 03 — WARM SAND / WORK EXPERIENCE & ROLE PROGRESSION
      ====================================================================== */}
      <div className="band-sand border-b-2 border-outline py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <Job includeLeadership={false} />
        </div>
      </div>

      {/* =====================================================================
          BAND 04 — SOFT MIST LAVENDER / OPEN SOURCE & GITHUB ACTIVITY
      ====================================================================== */}
      <div className="band-lavender border-b-2 border-outline py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <GithubCalendarComponent />
        </div>
      </div>

      {/* =====================================================================
          CLOSING CTA BAND — EXECUTIVE MIDNIGHT NAVY CARD
      ====================================================================== */}
      <div className="py-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8">
          <Reveal>
            <section
              aria-labelledby="cta-heading"
              className="band-midnight rounded-lg border-2 border-outline p-8 sm:p-12 shadow-[6px_6px_0_0_var(--shadow-accent)] relative overflow-hidden"
            >
              <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="space-y-3 max-w-2xl">
                  <span className="inline-block px-2.5 py-1 rounded-sm border border-white/25 bg-accent text-white font-mono text-xs font-bold uppercase tracking-widest">
                    Let&apos;s Collaborate
                  </span>
                  <h2
                    id="cta-heading"
                    className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white"
                  >
                    Need a Full-Stack, LAMPP, Cloud, or AI Automation partner?
                  </h2>
                  <p className="text-base text-slate-300 leading-relaxed">
                    Whether you are modernizing a MySQL-backed ERP, integrating practical AI
                    workflows into your existing product, or hardening cloud deployments, I&apos;d
                    love to discuss your architecture.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 h-12 px-6 rounded-md bg-accent text-white border-2 border-white/20 hover:bg-white hover:text-slate-950 text-sm font-bold shadow-[3px_3px_0_0_#000000] transition-colors group"
                  >
                    <span>Start a Project</span>
                    <BiRightArrowAlt
                      className="text-lg transition-transform duration-150 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex items-center gap-2 h-12 px-5 rounded-md bg-white/10 text-white border-2 border-white/25 hover:bg-white/20 text-sm font-mono font-semibold transition-colors"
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
