"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects, type Project } from "@/data/site";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { useReducedMotion } from "@/hooks/useMediaFlags";
import { cn } from "@/lib/utils";

export function Work() {
  return (
    <section id="work" className="relative scroll-mt-20 py-24 md:py-36">
      <div className="u-container">
        <SectionHeader
          num="03"
          label="Selected work"
          title="Things people actually log into."
          lead="Five builds, each with a real operator on the other side — a dean, a faculty, a payments team, a room full of players."
        />
      </div>

      {/* Sticky stack: each case study pins, then the next one slides over it. */}
      <div className="u-container mt-16 md:mt-24">
        {featuredProjects.map((project, index) => (
          <CaseStudy
            key={project.id}
            project={project}
            index={index}
            isLast={index === featuredProjects.length - 1}
          />
        ))}
      </div>
    </section>
  );
}

function CaseStudy({ project, index, isLast }: { project: Project; index: number; isLast: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, isLast ? 1 : 0.93]);
  const dim = useTransform(scrollYProgress, [0, 1], [0, isLast ? 0 : 0.55]);

  const { scrollYProgress: mediaProgress } = useScroll({ target: wrapRef, offset: ["start end", "end start"] });
  const mediaY = useTransform(mediaProgress, [0, 1], ["-7%", "7%"]);

  return (
    <div ref={wrapRef} className={cn("relative", !isLast && "lg:h-[128vh]")}>
      <motion.article
        style={reduced ? undefined : { scale }}
        className="relative mb-6 overflow-hidden rounded-3xl border border-edge bg-ink lg:sticky lg:top-[7vh] lg:mb-0 lg:h-[86vh]"
      >
        {reduced ? null : (
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-0 z-30 bg-void opacity-0"
            style={{ opacity: dim }}
          />
        )}

        <div className="grid h-full lg:grid-cols-12">
          <div className="order-2 flex flex-col justify-between gap-8 p-7 md:p-10 lg:order-1 lg:col-span-5 lg:p-12">
            <div>
              <div className="flex items-center gap-3">
                <span className="u-mono text-signal">{project.index}</span>
                <span className="h-px w-6 bg-signal/40" />
                <span className="u-mono text-dim">{project.year}</span>
                {project.accentNote ? (
                  <span className="u-mono rounded-full border border-edge px-2.5 py-1 text-[9px] text-ash">
                    {project.accentNote}
                  </span>
                ) : null}
              </div>

              <h3 className="u-display mt-6 text-[clamp(2.2rem,4.6vw,3.6rem)] text-bone">{project.name}</h3>
              <p className="mt-2 text-[15px] text-signal">{project.subtitle}</p>
              <p className="u-mono mt-4 text-dim">{project.role}</p>

              <p className="u-pretty mt-6 max-w-md text-[15px] leading-relaxed text-ash">{project.blurb}</p>
              <p className="u-pretty mt-4 hidden max-w-md text-sm leading-relaxed text-dim xl:block">
                {project.detail}
              </p>
            </div>

            <div>
              <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-edge bg-edge">
                {project.metrics.map((metric) => (
                  <div key={metric.label} className="bg-ink px-3.5 py-4">
                    <dt className="sr-only">{metric.label}</dt>
                    <dd className="u-display text-[clamp(1.05rem,1.5vw,1.6rem)] whitespace-nowrap text-bone">
                      {metric.value}
                    </dd>
                    <p className="mt-1.5 text-[11px] leading-tight text-dim">{metric.label}</p>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                {project.stack.map((tech) => (
                  <span key={tech} className="u-mono rounded-full bg-raise px-2.5 py-1.5 text-[9px] text-ash">
                    {tech}
                  </span>
                ))}
              </div>

              {project.href ? (
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  data-cursor="label"
                  data-cursor-label="Visit"
                  className="group/link mt-7 inline-flex items-center gap-2 text-sm text-bone"
                >
                  <span className="u-link-underline">{project.hrefLabel}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-signal transition-transform duration-500 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    strokeWidth={1.75}
                  />
                </a>
              ) : null}
            </div>
          </div>

          <div className="relative order-1 min-h-[360px] overflow-hidden border-edge bg-slab sm:min-h-[420px] lg:order-2 lg:col-span-7 lg:min-h-0 lg:border-l">
            <div
              aria-hidden
              className="absolute inset-0 opacity-50"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(242,240,236,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(242,240,236,0.04) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
            <div
              aria-hidden
              className="absolute -top-20 -right-10 h-72 w-72 rounded-full bg-signal/[0.07] blur-[100px]"
            />

            {project.image ? (
              <div className="absolute inset-0 flex items-center justify-center p-6 md:p-9 lg:p-11">
                <motion.a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  tabIndex={-1}
                  aria-hidden
                  data-cursor={project.href ? "label" : undefined}
                  data-cursor-label={project.href ? "Visit" : undefined}
                  style={reduced ? undefined : { y: mediaY }}
                  className="group/frame w-full max-w-[44rem] overflow-hidden rounded-xl border border-edge bg-void shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)]"
                >
                  <div className="flex items-center gap-2 border-b border-edge bg-raise px-3.5 py-2.5">
                    <span className="flex gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-bone/15" />
                      <span className="h-2 w-2 rounded-full bg-bone/15" />
                      <span className="h-2 w-2 rounded-full bg-bone/15" />
                    </span>
                    <span className="u-mono ml-2 truncate rounded-full bg-void px-3 py-1 text-[9px] text-dim">
                      {project.hrefLabel ?? project.name.toLowerCase()}
                    </span>
                  </div>
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <Image
                      src={project.image}
                      alt={`${project.name} — ${project.subtitle}`}
                      fill
                      sizes="(max-width: 1024px) 90vw, 44rem"
                      priority={index === 0}
                      className="object-cover object-top transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/frame:scale-[1.02]"
                    />
                  </div>
                </motion.a>
              </div>
            ) : (
              <SchemaVisual />
            )}

            <span className="u-mono pointer-events-none absolute top-5 right-5 text-dim">
              {String(index + 1).padStart(2, "0")} / {String(featuredProjects.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

/** Stand-in visual for the internal tool that has no public screenshot. */
function SchemaVisual() {
  const buckets = ["Bucket — knowledge", "Bucket — knowledge", "Bucket — knowledge"];
  return (
    <div className="absolute inset-0 grid place-items-center p-8">
      <div className="relative w-full max-w-sm">
        <div className="space-y-2.5">
          {buckets.map((bucket, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -14 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 + i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center justify-between rounded-lg border border-edge bg-ink/80 px-4 py-3 backdrop-blur"
            >
              <span className="u-mono text-ash">{bucket}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-signal" />
            </motion.div>
          ))}
        </div>

        <div className="my-4 flex flex-col items-center gap-1.5">
          <span className="h-8 w-px bg-gradient-to-b from-signal/70 to-signal/10" />
          <span className="u-mono text-[9px] text-signal">selective injection</span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.42, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-lg border border-signal/40 bg-signal/[0.07] px-4 py-3.5"
        >
          <span className="u-mono text-bone">AI assistant — scoped context</span>
        </motion.div>
      </div>
    </div>
  );
}
