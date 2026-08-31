"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { education, experience, type Experience as ExperienceItem } from "@/data/site";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { Reveal } from "@/components/primitives/Reveal";
import { useFinePointer, useIsDesktop, useReducedMotion } from "@/hooks/useMediaFlags";
import { useIsomorphicLayoutEffect } from "@/hooks/useIsomorphicLayoutEffect";
import { cn } from "@/lib/utils";

export function Experience() {
  const [active, setActive] = useState(experience[0].id);
  const [reserved, setReserved] = useState<number | null>(null);
  const rowRefs = useRef(new Map<string, HTMLDivElement>());
  const bodyRefs = useRef(new Map<string, HTMLDivElement>());
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  /**
   * Scroll-driven focus is a desktop idea. On a phone it means scrolling past a
   * full screen of blurred text you cannot read, with no hover to escape it, so
   * every role is simply open and legible below lg.
   */
  const focusMode = useIsDesktop() && !reduced;

  const registerRow = useCallback((id: string, node: HTMLDivElement | null) => {
    if (node) rowRefs.current.set(id, node);
    else rowRefs.current.delete(id);
  }, []);

  const registerBody = useCallback((id: string, node: HTMLDivElement | null) => {
    if (node) bodyRefs.current.set(id, node);
    else bodyRefs.current.delete(id);
  }, []);

  /**
   * Every row reserves the same height, equal to the tallest body.
   *
   * This is the whole trick. Animating height meant opening a row pushed
   * everything below it down while you were scrolling, so the page slid out
   * from under you. With the space reserved up front the layout never moves,
   * and because every row is the same size each role gets the same amount of
   * scroll to itself.
   */
  useIsomorphicLayoutEffect(() => {
    if (!focusMode) {
      setReserved(null);
      return;
    }
    const measure = () => {
      let max = 0;
      bodyRefs.current.forEach((node) => {
        max = Math.max(max, node.scrollHeight);
      });
      if (max > 0) setReserved(max);
    };

    measure();
    const observer = new ResizeObserver(measure);
    bodyRefs.current.forEach((node) => observer.observe(node));
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [focusMode]);

  // Whichever row header sits closest to the reading line is the open one.
  useEffect(() => {
    if (!focusMode) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let best: string | null = null;
      let bestDistance = Number.POSITIVE_INFINITY;

      rowRefs.current.forEach((node, id) => {
        const rect = node.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        const distance = Math.abs(rect.top + 40 - line);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = id;
        }
      });
      if (best) setActive(best);
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [focusMode]);

  return (
    <section id="experience" className="relative scroll-mt-20 py-14 md:py-24">
      <div className="u-container">
        <SectionHeader
          num="02"
          label="Experience"
          title="Where the work happened."
          lead="Three places, one pattern: take something people already depend on, and make it hold more weight."
        />

        <div className="mt-12 md:mt-16">
          {experience.map((item, index) => (
            <Row
              key={item.id}
              item={item}
              index={index}
              isOpen={!focusMode || active === item.id}
              focusMode={focusMode}
              reserved={reserved}
              registerRow={registerRow}
              registerBody={registerBody}
              onHover={() => {
                if (fine && focusMode) setActive(item.id);
              }}
            />
          ))}
          {focusMode ? <div className="h-px w-full bg-edge" /> : null}

          <Reveal delay={0.05}>
            <div className="mt-10 grid gap-5 rounded-2xl border border-edge bg-ink p-6 md:grid-cols-12 md:items-center md:p-8">
              <div className="md:col-span-2">
                <span className="u-mono text-signal">Education</span>
              </div>
              <div className="md:col-span-6">
                <h3 className="u-display text-lg text-bone md:text-2xl">{education.school}</h3>
                <p className="mt-1.5 text-[14px] text-ash">
                  {education.degree}, {education.place}
                </p>
              </div>
              <div className="flex items-center gap-8 md:col-span-4 md:justify-end">
                <div>
                  <span className="u-mono text-dim">CGPA</span>
                  <p className="u-display mt-1 text-xl text-bone">{education.cgpa}</p>
                </div>
                <div>
                  <span className="u-mono text-dim">Period</span>
                  <p className="mt-1.5 text-[14px] text-bone">{education.period}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Row({
  item,
  index,
  isOpen,
  focusMode,
  reserved,
  onHover,
  registerRow,
  registerBody,
}: {
  item: ExperienceItem;
  index: number;
  isOpen: boolean;
  focusMode: boolean;
  reserved: number | null;
  onHover: () => void;
  registerRow: (id: string, node: HTMLDivElement | null) => void;
  registerBody: (id: string, node: HTMLDivElement | null) => void;
}) {
  return (
    <div
      ref={(node) => registerRow(item.id, node)}
      onPointerEnter={onHover}
      className={cn(
        "group relative",
        focusMode ? "border-t border-edge" : "mb-3 overflow-hidden rounded-2xl border border-edge bg-ink",
      )}
    >
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 bg-slab transition-opacity duration-[600ms]",
          focusMode && isOpen ? "opacity-100" : "opacity-0",
        )}
      />
      <span
        aria-hidden
        className={cn(
          "u-display pointer-events-none absolute top-4 right-4 hidden select-none text-[6rem] leading-none text-bone/[0.04] transition-opacity duration-700 lg:block lg:right-8 lg:text-[8rem]",
          isOpen ? "opacity-100" : "opacity-0",
        )}
      >
        {item.year}
      </span>

      <div
        className={cn(
          "relative flex items-start gap-3 md:items-center md:gap-4",
          focusMode ? "py-5 md:py-7" : "px-5 pt-5 pb-3",
        )}
      >
        <span className="u-mono mt-1.5 w-7 shrink-0 text-dim md:mt-0">0{index + 1}</span>

        <div className="flex-1">
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span
              className={cn(
                "u-display text-[clamp(1.3rem,0.7rem+2.6vw,2.4rem)] transition-colors duration-500",
                isOpen ? "text-bone" : "text-bone/60",
              )}
            >
              {item.company}
            </span>
            {item.team ? <span className="u-mono text-signal">{item.team}</span> : null}
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-ash">
            <span>{item.role}</span>
            <span className="h-1 w-1 rounded-full bg-dim" />
            <span className="text-dim">{item.place}</span>
          </div>
        </div>

        <span className="hidden shrink-0 text-right md:block">
          <span className="u-mono text-ash">{item.period}</span>
        </span>

        {focusMode ? (
          <span
            aria-hidden
            className={cn(
              "mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-500 md:mt-0",
              isOpen ? "border-signal bg-signal text-void" : "border-edge text-ash",
            )}
          >
            {isOpen ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
          </span>
        ) : null}
      </div>

      {/* Height is fixed to the tallest body and never changes. Focus moves by
          fading the closed rows back, so the page never shifts under you. */}
      <div className="relative overflow-hidden" style={reserved !== null ? { height: reserved } : undefined}>
        <motion.div
          ref={(node) => registerBody(item.id, node)}
          className={cn(focusMode ? "pb-9 md:pl-11" : "px-5 pb-6")}
          animate={
            focusMode
              ? { opacity: isOpen ? 1 : 0.22, filter: isOpen ? "blur(0px)" : "blur(1.5px)" }
              : { opacity: 1, filter: "blur(0px)" }
          }
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="grid gap-7 md:grid-cols-12 md:gap-5">
            <div className="md:col-span-4">
              <p className="u-pretty u-fluid-body max-w-sm leading-relaxed text-ash">{item.summary}</p>
              <p className="u-mono mt-4 text-dim md:hidden">{item.period}</p>
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  data-cursor="hover"
                  className="mt-4 inline-flex items-center gap-1.5 text-[13px] text-signal"
                >
                  <span className="u-link-underline">{item.hrefLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </a>
              ) : null}
            </div>

            <div className="md:col-span-8">
              <ul className="space-y-3">
                {item.bullets.map((bullet) => (
                  <li key={bullet} className="u-fluid-body flex gap-3 leading-relaxed text-bone/90">
                    <span className="mt-2.5 h-px w-3.5 shrink-0 bg-signal" />
                    <span className="u-pretty">{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-edge px-2.5 py-1 text-[11px] text-ash transition-colors duration-300 hover:border-signal/50 hover:text-bone"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
