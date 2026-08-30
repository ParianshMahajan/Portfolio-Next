"use client";

import { Award, Code2, Medal, Trophy } from "lucide-react";
import { achievements, counters } from "@/data/site";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { Counter } from "@/components/primitives/Counter";
import { Reveal, Stagger } from "@/components/primitives/Reveal";

const icons = [Trophy, Award, Medal, Code2];

export function Impact() {
  return (
    <section id="impact" className="relative scroll-mt-20 py-24 md:py-36">
      <div className="u-container">
        <SectionHeader
          num="05"
          label="Impact"
          title="Numbers that came from shipping."
          lead="Every figure here traces back to something in production, a scoreboard, or a room of people who turned up."
        />

        <Stagger className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-edge bg-edge sm:grid-cols-2 lg:grid-cols-4 md:mt-24">
          {counters.map((counter) => (
            <Stagger.Item key={counter.label} className="group relative bg-ink p-7 md:p-8">
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-signal transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
              />
              <Counter
                value={counter.value}
                suffix={counter.suffix}
                className="u-display block text-[clamp(2.6rem,5vw,4rem)] text-bone"
              />
              <p className="mt-4 text-[15px] leading-snug text-ash">{counter.label}</p>
              <p className="u-mono mt-2 text-dim">{counter.note}</p>
            </Stagger.Item>
          ))}
        </Stagger>

        <div className="mt-20 md:mt-28">
          <div className="mb-2 flex items-end justify-between border-b border-edge pb-5">
            <span className="u-mono text-dim">Recognition</span>
            <span className="u-mono text-dim">{achievements.length} entries</span>
          </div>

          {achievements.map((item, index) => {
            const Icon = icons[index % icons.length];
            return (
              <Reveal key={item.title} delay={index * 0.05} y={18}>
                <article className="group relative flex flex-col gap-4 border-b border-edge py-7 md:flex-row md:items-center md:gap-10 md:py-9">
                  <span
                    aria-hidden
                    className="absolute inset-y-0 left-0 w-px origin-top scale-y-0 bg-signal transition-transform duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
                  />

                  <div className="flex items-center gap-4 md:w-52 md:shrink-0 md:pl-6">
                    <span className="u-mono text-dim">{item.rank}</span>
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-edge text-ash transition-colors duration-500 group-hover:border-signal group-hover:text-signal">
                      <Icon className="h-4 w-4" strokeWidth={1.6} />
                    </span>
                    <span className="u-mono text-signal md:hidden">{item.meta}</span>
                  </div>

                  <div className="flex-1">
                    <h3 className="u-display text-[clamp(1.4rem,2.6vw,2.2rem)] text-bone">{item.title}</h3>
                    <p className="u-pretty mt-2 max-w-2xl text-[15px] leading-relaxed text-ash">{item.detail}</p>
                  </div>

                  <div className="flex shrink-0 items-center gap-5 md:flex-col md:items-end md:gap-2">
                    <span className="u-mono hidden rounded-full border border-signal/35 px-3 py-1.5 text-signal transition-colors duration-500 group-hover:bg-signal group-hover:text-void md:inline-block">
                      {item.meta}
                    </span>
                    <span className="u-mono text-dim">{item.year}</span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
