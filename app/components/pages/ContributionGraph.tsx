"use client";

import { useState, useSyncExternalStore } from "react";
import { GitHubCalendar } from "react-github-calendar";
import { useTheme } from "next-themes";
import { github } from "@/app/data/contribution-graph-theme";
import { getGitHubYears } from "@/app/utils/calculate-years";
import { githubUsername, githubJoinYear } from "@/lib/env.api";
import YearButton from "../shared/YearButton";

const emptySubscribe = () => () => {};

export default function ContributionGraph() {
  const [calendarYear, setCalendarYear] = useState<number | undefined>(undefined);
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const years = getGitHubYears(githubJoinYear);
  const colorScheme = mounted && resolvedTheme === "dark" ? "dark" : "light";

  return (
    <div className="card-surface rounded-lg p-4 sm:p-6 space-y-5 w-full min-w-0">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-line">
        <div>
          <a
            href={`https://github.com/${githubUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline"
          >
            github.com/{githubUsername} ↗
          </a>
          <p className="text-sm text-ink-secondary mt-1">
            Daily commits across Laravel, Full-Stack, DevOps &amp; AI automation repositories.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setCalendarYear(undefined)}
            aria-pressed={calendarYear === undefined}
            className={`min-h-[38px] px-3 py-1.5 rounded-sm text-xs font-mono font-bold pressable cursor-pointer border-2 ${
              calendarYear === undefined
                ? "bg-ink text-canvas border-outline shadow-[2px_2px_0_0_var(--shadow-accent)]"
                : "bg-surface text-ink border-outline hover:bg-subtle"
            }`}
          >
            Last Year
          </button>
          {years.slice(0, 4).map((year) => (
            <YearButton
              key={year}
              year={year}
              currentYear={calendarYear}
              onClick={() =>
                setCalendarYear(year === calendarYear ? undefined : year)
              }
            />
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <p className="md:hidden font-mono text-xs text-ink-muted">
          Scroll horizontally to view full year →
        </p>
        <div className="github-heatmap-wrapper w-full">
          {mounted ? (
            <GitHubCalendar
              username={githubUsername}
              theme={github}
              colorScheme={colorScheme}
              blockSize={14}
              blockMargin={4}
              blockRadius={3}
              fontSize={12}
              showWeekdayLabels={["mon", "wed", "fri"]}
              year={calendarYear}
              style={{ width: "100%", maxWidth: "100%" }}
            />
          ) : (
            <div className="h-[184px] w-full rounded-md bg-subtle animate-pulse" />
          )}
        </div>
      </div>
    </div>
  );
}
