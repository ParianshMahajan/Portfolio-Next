"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/**
 * Global motion policy. `reducedMotion="user"` makes every Motion component
 * honour the OS setting, which covers the incidental animations (nav pill,
 * cursor, accordions) that don't carry their own explicit guard.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
