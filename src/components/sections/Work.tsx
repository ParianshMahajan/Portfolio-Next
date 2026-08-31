"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { alsoShipped, caseStudies, categories, featuredProjects, type Project } from "@/data/site";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { ProjectMedia } from "@/components/projects/ProjectMedia";
import { RichText } from "@/components/primitives/RichText";
import { availabilityLabel } from "@/components/projects/Availability";
import { useReducedMotion } from "@/hooks/useMediaFlags";
import { cn } from "@/lib/utils";

export function Work() {
  return (
    <section id="work" className="relative scroll-mt-20 py-14 md:py-24">
      <div className="u-container">
        <SectionHeader
          num="03"
          label="Selected work"
          title="Five that carry the most weight."
          lead="Each one had a real operator on the other side: a payments team, a dean, a faculty, a municipality, a room full of engineers."
        />
      </div>

      {/* Sticky stack: each case study pins, then the next one slides over it. */}
      <div className="u-container mt-12 md:mt-16">
        {featuredProjects.map((project, index) => (
          <CaseStudy
            key={project.id}
            project={project}
            index={index}
            isLast={index === featuredProjects.length - 1}
          />
        ))}
      </div>

      <div className="u-container mt-12 md:mt-16">
        <AllProjectsBar />
      </div>
    </section>
  );
}

/** The handoff out of the five featured builds and into the full archive. */
function AllProjectsBar() {
  return (
    <Link
      href="/projects"
      data-cursor="hover"
      className="group relative flex items-center justify-between gap-6 overflow-hidden rounded-2xl border border-edge bg-ink px-6 py-10 transition-colors duration-500 md:px-10 md:py-14"
    >
      <span
        aria-hidden
        className="absolute inset-0 origin-bottom scale-y-0 bg-signal transition-transform duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
      />
      <span
        aria-hidden
        className="absolute inset-0 opacity-50 transition-opacity duration-500 group-hover:opacity-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(242,240,236,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(242,240,236,0.035) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <span className="relative z-10">
        <span className="u-mono block text-dim transition-colors duration-500 group-hover:text-void/60">
          {caseStudies.length} case studies, {alsoShipped.length} more listed
        </span>
        <span className="u-display mt-2.5 block text-[clamp(1.5rem,5vw,3.8rem)] leading-none text-bone transition-colors duration-500 group-hover:text-void md:mt-3">
          View all projects
        </span>
        <span className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5">
          {categories.filter((c) => caseStudies.some((p) => p.category === c.id)).map((category) => (
            <span
              key={category.id}
              className="u-mono text-dim transition-colors duration-500 group-hover:text-void/55"
            >
              {category.label}
              <span className="ml-1.5 opacity-60">
                {caseStudies.filter((p) => p.category === category.id).length}
              </span>
            </span>
          ))}
        </span>
      </span>

      <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-edge text-bone transition-all duration-500 group-hover:border-void group-hover:bg-void group-hover:text-signal md:h-16 md:w-16">
        <ArrowRight className="h-5 w-5 transition-transform duration-500 group-hover:translate-x-0.5 md:h-6 md:w-6" strokeWidth={1.5} />
      </span>
    </Link>
  );
}

