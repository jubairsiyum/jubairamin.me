import Image from "next/image";
import Link from "next/link";
import { profileQuery, projectsQuery } from "@/lib/sanity.query";
import type { ProfileType, ProjectType } from "@/types";
import Job from "./components/pages/Job";
import Social from "./components/shared/Social";
import { FadeIn } from "./animation/FadeIn";
import { sanityFetch } from "@/lib/sanity.client";
import ContributionGraph from "./components/pages/GithubCalendarComponent";

const HERO_STICKERS = [
  {
    name: "PHP",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
    bg: "bg-[#FFF4E0]",
    rotate: "-rotate-3",
  },
  {
    name: "Laravel",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/laravel/laravel-original.svg",
    bg: "bg-[#E0F4FF]",
    rotate: "rotate-2",
  },
  {
    name: "WordPress",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/wordpress/wordpress-plain.svg",
    bg: "bg-white",
    rotate: "rotate-3",
  },
  {
    name: "Node.js",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    bg: "bg-[#E8FFE0]",
    rotate: "-rotate-2",
  },
  {
    name: "MySQL",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
    bg: "bg-[#FFF4E0]",
    rotate: "rotate-1",
  },
  {
    name: "PostgreSQL",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg",
    bg: "bg-[#E0F4FF]",
    rotate: "-rotate-3",
  },
  {
    name: "Redis",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg",
    bg: "bg-white",
    rotate: "rotate-2",
  },
  {
    name: "Docker",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg",
    bg: "bg-[#F0E0FF]",
    rotate: "-rotate-2",
  },
  {
    name: "Next.js",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg",
    bg: "bg-white",
    rotate: "rotate-3",
  },
  {
    name: "Linux",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg",
    bg: "bg-[#E8FFE0]",
    rotate: "-rotate-1",
  },
  {
    name: "Nginx",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg",
    bg: "bg-[#FFF4E0]",
    rotate: "rotate-2",
  },
  {
    name: "Git",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    bg: "bg-[#E0F4FF]",
    rotate: "-rotate-3",
  },
];

const ENGINEERING_PILLARS = [
  {
    num: "1",
    title: "Backend & APIs",
    description:
      "Designing clean RESTful APIs, microservices, and resilient PHP, Laravel, and Node.js architectures built for real traffic.",
    bg: "bg-[#FFF4E0]",
    rotateNum: "rotate-12",
    rotateIcon: "-rotate-6",
    offset: "",
    icon: (
      <svg
        className="w-8 h-8 text-black"
        fill="none"
        stroke="currentColor"
        strokeWidth={3}
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="square"
          strokeLinejoin="miter"
          d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
        />
      </svg>
    ),
  },
  {
    num: "2",
    title: "Databases & Scale",
    description:
      "Relational modeling, query tuning, Redis caching, and dependable storage pipelines across MySQL and PostgreSQL.",
    bg: "bg-[#E0F4FF]",
    rotateNum: "-rotate-12",
    rotateIcon: "rotate-6",
    offset: "md:translate-y-8",
    icon: (
      <svg
        className="w-8 h-8 text-black"
        fill="none"
        stroke="currentColor"
        strokeWidth={3}
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <ellipse cx="12" cy="6" rx="8" ry="3" />
        <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" />
        <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
      </svg>
    ),
  },
  {
    num: "3",
    title: "CMS & Cloud Ops",
    description:
      "Custom WordPress and WooCommerce solutions, Dockerized environments, Nginx routing, and dependable Linux deployments.",
    bg: "bg-[#E8FFE0]",
    rotateNum: "rotate-12",
    rotateIcon: "-rotate-6",
    offset: "",
    icon: (
      <svg
        className="w-8 h-8 text-black"
        fill="none"
        stroke="currentColor"
        strokeWidth={3}
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="square"
          strokeLinejoin="miter"
          d="M5 12h14M12 5l7 7-7 7"
        />
      </svg>
    ),
  },
];

