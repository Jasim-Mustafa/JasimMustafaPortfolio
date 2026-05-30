"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "next-themes";
import { MotionConfig } from "framer-motion";
import { motionTokens } from "@/lib/animations/motion";

type AppProvidersProps = {
  children: ReactNode;
};

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <MotionConfig
        reducedMotion="user"
        transition={{
          duration: motionTokens.duration.base,
          ease: motionTokens.easing.standard,
        }}
      >
        {children}
      </MotionConfig>
    </ThemeProvider>
  );
}