
"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

import { ThemeProvider } from "@/providers/theme-provider";

interface AppProvidersProps {
  children: ReactNode;
}

export function AppProviders({
  children,
}: AppProvidersProps) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      enableColorScheme
      disableTransitionOnChange
      storageKey="shanklabs-theme"
    >
      <MotionConfig
        reducedMotion="user"
        transition={{
          duration: 0.25,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {children}
      </MotionConfig>
    </ThemeProvider>
  );
}
