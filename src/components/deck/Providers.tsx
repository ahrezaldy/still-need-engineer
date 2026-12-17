"use client";

import { MotionConfig } from "motion/react";

/** "user" keeps opacity fades but drops transform/layout motion when reduced motion is requested. */
export function Providers({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
