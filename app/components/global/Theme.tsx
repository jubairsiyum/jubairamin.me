"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import SunIcon from "../../assets/icons/SunIcon";
import MoonIcon from "../../assets/icons/MoonIcon";

const emptySubscribe = () => () => {};

export default function Theme() {
  const { systemTheme, theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const currentTheme = theme === "system" ? systemTheme : theme;

  function toggleTheme() {
    setTheme(currentTheme === "light" ? "dark" : "light");
  }

  if (!mounted) {
    return (
      <span
        aria-hidden="true"
        className="h-10 w-10 rounded-md border-2 border-outline bg-surface inline-block"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="h-10 w-10 rounded-md btn-secondary flex items-center justify-center cursor-pointer overflow-hidden"
      aria-label={`Switch to ${currentTheme === "light" ? "dark" : "light"} theme`}
      title={`Switch to ${currentTheme === "light" ? "dark" : "light"} mode`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={currentTheme}
          initial={{ opacity: 0, rotate: -45, scale: 0.7 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 45, scale: 0.7 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center justify-center"
        >
          {currentTheme === "light" ? <MoonIcon /> : <SunIcon />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
