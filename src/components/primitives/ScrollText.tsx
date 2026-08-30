"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useReducedMotion } from "@/hooks/useMediaFlags";
import { cn } from "@/lib/utils";

/**
 * A paragraph that lights up word by word as it crosses the viewport.
 * Each word owns a slice of the container's scroll progress.
 */
export function ScrollText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.82", "end 0.55"] });
  const words = text.split(" ");

  if (reduced) {
    return <p className={cn("text-bone", className)}>{text}</p>;
  }

  return (
    <p ref={ref} className={cn("flex flex-wrap", className)}>
      {words.map((word, index) => {
        const start = index / words.length;
        const end = (index + 1.6) / words.length;
        return (
          <Word key={`${word}-${index}`} progress={scrollYProgress} range={[start, Math.min(end, 1)]}>
            {word}
          </Word>
        );
      })}
    </p>
  );
}

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <span className="mr-[0.28em] inline-block">
      <motion.span style={{ opacity }} className="inline-block text-bone">
        {children}
      </motion.span>
    </span>
  );
}
