"use client";

import { ThemeProvider } from "next-themes";
import { MotionConfig } from "framer-motion";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      disableTransitionOnChange
    >
      <MotionConfig
        reducedMotion="user"
        transition={{ ease: [0.22, 1, 0.36, 1], duration: 0.4 }}
      >
        {children}
      </MotionConfig>
    </ThemeProvider>
  );
}
