import ContributionGraph from "./ContributionGraph";
import { FadeIn } from "@/app/animation/FadeIn";
import { BiGitBranch } from "react-icons/bi";

export default function GithubCalendarComponent() {
  return (
    <section className="py-20 sm:py-28 border-b-8 border-ink bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <div className="inline-flex items-center gap-2 bg-surface-mint text-ink px-3.5 py-1.5 font-display font-black uppercase tracking-widest text-xs border-4 border-ink shadow-brutal-xs -rotate-1 mb-4">
                <BiGitBranch className="w-4 h-4" aria-hidden="true" />
                <span>Open Source Activity</span>
              </div>
              <h2 className="font-display font-black uppercase tracking-tighter text-4xl sm:text-5xl lg:text-6xl leading-[0.9] text-ink">
                Contribution <span className="text-brand">Graph</span>
              </h2>
            </div>
            <p className="text-muted font-bold text-xs sm:text-sm uppercase tracking-[0.16em] max-w-sm border-l-4 border-ink pl-4">
              Daily commits, pull requests, and shipping streaks synced straight
              from GitHub.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.1}>
          <ContributionGraph />
        </FadeIn>
      </div>
    </section>
  );
}
