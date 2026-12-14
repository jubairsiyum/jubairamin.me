import Image from "next/image";
import Link from "next/link";
import { jobQuery } from "@/lib/sanity.query";
import type { JobType } from "@/types";
import { formatDate } from "../../utils/date";
import { FadeIn } from "../../animation/FadeIn";
import { sanityFetch } from "@/lib/sanity.client";
import RefLink from "../shared/RefLink";
import EmptyState from "../shared/EmptyState";
import { RiBriefcase3Fill } from "react-icons/ri";

export default async function Job() {
  const jobs: JobType[] = await sanityFetch({
    query: jobQuery,
    tags: ["job"],
  });

  return (
    <section className="py-20 sm:py-28 border-b-8 border-ink bg-surface-cream relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-brutal-grid pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeIn>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b-4 border-ink pb-8 sm:pb-10 mb-12">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 bg-ink text-surface px-4 py-2 font-display font-black uppercase tracking-widest text-xs sm:text-sm mb-5 -rotate-1 border-4 border-ink shadow-brutal-brand-sm">
                <RiBriefcase3Fill aria-hidden="true" />
                <span>Career Timeline · Hands-On Impact</span>
              </div>
              <h2 className="text-[2.8rem] sm:text-6xl lg:text-[5.2rem] font-black font-display tracking-tighter uppercase leading-[0.86]">
                <span className="text-ink">Work</span>{" "}
                <span className="text-brand">Experience</span>
              </h2>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-4 shrink-0">
              <p className="text-muted font-bold text-xs sm:text-sm uppercase tracking-[0.16em] leading-relaxed max-w-xs lg:text-right">
                Teams and products where I have shipped production backend
                software.
              </p>
              <Link
                href="/about"
                className="btn-brutal-surface px-6 py-3 text-xs sm:text-sm"
              >
                Full Resume &amp; Stack
              </Link>
            </div>
          </div>
        </FadeIn>

        {jobs.length > 0 ? (
          <div className="grid lg:grid-cols-2 grid-cols-1 gap-8">
            {jobs.map((job, idx) => (
              <FadeIn key={job._id} delay={0.06 * idx}>
                <article className="group card-brutal-interactive p-6 sm:p-7 flex flex-col sm:flex-row items-start gap-5 h-full">
                  <RefLink
                    href={job.url}
                    className="grid place-items-center bg-surface-warm border-4 border-ink shadow-brutal-xs min-h-[72px] min-w-[72px] sm:min-h-[84px] sm:min-w-[84px] p-2.5 overflow-hidden shrink-0 hover:bg-surface-cream transition-colors duration-150"
                  >
                    <Image
                      src={job.logo}
                      className="object-contain w-12 h-12 sm:w-14 sm:h-14 group-hover:scale-105 transition-transform duration-200"
                      alt={`${job.name} logo`}
                      width={56}
                      height={56}
                    />
                  </RefLink>

                  <div className="flex flex-col items-start flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <time className="text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 bg-surface-warm border-2 border-ink text-ink tabular-nums">
                        {formatDate(job.startDate)} &ndash;{" "}
                        {job.endDate ? formatDate(job.endDate) : "Present"}
                      </time>
                      {!job.endDate && (
                        <span className="text-[10px] font-display font-black uppercase tracking-widest px-2.5 py-1 bg-surface-mint text-ink border-2 border-ink shadow-brutal-xs">
                          Current
                        </span>
                      )}
                    </div>

                    <h3 className="font-display font-black uppercase tracking-tight text-2xl text-ink group-hover:text-brand transition-colors duration-150">
                      {job.name}
                    </h3>
                    <p className="font-mono font-bold text-xs sm:text-sm uppercase tracking-wider text-brand mt-1">
                      {job.jobTitle}
                    </p>

                    <p className="text-muted font-medium mt-4 leading-relaxed text-sm sm:text-base">
                      {job.description}
                    </p>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<RiBriefcase3Fill />}
            title="Work Experience Not Provided"
            message="No work experience records found in Sanity Studio yet."
          />
        )}
      </div>
    </section>
  );
}