export default async function Home() {
  const [profile, projects] = await Promise.all([
    sanityFetch<ProfileType>({
      query: profileQuery,
      tags: ["profile"],
    }),
    sanityFetch<ProjectType[]>({
      query: projectsQuery,
      tags: ["project"],
    }),
  ]);

  const featuredProjects = (projects ?? []).slice(0, 3);

  return (
    <main className="flex-1 bg-surface">
      {/* BAND 1: Diagonal Split Hero (lwhh.org inspired) */}
      <section className="relative border-b-8 border-ink overflow-hidden bg-surface">
        {/* Diagonal red panel on desktop */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-0 bottom-0 right-0 w-[52%] bg-brand [clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)] z-0"
        />

        <div className="flex flex-col lg:flex-row lg:min-h-[82vh]">
          {/* Left Column */}
          <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-12 xl:px-20 py-12 lg:py-16 relative z-10">
            {/* Decorative dot matrix */}
            <svg
              aria-hidden="true"
              width="60"
              height="60"
              viewBox="0 0 60 60"
              fill="none"
              className="absolute right-8 top-12 hidden lg:block pointer-events-none"
            >
              {[4, 20, 36, 52].map((y) =>
                [4, 20, 36, 52].map((x) => (
                  <circle
                    key={`${x}-${y}`}
                    cx={x}
                    cy={y}
                    r="1.75"
                    fill="#E60000"
                    fillOpacity="0.4"
                  />
                ))
              )}
            </svg>

            <div className="relative max-w-2xl mx-auto lg:mx-0">
              <FadeIn>
                {/* Tilted status pill */}
                <div className="inline-flex items-center gap-2.5 bg-[#1a1a1a] text-white px-4 py-2 text-xs sm:text-sm font-display font-black uppercase tracking-wider mb-7 border-b-4 border-brand -rotate-1">
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 rounded-full bg-green-400 animate-pulse"
                  />
                  <span>
                    Available for Work
                    {profile?.location ? ` · ${profile.location}` : ""}
                  </span>
                </div>

                {/* Massive Display Headline */}
                <h1 className="text-5xl sm:text-7xl xl:text-[6.2rem] font-black font-display text-ink tracking-tighter leading-[0.88] mb-6 uppercase relative">
                  <svg
                    aria-hidden="true"
                    className="absolute -left-8 -top-6 w-9 h-9 text-brand hidden md:block"
                    viewBox="0 0 100 100"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={6}
                    strokeLinecap="round"
                  >
                    <path d="M50 15 L50 35 M25 50 L45 50 M75 25 L60 40 M25 25 L40 40" />
                  </svg>
                  BUILD
                  <br />
                  <span className="text-brand relative inline-block">
                    SYSTEMS
                    <svg
                      aria-hidden="true"
                      className="absolute -bottom-2 left-0 w-[108%] h-3 text-ink/15"
                      viewBox="0 0 100 20"
                      preserveAspectRatio="none"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={4}
                      strokeLinecap="round"
                    >
                      <path d="M5 10 Q 25 18 50 8 T 95 12" />
                    </svg>
                  </span>
                  <br />
                  THAT
                  <br />
                  SCALE<span className="text-brand">.</span>
                </h1>

                {/* Role Headline from Sanity */}
                <p className="font-display font-black uppercase tracking-wide text-sm sm:text-base text-ink border-l-4 border-brand pl-4 mb-5">
                  {profile?.headline ??
                    "Backend-Focused PHP Developer · APIs, Databases & CMS Platforms"}
                </p>

                {/* Short Bio */}
                <p className="text-base sm:text-lg text-muted font-medium mb-8 leading-relaxed max-w-xl">
                  {profile?.shortBio ??
                    "I’m Jubair Amin, a backend developer passionate about building scalable server-side applications, crafting efficient APIs, and architecting dependable databases."}
                </p>

                {/* Primary CTAs */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-8">
                  <Link
                    href="/projects"
                    className="group btn-brutal-primary px-7 py-4 sm:px-9 sm:py-4 text-sm sm:text-base"
                  >
                    <span>Explore Projects</span>
                    <svg
                      className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-150"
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
                  </Link>

                  <Link
                    href="/contact"
                    className="btn-brutal-surface px-7 py-4 text-sm sm:text-base"
                  >
                    Get in Touch
                  </Link>
                </div>
              </FadeIn>

              <FadeIn delay={0.1}>
                <Social type="social" />
              </FadeIn>
            </div>
          </div>

          {/* Right Column: Red Diagonal Tech Showcase */}
          <div className="flex-1 relative bg-brand lg:bg-transparent overflow-hidden flex items-center justify-center border-t-8 lg:border-t-0 border-ink p-6 sm:p-10 lg:p-12">
            {/* Geometric White Doodles */}
            <svg
              aria-hidden="true"
              className="absolute left-8 top-1/4 w-12 h-12 text-white/80 -rotate-12 hidden lg:block"
              viewBox="0 0 100 100"
              fill="none"
              stroke="currentColor"
              strokeWidth={4}
              strokeLinecap="round"
            >
              <path d="M30 30 L 10 10 M40 20 L 30 5 M20 40 L 5 30" />
            </svg>
            <svg
              aria-hidden="true"
              className="absolute right-12 top-16 w-16 h-16 text-white/80 rotate-12 hidden lg:block"
              viewBox="0 0 100 100"
              fill="none"
              stroke="currentColor"
              strokeWidth={4}
              strokeLinecap="round"
            >
              <path d="M20 50 Q 30 20 40 50 T 60 50 T 80 50" />
            </svg>

            {/* Giant Background Watermark */}
            <div
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none overflow-hidden select-none"
            >
              <div className="text-[11rem] sm:text-[16rem] xl:text-[18rem] font-black font-display leading-none whitespace-nowrap -rotate-12 text-black">
                CODE
              </div>
            </div>

            <div className="relative z-10 w-full max-w-2xl flex flex-col items-center gap-8 py-4">
              {/* Tilted Tech Stack Sticker Badges */}
              <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
                {HERO_STICKERS.map((tech) => (
                  <div
                    key={tech.name}
                    className={`${tech.bg} text-black border-4 border-black px-3.5 py-2 sm:px-4 sm:py-2.5 flex items-center gap-2.5 font-display font-black text-xs sm:text-base uppercase tracking-widest shadow-[4px_4px_0px_0px_#000] sm:shadow-[6px_6px_0px_0px_#000] ${tech.rotate} hover:scale-110 hover:rotate-0 transition-transform duration-200 cursor-default select-none`}
                    translate="no"
                  >
                    <Image
                      src={tech.logo}
                      alt=""
                      width={22}
                      height={22}
                      className="w-5 h-5 sm:w-6 sm:h-6 object-contain"
                    />
                    <span>{tech.name}</span>
                  </div>
                ))}
              </div>

              {/* Signature Tilted Cream Highlight Card */}
              <div className="w-full max-w-md bg-[#FFF4E0] text-black border-8 border-black p-7 sm:p-9 shadow-[12px_12px_0px_0px_#000] sm:shadow-[14px_14px_0px_0px_#000] rotate-2 hover:rotate-0 transition-transform duration-300 relative mt-4">
                <div
                  aria-hidden="true"
                  className="absolute -top-6 -left-6 bg-brand text-white border-4 border-black w-14 h-14 rounded-full flex items-center justify-center -rotate-12 shadow-[4px_4px_0px_0px_#000]"
                >
                  <svg
                    className="w-7 h-7"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={3}
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="square"
                      strokeLinejoin="miter"
                      d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                    />
                  </svg>
                </div>

                <h2 className="text-black text-3xl sm:text-4xl font-black font-display uppercase leading-[0.9] tracking-tighter mb-6 border-b-8 border-black pb-5">
                  APIs
                  <br />
                  <span className="text-brand">&amp;</span> Backend
                  <br />
                  Craft
                </h2>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white border-4 border-black p-3.5 shadow-[4px_4px_0px_0px_#000] text-center -rotate-1">
                    <div className="font-display font-black text-2xl text-black tabular-nums">
                      100%
                    </div>
                    <div className="text-[11px] font-black uppercase tracking-widest text-brand">
                      Production
                    </div>
                  </div>
                  <div className="bg-white border-4 border-black p-3.5 shadow-[4px_4px_0px_0px_#000] text-center rotate-1">
                    <div className="font-display font-black text-2xl text-black tabular-nums">
                      API
                    </div>
                    <div className="text-[11px] font-black uppercase tracking-widest text-brand">
                      First Focus
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BAND 2: Featured Projects */}
      {featuredProjects.length > 0 && (
        <section className="py-20 sm:py-28 border-b-8 border-ink bg-surface relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <FadeIn>
              <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-12 sm:mb-16">
                <div className="max-w-3xl">
                  <h2 className="text-[2.6rem] sm:text-6xl lg:text-[5rem] font-black font-display tracking-tighter uppercase leading-[0.9] text-ink">
                    Featured
                    <br />
                    <span className="text-brand">Projects</span>
                  </h2>
                  <div className="flex items-center gap-3 mt-5" aria-hidden="true">
                    <div className="h-2 bg-ink w-20" />
                    <div className="h-2 bg-brand w-8" />
                  </div>
                </div>

                <div className="shrink-0 lg:max-w-sm border-t-4 lg:border-t-0 lg:border-l-4 border-ink pt-6 lg:pt-0 lg:pl-6">
                  <p className="text-muted font-bold text-xs sm:text-sm uppercase tracking-[0.16em] leading-relaxed mb-5">
                    Selected builds and open-source tools crafted for speed and
                    clarity.
                  </p>
                  <Link
                    href="/projects"
                    className="group btn-brutal-ink w-full justify-between px-6 py-4 text-xs sm:text-sm"
                  >
                    <span>View All Projects</span>
                    <svg
                      className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-150"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={3}
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="square"
                        strokeLinejoin="miter"
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects.map((project, idx) => {
                const bgTints = [
                  "bg-surface-cream",
                  "bg-surface-sky",
                  "bg-surface-mint",
                ];
                return (
                  <FadeIn key={project._id} delay={0.05 * idx}>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group card-brutal-interactive flex flex-col h-full"
                    >
                      <div
                        className={`${bgTints[idx % bgTints.length]} border-b-4 border-ink p-6 flex items-center justify-between gap-4`}
                      >
                        <div className="w-16 h-16 bg-surface border-4 border-ink shadow-brutal-xs flex items-center justify-center p-2 shrink-0">
                          {project.logo ? (
                            <Image
                              src={project.logo}
                              width={48}
                              height={48}
                              alt={`${project.name} logo`}
                              className="w-full h-full object-contain"
                            />
                          ) : (
                            <span
                              className="font-display font-black text-2xl text-brand"
                              aria-hidden="true"
                            >
                              {project.name.slice(0, 1).toUpperCase()}
                            </span>
                          )}
                        </div>
                        <span className="bg-ink text-surface font-display font-black text-[10px] uppercase tracking-widest px-2.5 py-1 border-2 border-ink shadow-brutal-brand-sm">
                          Featured
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col p-6">
                        <h3 className="font-display font-black text-2xl uppercase tracking-tight text-ink group-hover:text-brand transition-colors duration-150 mb-3">
                          {project.name}
                        </h3>
                        <p className="text-sm sm:text-base text-muted font-medium leading-relaxed line-clamp-3 mb-6">
                          {project.tagline}
                        </p>

                        <div className="mt-auto pt-4 border-t-4 border-ink flex items-center justify-between">
                          <span className="font-display font-black text-xs uppercase tracking-widest text-ink">
                            Case Study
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
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* BAND 3: Work Experience (Cream + Grid Overlay) */}
      <Job />

      {/* BAND 4: Core Engineering Pillars (Signature Full-Bleed Red Band) */}
      <section
        id="capabilities"
        className="py-20 sm:py-28 border-b-8 border-ink bg-brand relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute top-0 right-0 w-64 h-64 bg-white border-b-8 border-l-8 border-black rounded-bl-full opacity-15 hidden lg:block pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 w-48 h-48 bg-black opacity-10 rounded-tr-full hidden md:block pointer-events-none"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeIn>
            <div className="flex flex-col mb-14 sm:mb-16 text-center items-center">
              <h2 className="text-4xl sm:text-6xl md:text-7xl font-black font-display text-white tracking-tighter uppercase mb-6 inline-block relative">
                <span className="relative z-10">Built for Real Scale</span>
                <span
                  aria-hidden="true"
                  className="absolute bottom-1 sm:bottom-2 left-0 w-full h-4 bg-black -z-10 -rotate-1"
                />
              </h2>
              <p className="text-black font-black text-lg md:text-2xl leading-snug bg-white px-6 sm:px-8 py-4 border-4 border-black shadow-[6px_6px_0px_0px_#000] rotate-1">
                Zero bloat, crisp architecture, and backend systems that last.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 pb-4 md:pb-8">
            {ENGINEERING_PILLARS.map((pillar, idx) => (
              <FadeIn key={pillar.title} delay={0.08 * idx}>
                <div
                  className={`${pillar.bg} text-black p-8 border-4 border-black shadow-[8px_8px_0px_0px_#000] hover:-translate-y-2 hover:shadow-[12px_12px_0px_0px_#000] transition-[transform,box-shadow] duration-200 group relative h-full ${pillar.offset}`}
                >
                  <div
                    aria-hidden="true"
                    className={`absolute -top-6 -right-5 w-12 h-12 bg-black text-white flex items-center justify-center font-display font-black text-2xl ${pillar.rotateNum} group-hover:rotate-0 transition-transform duration-200 shadow-[4px_4px_0px_0px_#fff] border-2 border-white z-20`}
                  >
                    {pillar.num}
                  </div>
                  <div
                    className={`w-16 h-16 bg-white border-4 border-black flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_#000] ${pillar.rotateIcon} group-hover:rotate-0 transition-transform duration-200`}
                  >
                    {pillar.icon}
                  </div>
                  <h3 className="text-2xl font-display font-black text-black mb-4 uppercase border-b-4 border-black pb-4">
                    {pillar.title}
                  </h3>
                  <p className="text-black font-medium leading-snug text-base sm:text-lg">
                    {pillar.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* BAND 5: GitHub Contributions */}
      <ContributionGraph />

      {/* BAND 6: Final CTA Band (Pale Lime + Dot Matrix, lwhh.org inspired) */}
      <section className="py-20 sm:py-28 relative overflow-hidden bg-surface-lime">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-brutal-dots pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute top-10 left-10 w-28 h-28 border-8 border-ink rounded-full border-dashed animate-slow-spin opacity-30 hidden lg:block pointer-events-none"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-10 lg:gap-12">
          {/* Left Tilted White Card */}
          <div className="flex-1 bg-surface border-8 border-ink p-8 sm:p-12 shadow-brutal-xl -rotate-1 hover:rotate-0 transition-transform duration-300 relative w-full">
            <div className="inline-block bg-ink text-surface px-4 py-1 font-display font-black tracking-widest uppercase border-4 border-ink text-xs sm:text-sm -rotate-2 mb-6">
              Open for Collaborations
            </div>

            <h2 className="text-5xl sm:text-6xl lg:text-[5.5rem] leading-[0.86] font-black font-display text-ink tracking-tighter uppercase mb-6">
              LET&apos;S
              <br />
              <span className="text-brand">BUILD.</span>
            </h2>

            <p className="text-lg sm:text-xl text-ink font-black uppercase tracking-wider mb-8 border-b-8 border-ink pb-7">
              Have an API, product, or backend challenge? Let&apos;s ship it.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="group btn-brutal-ink px-8 py-4 text-sm sm:text-base"
              >
                <span>Start a Project</span>
                <svg
                  className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-150"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={3}
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
              <Link
                href="/about"
                className="btn-brutal-surface px-7 py-4 text-sm sm:text-base"
              >
                About &amp; Resume
              </Link>
            </div>
          </div>

          {/* Right Stacked Pastel Cards */}
          <div className="flex-1 w-full flex flex-col gap-6 relative z-10">
            <div className="bg-surface-cream border-4 border-ink p-6 shadow-brutal-lg rotate-1 hover:rotate-0 hover:-translate-y-1 transition-transform duration-200 flex items-start gap-4">
              <div className="w-12 h-12 bg-surface border-4 border-ink flex items-center justify-center shrink-0 shadow-brutal-xs">
                <svg
                  className="w-6 h-6 text-ink"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={3}
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-display font-black text-xl text-ink uppercase mb-1">
                  Fast Turnaround
                </h3>
                <p className="text-muted font-medium leading-snug">
                  Clear communication and responses within 24&ndash;48 hours.
                </p>
              </div>
            </div>

            <div className="bg-surface-sky border-4 border-ink p-6 shadow-brutal-lg -rotate-1 hover:rotate-0 hover:-translate-y-1 transition-transform duration-200 flex items-start gap-4 lg:ml-8">
              <div className="w-12 h-12 bg-surface border-4 border-ink flex items-center justify-center shrink-0 shadow-brutal-xs">
                <svg
                  className="w-6 h-6 text-ink"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={3}
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-display font-black text-xl text-ink uppercase mb-1">
                  Clean Architecture
                </h3>
                <p className="text-muted font-medium leading-snug">
                  Maintainable codebases, tested endpoints, and thoughtful
                  schemas.
                </p>
              </div>
            </div>

            <div className="bg-surface-mint border-4 border-ink p-6 shadow-brutal-lg rotate-1 hover:rotate-0 hover:-translate-y-1 transition-transform duration-200 flex items-start gap-4">
              <div className="w-12 h-12 bg-surface border-4 border-ink flex items-center justify-center shrink-0 shadow-brutal-xs">
                <svg
                  className="w-6 h-6 text-ink"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={3}
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="square"
                    strokeLinejoin="miter"
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-display font-black text-xl text-ink uppercase mb-1">
                  Dependable Delivery
                </h3>
                <p className="text-muted font-medium leading-snug">
                  Security-first implementations engineered for long-term
                  reliability.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
