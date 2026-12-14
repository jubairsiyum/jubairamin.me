import type { DomainCategory } from "./types";

export interface DomainVisualTheme {
  badge: string;
  iconBox: string;
  topBar: string;
  bullet: string;
  metricBox: string;
  blueprintGradient: string;
}

// WCAG AA verified (>= 4.5:1 text & icon contrast across Light and Dark modes)
export const DOMAIN_STYLES: Record<DomainCategory, DomainVisualTheme> = {
  "lampp-php": {
    badge:
      "bg-rose-100 text-rose-950 border-rose-900/35 dark:bg-rose-500/20 dark:text-rose-100 dark:border-rose-400/40",
    iconBox: "bg-[#C81E2B] text-white", // Laravel Crimson (5.62:1)
    topBar: "bg-[#C81E2B]",
    bullet: "bg-[#C81E2B] dark:bg-rose-400",
    metricBox:
      "bg-rose-50 text-rose-950 border-rose-900/35 dark:bg-rose-950/60 dark:text-rose-100 dark:border-rose-400/40",
    blueprintGradient: "from-[#2d0f15] via-[#3d151d] to-[#1a090d]",
  },
  "full-stack": {
    badge:
      "bg-indigo-100 text-indigo-950 border-indigo-900/35 dark:bg-indigo-500/20 dark:text-indigo-100 dark:border-indigo-400/40",
    iconBox: "bg-indigo-700 text-white", // 7.7:1
    topBar: "bg-indigo-700",
    bullet: "bg-indigo-700 dark:bg-indigo-400",
    metricBox:
      "bg-indigo-50 text-indigo-950 border-indigo-900/35 dark:bg-indigo-950/60 dark:text-indigo-100 dark:border-indigo-400/40",
    blueprintGradient: "from-[#161b3a] via-[#1f2654] to-[#11152c]",
  },
  "ai-automation": {
    badge:
      "bg-violet-100 text-violet-950 border-violet-900/35 dark:bg-violet-500/20 dark:text-violet-100 dark:border-violet-400/40",
    iconBox: "bg-violet-700 text-white", // 7.1:1
    topBar: "bg-violet-700",
    bullet: "bg-violet-700 dark:bg-violet-400",
    metricBox:
      "bg-violet-50 text-violet-950 border-violet-900/35 dark:bg-violet-950/55 dark:text-violet-100 dark:border-violet-400/40",
    blueprintGradient: "from-[#21133b] via-[#2c1952] to-[#150d26]",
  },
  "cloud-devops": {
    badge:
      "bg-teal-100 text-teal-950 border-teal-900/35 dark:bg-teal-500/20 dark:text-teal-100 dark:border-teal-400/40",
    iconBox: "bg-teal-700 text-white", // 5.4:1
    topBar: "bg-teal-700",
    bullet: "bg-teal-700 dark:bg-teal-400",
    metricBox:
      "bg-teal-50 text-teal-950 border-teal-900/35 dark:bg-teal-950/55 dark:text-teal-100 dark:border-teal-400/40",
    blueprintGradient: "from-[#0d2828] via-[#113736] to-[#091b1c]",
  },
};
