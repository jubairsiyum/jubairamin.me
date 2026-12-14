import type { DomainCategory } from "./types";

export interface DomainVisualTheme {
  badge: string;
  iconBox: string;
  topBar: string;
  bullet: string;
  metricBox: string;
  blueprintGradient: string;
}

export const DOMAIN_STYLES: Record<DomainCategory, DomainVisualTheme> = {
  "full-stack": {
    badge:
      "bg-indigo-100 text-indigo-900 border-indigo-900/30 dark:bg-indigo-500/20 dark:text-indigo-200 dark:border-indigo-400/40",
    iconBox: "bg-indigo-600 text-white",
    topBar: "bg-indigo-600",
    bullet: "bg-indigo-600 dark:bg-indigo-400",
    metricBox:
      "bg-indigo-50 text-indigo-950 border-indigo-900/30 dark:bg-indigo-950/60 dark:text-indigo-100 dark:border-indigo-400/40",
    blueprintGradient: "from-[#161b3a] via-[#1c234d] to-[#11152c]",
  },
  "lampp-php": {
    badge:
      "bg-amber-100 text-amber-950 border-amber-900/30 dark:bg-amber-500/20 dark:text-amber-200 dark:border-amber-400/40",
    iconBox: "bg-amber-600 text-white",
    topBar: "bg-amber-600",
    bullet: "bg-amber-600 dark:bg-amber-400",
    metricBox:
      "bg-amber-50 text-amber-950 border-amber-900/30 dark:bg-amber-950/50 dark:text-amber-100 dark:border-amber-400/40",
    blueprintGradient: "from-[#2b1a0c] via-[#3a220f] to-[#1c1209]",
  },
  "ai-automation": {
    badge:
      "bg-violet-100 text-violet-950 border-violet-900/30 dark:bg-violet-500/20 dark:text-violet-200 dark:border-violet-400/40",
    iconBox: "bg-violet-600 text-white",
    topBar: "bg-violet-600",
    bullet: "bg-violet-600 dark:bg-violet-400",
    metricBox:
      "bg-violet-50 text-violet-950 border-violet-900/30 dark:bg-violet-950/50 dark:text-violet-100 dark:border-violet-400/40",
    blueprintGradient: "from-[#21133b] via-[#2c1952] to-[#150d26]",
  },
  "cloud-devops": {
    badge:
      "bg-teal-100 text-teal-950 border-teal-900/30 dark:bg-teal-500/20 dark:text-teal-200 dark:border-teal-400/40",
    iconBox: "bg-teal-600 text-white",
    topBar: "bg-teal-600",
    bullet: "bg-teal-600 dark:bg-teal-400",
    metricBox:
      "bg-teal-50 text-teal-950 border-teal-900/30 dark:bg-teal-950/50 dark:text-teal-100 dark:border-teal-400/40",
    blueprintGradient: "from-[#0d2828] via-[#113736] to-[#091b1c]",
  },
};
