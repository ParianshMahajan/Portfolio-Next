"use client";

import { ArrowUpRight } from "lucide-react";
import { community } from "@/data/site";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { Reveal } from "@/components/primitives/Reveal";
import { cn } from "@/lib/utils";

export function Community() {
  return (
    <section id="community" className="relative scroll-mt-20 py-14 md:py-24">
      <div className="u-container">
        <SectionHeader
          num="07"
          label="Community"
          title="Three years running the room."
          lead="Society infrastructure, hackathon platforms, flagship events, and a lot of first year students who needed someone to explain pointers."
        />

        <div className="mt-12 grid gap-4 md:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {community.map((entry, index) => (
            <Reveal
              key={entry.title}
              delay={index * 0.08}
              className={cn("h-full", index === 1 && "lg:translate-y-8", index === 2 && "lg:translate-y-16", index === 3 && "lg:translate-y-24")}
            >
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-edge bg-ink p-5 transition-colors duration-500 hover:border-bone/20 sm:p-6">
                <span
                  aria-hidden
                  className="u-display pointer-events-none absolute -right-4 -bottom-7 select-none text-[5.5rem] leading-none text-bone/[0.035] transition-all duration-700 group-hover:text-signal/[0.08]"
                >
                  {entry.stat.value}
                </span>

                <div className="relative">
                  <span className="u-mono text-signal">{entry.period}</span>
                  <h3 className="u-display mt-3 text-lg text-bone sm:text-xl">{entry.title}</h3>
                  <p className="mt-1 text-[13px] text-ash">{entry.org}</p>
                </div>

                <ul className="relative mt-5 flex-1 space-y-2.5">
                  {entry.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-[13px] leading-relaxed text-ash">
                      <span className="mt-2.5 h-px w-3 shrink-0 bg-dim transition-colors duration-500 group-hover:bg-signal" />
                      <span className="u-pretty">{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="relative mt-6 flex items-end justify-between border-t border-edge pt-4">
                  <div>
                    <span className="u-display block text-xl text-bone">{entry.stat.value}</span>
                    <span className="u-mono mt-1 block text-dim">{entry.stat.label}</span>
                  </div>
                  {entry.href ? (
                    <a
                      href={entry.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      data-cursor="hover"
                      className="grid h-8 w-8 place-items-center rounded-full border border-edge text-ash transition-colors duration-500 hover:border-signal hover:text-signal"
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
