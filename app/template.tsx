"use client";

import { MotionConfig } from "motion/react";

// Re-mounts on every navigation, so each route rises in. CSS, so it runs before hydration.
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="animate-rise">{children}</div>
    </MotionConfig>
  );
}
