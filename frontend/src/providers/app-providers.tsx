
"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

import { ThemeProvider } from "@/providers/theme-provider";
import { MOTION_TRANSITION } from "@/constants/motion";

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
        transition={MOTION_TRANSITION.normal}
      >
        {children}
      </MotionConfig>
    </ThemeProvider>
  );
}
