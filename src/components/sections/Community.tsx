"use client";

import { ArrowUpRight } from "lucide-react";
import { community } from "@/data/site";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { Reveal } from "@/components/primitives/Reveal";
import { cn } from "@/lib/utils";

export function Community() {
  return (
    <section id="community" className="relative scroll-mt-20 py-24 md:py-36">
      <div className="u-container">
        <SectionHeader
          num="06"
          label="Leadership"
          title="Three years running the room."
          lead="Society infrastructure, hackathon platforms and a lot of first-year students who needed someone to explain pointers."
        />

        <div className="mt-16 grid gap-6 md:mt-24 lg:grid-cols-3">
          {community.map((entry, index) => (
            <Reveal
              key={entry.title}
              delay={index * 0.08}
              className={cn(index === 1 && "lg:translate-y-10", index === 2 && "lg:translate-y-20")}
            >
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-edge bg-ink p-7 transition-colors duration-500 hover:border-bone/20 md:p-8">
                <span
                  aria-hidden
                  className="u-display pointer-events-none absolute -right-5 -bottom-9 select-none text-[7.5rem] leading-none text-bone/[0.035] transition-all duration-700 group-hover:text-signal/[0.08]"
                >
                  {entry.stat.value}
                </span>

                <div className="relative">
                  <span className="u-mono text-signal">{entry.period}</span>
                  <h3 className="u-display mt-4 text-2xl text-bone md:text-[1.75rem]">{entry.title}</h3>
                  <p className="mt-1.5 text-[14px] text-ash">{entry.org}</p>
                </div>

                <ul className="relative mt-7 flex-1 space-y-3">
                  {entry.points.map((point) => (
                    <li key={point} className="flex gap-3 text-[14px] leading-relaxed text-ash">
                      <span className="mt-2.5 h-px w-3 shrink-0 bg-dim transition-colors duration-500 group-hover:bg-signal" />
                      <span className="u-pretty">{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="relative mt-8 flex items-end justify-between border-t border-edge pt-5">
                  <div>
                    <span className="u-display block text-2xl text-bone">{entry.stat.value}</span>
                    <span className="u-mono mt-1 block text-dim">{entry.stat.label}</span>
                  </div>
                  {entry.href ? (
                    <a
                      href={entry.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      data-cursor="label"
                      data-cursor-label="Visit"
                      className="grid h-9 w-9 place-items-center rounded-full border border-edge text-ash transition-colors duration-500 hover:border-signal hover:text-signal"
                      aria-label={`Visit ${entry.org}`}
                    >
                      <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                    </a>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