function CaseStudy({ project, index, isLast }: { project: Project; index: number; isLast: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const category = categories.find((c) => c.id === project.category);

  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, isLast ? 1 : 0.94]);
  const dim = useTransform(scrollYProgress, [0, 1], [0, isLast ? 0 : 0.5]);

  const { scrollYProgress: mediaProgress } = useScroll({ target: wrapRef, offset: ["start end", "end start"] });
  const mediaY = useTransform(mediaProgress, [0, 1], ["-6%", "6%"]);

  return (
    <div ref={wrapRef} className={cn("relative", isLast ? "xl:h-[104vh]" : "xl:h-[120vh]")}>
      <motion.article
        style={reduced ? undefined : { scale }}
        className="relative mb-5 overflow-hidden rounded-2xl border border-edge bg-ink xl:sticky xl:top-[8vh] xl:mb-0 xl:h-[82vh]"
      >
        {reduced ? null : (
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-0 z-30 bg-void opacity-0"
            style={{ opacity: dim }}
          />
        )}

        <div className="grid h-full xl:grid-cols-12">
          <div className="order-2 flex flex-col justify-between gap-6 p-5 sm:p-7 xl:order-1 xl:col-span-5 xl:p-10">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="u-mono text-signal">{String(index + 1).padStart(2, "0")}</span>
                <span className="h-px w-5 bg-signal/40" />
                <span className="u-mono rounded-full border border-edge px-2.5 py-1 text-[9px] text-ash">
                  {category?.label}
                </span>
                <span className="u-mono text-dim">{project.year}</span>
                <span className="u-mono text-dim">{availabilityLabel(project.availability.state)}</span>
              </div>

              <h3 className="u-display u-fluid-title mt-4 text-bone md:mt-5">{project.name}</h3>
              <p className="u-fluid-body mt-1.5 text-signal">{project.subtitle}</p>
              {project.org ? <p className="u-mono mt-3 text-dim">{project.org}</p> : null}

              <p className="u-pretty u-fluid-body mt-4 max-w-md leading-relaxed text-ash md:mt-5">{project.blurb}</p>

              <ul className="mt-5 hidden space-y-2 xl:block">
                {(project.architecture ?? project.highlights).slice(0, 3).map((point) => (
                  <li key={point} className="flex gap-2.5 text-[13px] leading-relaxed text-dim">
                    <span className="mt-2 h-px w-3 shrink-0 bg-signal/60" />
                    <RichText text={point} className="u-pretty" />
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-edge bg-edge">
                {project.metrics.map((metric) => (
                  <div key={metric.label} className="bg-ink px-3 py-3.5">
                    <dt className="sr-only">{metric.label}</dt>
                    <dd className="u-display text-[clamp(0.9rem,2.6vw,1.35rem)] whitespace-nowrap text-bone">
                      {metric.value}
                    </dd>
                    <p className="mt-1 text-[10px] leading-tight text-dim">{metric.label}</p>
                  </div>
                ))}
              </dl>

              <div className="mt-5 flex flex-wrap items-center gap-1.5">
                {project.stack.slice(0, 8).map((tech) => (
                  <span key={tech} className="u-mono rounded-full bg-raise px-2.5 py-1.5 text-[9px] text-ash">
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                <Link
                  href={`/projects/${project.id}`}
                  data-cursor="hover"
                  className="group/link inline-flex items-center gap-2 text-[13px] text-bone"
                >
                  <span className="u-link-underline">Read the case study</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-signal transition-transform duration-500 group-hover/link:translate-x-0.5"
                    strokeWidth={1.75}
                  />
                </Link>
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    data-cursor="hover"
                    className="group/ext inline-flex items-center gap-1.5 text-[13px] text-dim transition-colors duration-300 hover:text-bone"
                  >
                    <span>{project.hrefLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5" strokeWidth={1.75} />
                  </a>
                ) : (
                  <span className="u-mono text-dim">{availabilityLabel(project.availability.state)}</span>
                )}
              </div>
            </div>
          </div>

          <div className="relative order-1 min-h-[240px] overflow-hidden border-edge bg-slab sm:min-h-[300px] xl:order-2 xl:col-span-7 xl:min-h-0 xl:border-l">
            <Link
              href={`/projects/${project.id}`}
              tabIndex={-1}
              aria-hidden
              data-cursor="hover"
              className="absolute inset-0 block"
            >
              {project.image ? (
                <>
                  <div
                    aria-hidden
                    className="absolute inset-0 opacity-50"
                    style={{
                      backgroundImage:
                        "linear-gradient(rgba(242,240,236,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(242,240,236,0.04) 1px, transparent 1px)",
                      backgroundSize: "38px 38px",
                    }}
                  />
                  <div aria-hidden className="absolute -top-16 -right-8 h-60 w-60 rounded-full bg-signal/[0.07] blur-[90px]" />
                  <div className="absolute inset-0 flex items-center justify-center p-5 md:p-8 lg:p-10">
                    <motion.div
                      style={reduced ? undefined : { y: mediaY }}
                      className="group/frame w-full max-w-[40rem] overflow-hidden rounded-xl border border-edge bg-void shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)]"
                    >
                      <div className="flex items-center gap-2 border-b border-edge bg-raise px-3 py-2">
                        <span className="flex gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-bone/15" />
                          <span className="h-1.5 w-1.5 rounded-full bg-bone/15" />
                          <span className="h-1.5 w-1.5 rounded-full bg-bone/15" />
                        </span>
                        <span className="u-mono ml-2 truncate rounded-full bg-void px-2.5 py-0.5 text-[9px] text-dim">
                          {project.hrefLabel ?? project.name.toLowerCase()}
                        </span>
                      </div>
                      <div className="relative aspect-[16/9] w-full overflow-hidden">
                        <ProjectMedia
                          project={project}
                          sizes="(max-width: 1024px) 90vw, 40rem"
                          priority={index === 0}
                          className="transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/frame:scale-[1.02]"
                        />
                      </div>
                    </motion.div>
                  </div>
                </>
              ) : (
                <motion.div
                  className="absolute inset-x-0 -top-[7%] -bottom-[7%]"
                  style={reduced ? undefined : { y: mediaY }}
                >
                  <ProjectMedia
                    project={project}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    artClass="[--art-scale:0.9] sm:[--art-scale:1.05] xl:[--art-scale:1.25]"
                  />
                </motion.div>
              )}
            </Link>

            <span className="u-mono pointer-events-none absolute top-4 right-4 z-10 text-dim">
              {String(index + 1).padStart(2, "0")} / {String(featuredProjects.length).padStart(2, "0")}
            </span>
          </div>
        </div>
      </motion.article>
    </div>
  );
}
