"use client";

import { motion, type Variants } from "motion/react";
import type { ElementType } from "react";
import { useReducedMotion } from "@/hooks/useMediaFlags";
import { cn } from "@/lib/utils";

type SplitTextProps = {
  text: string;
  as?: ElementType;
  className?: string;
  /** Split granularity — words read best for headlines, chars for short display type. */
  by?: "word" | "char";
  delay?: number;
  stagger?: number;
  /** Play immediately on mount instead of waiting for the viewport. */
  immediate?: boolean;
  /** Extra gate — hold the animation until something upstream is ready (e.g. the intro curtain). */
  play?: boolean;
};

const container: Variants = { hidden: {}, show: {} };

/**
 * Masked reveal: every token slides up from behind a clipped line box.
 *
 * The viewport trigger deliberately lives on the *wrapper*, never on the tokens.
 * A token that starts translated below its mask is clipped out of the document
 * by `overflow: hidden`, so its own IntersectionObserver would report zero
 * intersection forever and the word would never appear.
 *
 * The real string stays in an aria-label so screen readers never see the shards.
 */
export function SplitText({
  text,
  as = "span",
  className,
  by = "word",
  delay = 0,
  stagger = 0.045,
  immediate = false,
  play = true,
}: SplitTextProps) {
  const reduced = useReducedMotion();
  const Comp = as as ElementType;

  if (reduced) {
    return <Comp className={className}>{text}</Comp>;
  }

  const lines = text.split("\n");
  let cursor = 0;

  return (
    <Comp className={className} aria-label={text}>
      <motion.span
        className="block"
        variants={container}
        initial="hidden"
        {...(immediate
          ? { animate: play ? "show" : "hidden" }
          : { whileInView: "show", viewport: { once: true, amount: 0.25 } })}
      >
        {lines.map((line, li) => {
          const tokens = by === "char" ? Array.from(line) : line.split(" ");
          return (
            <span key={li} className="u-mask-line" aria-hidden>
              {tokens.map((token, ti) => {
                const index = cursor++;
                return (
                  <motion.span
                    key={`${li}-${ti}`}
                    className={cn("inline-block", by === "word" && "whitespace-pre")}
                    variants={{ hidden: { y: "115%" }, show: { y: "0%" } }}
                    transition={{
                      duration: 0.95,
                      ease: [0.16, 1, 0.3, 1],
                      delay: delay + index * stagger,
                    }}
                  >
                    {by === "word" ? (ti === tokens.length - 1 ? token : `${token} `) : token === " " ? " " : token}
                  </motion.span>
                );
              })}
            </span>
          );
        })}
      </motion.span>
    </Comp>
  );
}
