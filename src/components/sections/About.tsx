"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { education, profile } from "@/data/site";
import { SectionHeader } from "@/components/primitives/SectionHeader";
import { ScrollText } from "@/components/primitives/ScrollText";
import { Reveal, Stagger } from "@/components/primitives/Reveal";
import { useReducedMotion } from "@/hooks/useMediaFlags";

const facts = [
  { label: "Education", value: education.degree, note: education.school },
  { label: "CGPA", value: education.cgpa, note: education.period },
  { label: "Based in", value: "Bangalore, Karnataka", note: "India" },
  { label: "Focus", value: "Backend & Infrastructure", note: "Full stack across the seam" },
];

export function About() {
  const imageWrap = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: imageWrap, offset: ["start end", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section id="about" className="relative scroll-mt-20 py-14 md:py-24">
      <div className="u-container">
        <SectionHeader num="01" label="About" title="Engineer first, and stubborn about the details." />

        <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <ScrollText
              text={profile.intro}
              className="u-fluid-lead u-pretty font-display font-medium leading-[1.3] tracking-[-0.02em]"
            />

            <Reveal className="u-fluid-body mt-8 max-w-xl space-y-4 leading-relaxed text-ash md:mt-10 md:space-y-5" delay={0.05}>
              <p>
                My work sits on both sides of the stack. On one side: containers, VPCs, CDK stacks, CI/CD and the
                unglamorous work of making a legacy service run somewhere new without forking it. On the other:
                interfaces people use every day, where a slow dashboard is a real cost to a real administrator.
              </p>
              <p>
                Most of what I have built was not a side project. It was assigned, deployed, and then depended on.
                Hostel allocation for ten thousand students. Grant proposals for three hundred professors. Payment
                sessions in production. That constraint has shaped how I write software more than anything else.
              </p>
            </Reveal>

            <Stagger className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-edge bg-edge sm:grid-cols-2">
              {facts.map((fact) => (
                <Stagger.Item key={fact.label} className="bg-ink p-5 sm:p-6">
                  <span className="u-mono text-dim">{fact.label}</span>
                  <p className="u-fluid-body mt-3 font-medium text-bone">{fact.value}</p>
                  <p className="mt-1 text-[13px] text-dim">{fact.note}</p>
                </Stagger.Item>
              ))}
            </Stagger>
          </div>

          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <div
                  ref={imageWrap}
                  className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-edge bg-slab"
                  data-cursor="hover"
                >
                  <motion.div
                    className="absolute inset-[-6%] transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    style={reduced ? undefined : { y: imageY }}
                  >
                    <Image
                      src={profile.portraitAlt}
                      alt={`${profile.name} portrait`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover object-[50%_18%]"
                    />
                  </motion.div>
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void via-void/10 to-transparent" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                    <span className="u-mono text-ash">{profile.name}</span>
                    <span className="u-mono text-signal">IN</span>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.08} className="mt-6 rounded-2xl border border-edge bg-ink p-6">
                <span className="u-mono text-dim">Right now</span>
                <p className="u-fluid-body mt-3 leading-relaxed text-bone">
                  Six months of payments infrastructure at Amazon behind me, and a B.E. in Computer Science from Thapar
                  Institute closing out.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
