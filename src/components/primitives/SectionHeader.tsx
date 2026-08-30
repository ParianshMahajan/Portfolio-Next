"use client";

import { motion } from "motion/react";
import { SplitText } from "./SplitText";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useMediaFlags";

/** Numbered section masthead with a rule that draws itself in from the left. */
export function SectionHeader({
  num,
  label,
  title,
  lead,
  className,
  align = "start",
}: {
  num: string;
  label: string;
  title: string;
  lead?: string;
  className?: string;
  align?: "start" | "end";
}) {
  const reduced = useReducedMotion();

  return (
    <header className={cn("relative", className)}>
      {reduced ? (
        <div className="mb-8 h-px w-full bg-edge" />
      ) : (
        <motion.div
          className="mb-8 h-px w-full origin-left bg-edge"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.9 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
        />
      )}
      <div
        className={cn(
          "flex flex-col gap-6 md:flex-row md:items-end md:justify-between",
          align === "end" && "md:flex-row-reverse",
        )}
      >
        <div>
          <div className="mb-5 flex items-center gap-3">
            <span className="u-mono text-signal">{num}</span>
            <span className="h-px w-8 bg-signal/40" />
            <span className="u-mono text-dim">{label}</span>
          </div>
          <SplitText
            as="h2"
            text={title}
            by="word"
            className="u-display u-fluid-section max-w-[16ch] text-bone"
            stagger={0.05}
          />
        </div>
        {lead ? (
          <p className="u-pretty max-w-md text-base leading-relaxed text-ash md:text-lg">{lead}</p>
        ) : null}
      </div>
    </header>
  );
}
