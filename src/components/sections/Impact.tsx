"use client";

import { Award, Code2, Medal, Rocket, Trophy, Users } from "lucide-react";
import { achievements, counters } from "@/data/site";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { Counter } from "@/components/primitives/Counter";
import { Reveal, Stagger } from "@/components/primitives/Reveal";

const icons = [Trophy, Award, Medal, Code2, Users, Rocket];

export function Impact() {
  return (
    <section id="impact" className="relative scroll-mt-20 py-14 md:py-24">
      <div className="u-container">
        <SectionHeader
          num="06"
          label="Impact"
          title="Numbers that came from shipping."
          lead="Every figure here traces back to something in production, a scoreboard, or a room of people who turned up."
        />

        <Stagger className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-edge bg-edge md:mt-16 lg:grid-cols-4">
          {counters.map((counter) => (
            <Stagger.Item key={counter.label} className="group relative bg-ink p-4 sm:p-6 md:p-7">
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-signal transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
              />
              <Counter
                value={counter.value}
                suffix={counter.suffix}
                className="u-display block text-[clamp(1.9rem,1.2rem+2.6vw,3rem)] text-bone"
              />
              <p className="u-fluid-body mt-3 leading-snug text-ash md:mt-4">{counter.label}</p>
              <p className="u-mono mt-2 hidden text-dim sm:block">{counter.note}</p>
            </Stagger.Item>
          ))}
        </Stagger>

        <div className="mt-16 md:mt-20">
          <div className="mb-2 flex items-end justify-between border-b border-edge pb-5">
            <span className="u-mono text-dim">Recognition</span>
            <span className="u-mono text-dim">{achievements.length} entries</span>
          </div>

          {achievements.map((item, index) => {
            const Icon = icons[index % icons.length];
            return (
              <Reveal key={item.title} delay={index * 0.05} y={18}>
                <article className="group relative flex flex-col gap-4 border-b border-edge py-6 md:flex-row md:items-center md:gap-8 md:py-7">
                  <span
                    aria-hidden
                    className="absolute inset-y-0 left-0 w-px origin-top scale-y-0 bg-signal transition-transform duration-[650ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100"
                  />

                  {/* On a phone the rank, medal and headline share one line.
                      Stacking them wasted a whole row per entry. */}
                  <div className="flex items-center gap-3 md:w-32 md:shrink-0 md:pl-5">
                    <span className="u-mono text-dim">{item.rank}</span>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-edge text-ash transition-colors duration-500 group-hover:border-signal group-hover:text-signal md:h-10 md:w-10">
                      <Icon className="h-4 w-4" strokeWidth={1.6} />
                    </span>
                    <p className="u-display text-[1.15rem] leading-tight text-signal md:hidden">{item.headline}</p>
                  </div>

                  <div className="flex-1">
                    <p className="u-display hidden text-[clamp(1.1rem,0.75rem+1.5vw,1.7rem)] text-signal md:block">
                      {item.headline}
                    </p>
                    <h3 className="u-fluid-body font-medium text-bone md:mt-1">{item.title}</h3>
                    <p className="u-pretty mt-2 max-w-2xl text-[13.5px] leading-relaxed text-ash sm:text-[14px]">{item.detail}</p>
                  </div>

                  <div className="flex shrink-0 items-center gap-4 md:w-40 md:flex-col md:items-end md:gap-1.5">
                    <span className="u-mono text-ash">{item.meta}</span>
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
