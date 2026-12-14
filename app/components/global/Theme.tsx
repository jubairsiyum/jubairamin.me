"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import SunIcon from "../../assets/icons/SunIcon";
import MoonIcon from "../../assets/icons/MoonIcon";

const emptySubscribe = () => () => {};

export default function Theme() {
  const { resolvedTheme, setTheme } = useTheme();
  const hasMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!hasMounted) {
    return (
      <span
        aria-hidden="true"
        className="w-11 h-11 inline-flex items-center justify-center border-4 border-ink bg-surface-warm"
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="w-11 h-11 inline-flex items-center justify-center border-4 border-ink bg-surface-cream text-ink hover:bg-ink hover:text-surface shadow-brutal-xs transition-colors duration-150 cursor-pointer"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      title={isDark ? "Switch to light theme" : "Switch to dark theme"}
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
