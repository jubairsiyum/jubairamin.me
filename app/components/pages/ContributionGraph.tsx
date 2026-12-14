"use client";

import { useTheme } from "next-themes";
import { GitHubCalendar } from "react-github-calendar";
import { github } from "@/app/data/contribution-graph-theme";
import { useState, useSyncExternalStore } from "react";
import { getGitHubYears } from "@/app/utils/calculate-years";
import EmptyState from "../shared/EmptyState";
import { IoIosAnalytics } from "react-icons/io";
import { BiLogoGithub } from "react-icons/bi";

const emptySubscribe = () => () => {};

export default function ContributionGraph() {
  const [calendarYear, setCalendarYear] = useState<number | undefined>(
    undefined
  );
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const scheme: "light" | "dark" =
    mounted && resolvedTheme === "dark" ? "dark" : "light";

  const username = process.env.NEXT_PUBLIC_GITHUB_USERNAME;
  const joinYear = Number(process.env.NEXT_PUBLIC_GITHUB_JOIN_YEAR);
  const years = getGitHubYears(joinYear);

  if (!username || !joinYear) {
    return (
      <EmptyState
        icon={<IoIosAnalytics />}
        title="Unable to Load Contribution Graph"
        message="Add NEXT_PUBLIC_GITHUB_USERNAME and NEXT_PUBLIC_GITHUB_JOIN_YEAR to your environment variables to display your GitHub activity."
      />
    );
  }

  return (
    <div className="w-full card-brutal overflow-hidden">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-5 lg:px-6 py-4 bg-surface-cream border-b-4 border-ink">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-surface border-2 border-ink shadow-brutal-xs flex items-center justify-center shrink-0">
            <BiLogoGithub className="text-2xl text-ink" aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-display font-black uppercase tracking-tight text-lg text-ink">
              GitHub Activity
            </h3>
            <p className="text-xs font-mono font-bold text-muted tabular-nums">
              {calendarYear
                ? `Contributions in ${calendarYear}`
                : "Last 12 months of commits"}
            </p>
          </div>
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter contributions by year"
        >
          {years.slice(0, 5).map((year) => {
            const isSelected = year === calendarYear;
            return (
              <button
                key={year}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setCalendarYear(isSelected ? undefined : year)}
                className={`px-3 py-1.5 text-xs font-display font-black uppercase tracking-wider border-2 border-ink tabular-nums transition-[transform,background-color,color] duration-150 cursor-pointer ${
                  isSelected
                    ? "bg-brand text-white shadow-brutal-xs -translate-y-0.5"
                    : "bg-surface text-ink hover:bg-ink hover:text-surface"
                }`}
                title={`View contributions for ${year}`}
              >
                {year}
              </button>
            );
          })}
        </div>
      </div>

      {/* Calendar Body */}
      <div className="px-5 lg:px-6 py-6 bg-surface-elevated overflow-x-auto">
        <div className="w-full min-w-[640px] contribution-graph">
          <GitHubCalendar
            username={username}
            theme={github}
            colorScheme={scheme}
            blockSize={13}
            year={calendarYear}
            style={{ width: "100%" }}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="px-5 lg:px-6 py-3.5 bg-surface-warm border-t-4 border-ink flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-ink">
          <span
            aria-hidden="true"
            className="inline-block w-2.5 h-2.5 bg-brand border border-ink"
          />
          <span>Synced live from GitHub</span>
        </div>
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-display font-black text-xs uppercase tracking-widest text-ink hover:text-brand underline decoration-2 underline-offset-4 transition-colors duration-150"
          translate="no"
        >
          @{username} ↗
        </a>
      </div>
    </div>
  );
}
