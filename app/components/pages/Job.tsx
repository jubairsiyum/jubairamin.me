import Image from "next/image";
import { BiLinkExternal } from "react-icons/bi";
import { getExperiences } from "@/lib/content";
import { formatMonthYear } from "@/app/utils/date";
import { Reveal, StaggerGroup, StaggerItem } from "@/app/animation/MotionPrimitives";
import type { Experience } from "@/content/types";

function ExperienceCard({ item }: { item: Experience }) {
  const isCurrent = !item.endDate;
  const hasProgression = Boolean(item.progression && item.progression.length > 0);

  return (
    <article className="card-surface rounded-lg p-5 sm:p-7 flex flex-col sm:flex-row gap-5 w-full min-w-0 transition-[transform,box-shadow] duration-200 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--shadow-hard)]">
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Visit ${item.company}`}
        className={`rounded-md border-2 border-outline bg-white flex items-center justify-center shrink-0 overflow-hidden shadow-[2px_2px_0_0_var(--shadow-hard)] hover:shadow-[2px_2px_0_0_var(--shadow-accent)] transition-shadow ${
          item.logoWide ? "h-12 w-28 px-2.5 py-1.5" : "h-13 w-13 p-1.5"
        }`}
      >
        <Image
          src={item.logo}
          alt={`${item.company} logo`}
          width={item.logoWide ? 104 : 44}
          height={44}
          className="h-full w-full object-contain"
        />
      </a>

      <div className="flex-1 min-w-0 space-y-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 pb-3 border-b border-line">
          <div>
            <h3 className="font-display text-lg sm:text-xl font-extrabold text-ink leading-snug">
              {item.role}
            </h3>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-secondary mt-0.5">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-ink hover:text-accent transition-colors inline-flex items-center gap-1"
              >
                <span>{item.company}</span>
                <BiLinkExternal className="text-xs text-ink-muted" aria-hidden="true" />
              </a>
              <span className="text-ink-muted" aria-hidden="true">•</span>
              <span className="text-ink-muted text-xs">{item.location}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 flex-wrap">
            <time className="font-mono text-xs font-semibold text-ink-secondary tabular-nums px-2.5 py-1 rounded-sm border border-outline bg-canvas">
              {formatMonthYear(item.startDate)} -{" "}
              {item.endDate ? formatMonthYear(item.endDate) : "Present"}
            </time>
            {isCurrent && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm border-2 border-outline bg-accent text-white font-mono text-xs font-bold uppercase tracking-wider">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-white animate-pulse motion-reduce:animate-none"
                  aria-hidden="true"
                />
                Current
              </span>
            )}
          </div>
        </div>

        {/* Clean Un-Boxed Connected Timeline when Role Progression Exists */}
        {hasProgression ? (
          <ol className="space-y-4 border-l-2 border-outline ml-1.5 pl-5">
            {item.progression!.map((step) => (
              <li key={step.role} className="relative space-y-1">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-outline ${
                    step.badge ? "bg-accent" : "bg-surface"
                  }`}
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-display text-base font-extrabold text-ink">
                    {step.role}
                  </span>
                  <span className="font-mono text-xs font-semibold text-ink-muted">
                    {step.period}
                  </span>
                </div>
                <p className="text-[15px] text-ink-secondary leading-[1.6] max-w-[65ch]">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>
        ) : (
          <>
            <p className="text-[15px] text-ink-secondary leading-[1.6] max-w-[65ch]">
              {item.summary}
            </p>
            {item.highlights.length > 0 && (
              <ul className="space-y-1.5 text-[15px] text-ink-secondary max-w-[65ch]">
                {item.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 leading-relaxed">
                    <span
                      className="mt-2 h-1.5 w-1.5 bg-accent shrink-0"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}

        {/* Stack Tags (Laravel Highlighted) */}
        {item.stack.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            {item.stack.map((tech) => {
              const isLaravel = tech.toLowerCase().includes("laravel");
              return (
                <span
                  key={tech}
                  className={`px-2.5 py-0.5 rounded-sm font-mono text-xs ${
                    isLaravel
                      ? "border-[1.5px] border-accent bg-accent-soft text-accent font-bold"
                      : "bg-subtle border border-outline/60 font-semibold text-ink"
                  }`}
                >
                  {tech}
                </span>
              );
            })}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Job({ includeLeadership = false }: { includeLeadership?: boolean }) {
  const allExperiences = getExperiences();
  const work = allExperiences.filter((e) => e.type === "work");
  const leadership = allExperiences.filter((e) => e.type === "leadership");

  return (
    <section aria-labelledby="experience-heading" className="space-y-8">
      <Reveal>
        <div className="pb-4 border-b-2 border-outline">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-amber-700 dark:text-amber-400 mb-2">
            03 / Experience
          </p>
          <h2
            id="experience-heading"
            className="font-display text-2xl sm:text-[32px] font-extrabold tracking-tight text-ink leading-[1.15]"
          >
            Engineering &amp; Technical Leadership
          </h2>
        </div>
      </Reveal>

      <StaggerGroup className="space-y-5" staggerDelay={0.08}>
        {work.map((item) => (
          <StaggerItem key={item.id}>
            <ExperienceCard item={item} />
          </StaggerItem>
        ))}
      </StaggerGroup>

      {includeLeadership && leadership.length > 0 && (
        <div className="pt-8 space-y-5">
          <Reveal>
            <h3 className="font-display text-xl font-extrabold tracking-tight text-ink pb-3 border-b-2 border-outline">
              Community &amp; Academic Leadership
            </h3>
          </Reveal>
          <StaggerGroup className="space-y-5" staggerDelay={0.08}>
            {leadership.map((item) => (
              <StaggerItem key={item.id}>
                <ExperienceCard item={item} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      )}
    </section>
  );
}
