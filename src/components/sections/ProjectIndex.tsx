"use client";

import { useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { indexProjects } from "@/data/site";
import { Reveal } from "@/components/primitives/Reveal";
import { useFinePointer, useReducedMotion } from "@/hooks/useMediaFlags";
import { cn } from "@/lib/utils";

/**
 * Full project index. On fine pointers a single preview panel trails the cursor
 * and swaps its image per row — one shared element instead of a thumbnail grid.
 */
export function ProjectIndex() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const floating = fine && !reduced;
  const [active, setActive] = useState<string | null>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 26, mass: 0.6 });
  const velocityX = useVelocity(sx);
  const rotate = useTransform(velocityX, [-1600, 1600], [-11, 11], { clamp: true });

  const activeProject = indexProjects.find((project) => project.id === active);

  const handleMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!floating) return;
    x.set(event.clientX);
    y.set(event.clientY);
  };

  return (
    <div className="relative" onPointerMove={handleMove}>
      <div className="u-container">
        <div className="mb-8 flex items-end justify-between gap-6 border-b border-edge pb-5">
          <span className="u-mono text-dim">All projects — {indexProjects.length}</span>
          <span className="u-mono hidden text-dim lg:block">Hover to preview</span>
        </div>

        <ul>
          {indexProjects.map((project, index) => {
            const Row = project.href ? "a" : "div";
            return (
              <Reveal as="li" key={project.id} delay={index * 0.035} y={16} amount={0.2}>
                <Row
                  {...(project.href
                    ? {
                        href: project.href,
                        target: "_blank",
                        rel: "noreferrer noopener",
                        "data-cursor": "label",
                        "data-cursor-label": "Visit",
                      }
                    : {})}
                  onPointerEnter={() => setActive(project.id)}
                  onPointerLeave={() => setActive(null)}
                  className={cn(
                    "group relative flex items-center gap-4 border-b border-edge py-5 md:gap-8 md:py-7",
                    project.href && "cursor-pointer",
                  )}
                >
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-signal transition-transform duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  />

                  <span className="u-mono w-6 shrink-0 text-dim transition-colors duration-500 group-hover:text-signal">
                    {project.index}
                  </span>

                  {/* Mobile thumbnail — the floating preview is desktop-only */}
                  {project.image ? (
                    <span className="relative h-11 w-16 shrink-0 overflow-hidden rounded-md border border-edge lg:hidden">
                      <Image
                        src={project.image}
                        alt=""
                        fill
                        sizes="80px"
                        className="object-cover object-left-top"
                      />
                    </span>
                  ) : (
                    <span className="u-mono grid h-11 w-16 shrink-0 place-items-center rounded-md border border-edge text-[8px] text-dim lg:hidden">
                      Internal
                    </span>
                  )}

                  <span className="flex flex-1 flex-col gap-1 md:flex-row md:items-baseline md:gap-6">
                    <span className="u-display text-xl text-bone transition-transform duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5 md:text-3xl">
                      {project.name}
                    </span>
                    <span className="text-[13px] text-dim transition-colors duration-500 group-hover:text-ash">
                      {project.subtitle}
                    </span>
                  </span>

                  <span className="hidden max-w-[18rem] shrink-0 gap-1.5 text-right xl:flex xl:justify-end">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span key={tech} className="u-mono text-[9px] text-dim">
                        {tech}
                      </span>
                    ))}
                  </span>

                  <span className="u-mono w-12 shrink-0 text-right text-dim">{project.year}</span>

                  <ArrowUpRight
                    className={cn(
                      "h-4 w-4 shrink-0 transition-all duration-500",
                      project.href
                        ? "text-dim group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal"
                        : "opacity-0",
                    )}
                    strokeWidth={1.75}
                  />
                </Row>
              </Reveal>
            );
          })}
        </ul>
      </div>

      {floating ? (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed top-0 left-0 z-[120] hidden lg:block"
          style={{ x: sx, y: sy, translateX: "-50%", translateY: "-50%", rotate }}
        >
          <AnimatePresence mode="wait">
            {activeProject ? (
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, scale: 0.86 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="relative h-[15rem] w-[24rem] overflow-hidden rounded-xl border border-edge bg-slab shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]"
              >
                {activeProject.image ? (
                  <Image
                    src={activeProject.image}
                    alt=""
                    fill
                    sizes="384px"
                    className="object-cover object-left-top"
                  />
                ) : (
                  <div className="grid h-full place-items-center px-8 text-center">
                    <div>
                      <p className="u-display text-2xl text-bone">{activeProject.name}</p>
                      <p className="u-mono mt-2 text-signal">Internal tool</p>
                    </div>
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-void to-transparent px-4 pt-8 pb-3">
                  <span className="u-mono text-bone">{activeProject.name}</span>
                  <span className="u-mono text-signal">{activeProject.year}</span>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </motion.div>
      ) : null}
    </div>
  );
}
