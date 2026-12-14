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

export default function HomePage() {
  const profile = getProfile();
  const projects = getProjects();

  return (
    <main className="flex-1">
      {/* =====================================================================
          HERO SECTION — SERIOUS BOLD-OUTLINE EXECUTIVE LAYOUT
      ====================================================================== */}
      <section className="relative border-b-2 border-outline overflow-hidden">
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
                  <span className="inline-block border-b-4 border-accent pb-0.5">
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

              {/* Animated 4-Stat Strip */}
              <StaggerGroup
                immediate
                delayChildren={0.22}
                staggerDelay={0.06}
                className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2"
              >
                {profile.stats.map((stat) => (
                  <StaggerItem key={stat.label}>
                    <div className="rounded-md border-2 border-outline bg-surface p-3 shadow-[3px_3px_0_0_var(--shadow-hard)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_0_var(--shadow-accent)] transition-[transform,box-shadow] duration-150">
                      <p className="font-display text-xl font-extrabold text-ink tabular-nums">
                        <CountUpMetric value={stat.value} />
                      </p>
                      <p className="text-[11px] font-medium text-ink-muted mt-0.5 leading-snug">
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
                      <span className="px-2 py-1 rounded-sm border-2 border-outline bg-accent text-white font-mono text-[10px] font-bold uppercase tracking-wider shrink-0">
                        Available
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-line">
                      {[
                        "Next.js",
                        "Laravel",
                        "MySQL",
                        "AI Automation",
                        "Cloud",
                      ].map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-sm border border-outline/60 bg-canvas font-mono text-[10px] font-semibold text-ink"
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
          MAIN CONTENT FLOW
      ====================================================================== */}
      <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-8 py-20 space-y-24">
        {/* 01 / Core Capabilities Grid */}
        <section aria-labelledby="capabilities-heading" className="space-y-8">
          <Reveal>
            <div className="pb-4 border-b-2 border-outline flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent mb-2">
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
              return (
                <StaggerItem key={cap.id}>
                  <div className="card-interactive rounded-lg p-6 space-y-4 h-full flex flex-col justify-between group">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 rounded-md border-2 border-outline bg-accent text-white flex items-center justify-center shadow-[2px_2px_0_0_var(--shadow-hard)] transition-transform duration-200 group-hover:scale-105">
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
                            className="h-1.5 w-1.5 bg-accent shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </section>

        {/* 02 / Interactive Featured Projects Showcase */}
        <FeaturedProjectsSection projects={projects} />

        {/* 03 / Work Experience */}
        <Job includeLeadership={false} />

        {/* 04 / GitHub Activity */}
        <GithubCalendarComponent />

        {/* Closing Architectural CTA */}
        <Reveal>
          <section
            aria-labelledby="cta-heading"
            className="card-surface rounded-lg p-8 sm:p-12 bg-surface relative overflow-hidden"
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-3 max-w-2xl">
                <span className="inline-block px-2.5 py-1 rounded-sm border-2 border-outline bg-accent text-white font-mono text-xs font-bold uppercase tracking-widest">
                  Let&apos;s Collaborate
                </span>
                <h2
                  id="cta-heading"
                  className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-ink"
                >
                  Need a Full-Stack, LAMPP, Cloud, or AI Automation partner?
                </h2>
                <p className="text-base text-ink-secondary leading-relaxed">
                  Whether you are modernizing a MySQL-backed ERP, integrating practical AI
                  workflows into your existing product, or hardening cloud deployments, I&apos;d
                  love to discuss your architecture.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 h-12 px-6 rounded-md btn-primary text-sm font-bold group"
                >
                  <span>Start a Project</span>
                  <BiRightArrowAlt
                    className="text-lg transition-transform duration-150 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 h-12 px-5 rounded-md btn-secondary text-sm font-mono font-semibold"
                >
                  <span>{profile.email}</span>
                </a>
              </div>
            </div>
          </section>
        </Reveal>
      </div>
    </main>
  );
}
