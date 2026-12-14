import { Reveal } from "@/app/animation/MotionPrimitives";
import ContributionGraph from "./ContributionGraph";

export default function GithubCalendarComponent() {
  return (
    <section aria-labelledby="github-activity-heading" className="space-y-6">
      <Reveal>
        <div className="pb-4 border-b-2 border-outline">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400 mb-2">
            04 / Open Source &amp; Activity
          </p>
          <h2
            id="github-activity-heading"
            className="font-display text-2xl sm:text-[32px] font-extrabold tracking-tight text-ink leading-[1.15]"
          >
            GitHub Contributions
          </h2>
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <ContributionGraph />
      </Reveal>
    </section>
  );
}
