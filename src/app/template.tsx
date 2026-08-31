"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

/**
 * Route transition. Opacity only, deliberately: a transform here would create a
 * containing block and break the sticky case studies on the home page.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  );
}
