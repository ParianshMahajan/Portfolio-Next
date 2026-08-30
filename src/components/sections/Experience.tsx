"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { education, experience, type Experience as ExperienceItem } from "@/data/site";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { Reveal } from "@/components/primitives/Reveal";
import { cn } from "@/lib/utils";

export function Experience() {
  const [open, setOpen] = useState<string | null>(experience[0].id);

  return (
    <section id="experience" className="relative scroll-mt-20 py-24 md:py-36">
      <div className="u-container">
        <SectionHeader
          num="02"
          label="Experience"
          title="Where the work happened."
          lead="Three places, one pattern: take something people already depend on, and make it hold more weight."
        />

        <div className="mt-16 md:mt-24">
          {experience.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.05}>
              <Row item={item} isOpen={open === item.id} onToggle={() => setOpen(open === item.id ? null : item.id)} />
            </Reveal>
          ))}
          <div className="h-px w-full bg-edge" />

          <Reveal delay={0.1}>
            <div className="mt-14 grid gap-6 rounded-2xl border border-edge bg-ink p-7 md:grid-cols-12 md:items-center md:p-9">
              <div className="md:col-span-2">
                <span className="u-mono text-signal">Education</span>
              </div>
              <div className="md:col-span-6">
                <h3 className="u-display text-2xl text-bone md:text-3xl">{education.school}</h3>
                <p className="mt-2 text-[15px] text-ash">
                  {education.degree} — {education.place}
                </p>
              </div>
              <div className="flex items-center gap-8 md:col-span-4 md:justify-end">
                <div>
                  <span className="u-mono text-dim">CGPA</span>
                  <p className="u-display mt-1 text-2xl text-bone">{education.cgpa}</p>
                </div>
                <div>
                  <span className="u-mono text-dim">Period</span>
                  <p className="mt-1.5 text-[15px] text-bone">{education.period}</p>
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
  isOpen,
  onToggle,
}: {
  item: ExperienceItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="group relative border-t border-edge">
      {/* Hover wash + oversized ghost year */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-slab transition-transform duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
      />
      <span
        aria-hidden
        className="u-display pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 select-none text-[7rem] leading-none text-bone/[0.035] opacity-0 transition-all duration-700 group-hover:opacity-100 lg:right-10 lg:text-[10rem]"
      >
        {item.year}
      </span>

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        data-cursor="hover"
        className="relative flex w-full items-start gap-5 py-8 text-left md:items-center md:py-10"
      >
        <span className="u-mono mt-2 w-8 shrink-0 text-dim md:mt-0">0{experience.indexOf(item) + 1}</span>

        <span className="flex-1">
          <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <span
              className={cn(
                "u-display text-[clamp(1.75rem,4.1vw,3.1rem)] transition-colors duration-500",
                isOpen ? "text-bone" : "text-bone/85 group-hover:text-bone",
              )}
            >
              {item.company}
            </span>
            {item.team ? <span className="u-mono text-signal">{item.team}</span> : null}
          </span>
          <span className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-ash md:text-sm">
            <span>{item.role}</span>
            <span className="h-1 w-1 rounded-full bg-dim" />
            <span className="text-dim">{item.place}</span>
          </span>
        </span>

        <span className="hidden shrink-0 text-right md:block">
          <span className="u-mono text-ash">{item.period}</span>
        </span>

        <span
          className={cn(
            "mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-500 md:mt-0",
            isOpen ? "border-signal bg-signal text-void" : "border-edge text-ash group-hover:border-bone/40 group-hover:text-bone",
          )}
        >
          {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            key="body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ height: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }, opacity: { duration: 0.32 } }}
            className="relative overflow-hidden"
          >
            <div className="grid gap-8 pb-10 md:grid-cols-12 md:gap-6 md:pl-13">
              <div className="md:col-span-4 md:col-start-2">
                <p className="u-pretty max-w-sm text-[15px] leading-relaxed text-ash">{item.summary}</p>
                <p className="u-mono mt-5 text-dim md:hidden">{item.period}</p>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    data-cursor="label"
                    data-cursor-label="Open"
                    className="mt-5 inline-flex items-center gap-1.5 text-sm text-signal"
                  >
                    <span className="u-link-underline">{item.hrefLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </a>
                ) : null}
              </div>

              <div className="md:col-span-7">
                <ul className="space-y-3.5">
                  {item.bullets.map((bullet, i) => (
                    <motion.li
                      key={bullet}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.12 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="flex gap-3.5 text-[15px] leading-relaxed text-bone/90"
                    >
                      <span className="mt-2.5 h-px w-4 shrink-0 bg-signal" />
                      <span className="u-pretty">{bullet}</span>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-7 flex flex-wrap gap-2">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-edge px-3 py-1.5 text-xs text-ash transition-colors duration-300 hover:border-signal/50 hover:text-bone"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
