"use client";

import { Download, FileText } from "lucide-react";
import { profile } from "@/data/site";
import { ActionLink } from "@/components/primitives/ActionLink";
import { Reveal } from "@/components/primitives/Reveal";
import { Marquee } from "@/components/primitives/Marquee";

const contents = [
  "Experience — Amazon, UQ × TIET",
  "Projects — Budbak, Society Permissions",
  "Achievements — SIH 2024, CodeChef, LeetCode",
  "Position of Responsibility — CCS",
  "Technical Skills — full breakdown",
];

export function Resume() {
  return (
    <section id="resume" className="relative scroll-mt-20 py-10 md:py-16">
      <div className="u-container">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-edge bg-ink">
            <div
              aria-hidden
              className="absolute inset-0 opacity-40"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(242,240,236,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(242,240,236,0.045) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />
            <div
              aria-hidden
              className="absolute -top-24 -right-16 h-64 w-64 rounded-full bg-signal/10 blur-[90px]"
            />

            <div className="relative grid gap-10 p-8 md:p-12 lg:grid-cols-12 lg:items-center lg:p-14">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3">
                  <FileText className="h-4 w-4 text-signal" strokeWidth={1.75} />
                  <span className="u-mono text-dim">Résumé — one page, updated 2026</span>
                </div>
                <h2 className="u-display mt-6 text-[clamp(2rem,4.6vw,3.6rem)] text-bone">
                  Everything, condensed to a single page.
                </h2>
                <p className="u-pretty mt-5 max-w-lg text-[15px] leading-relaxed text-ash">
                  The full record — experience, projects, achievements and the complete technical breakdown. Open it in
                  a tab or take the file with you.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <ActionLink href={profile.resume} external variant="solid" cursorLabel="PDF">
                    View résumé
                  </ActionLink>
                  <a
                    href={profile.resume}
                    download
                    data-cursor="label"
                    data-cursor-label="Save"
                    className="inline-flex items-center gap-2 rounded-full border border-edge px-6 py-3.5 text-sm text-bone transition-colors duration-500 hover:border-signal hover:text-signal"
                  >
                    <Download className="h-4 w-4" strokeWidth={1.75} />
                    Download
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <ul className="space-y-px overflow-hidden rounded-xl border border-edge bg-edge">
                  {contents.map((item, index) => (
                    <li key={item} className="flex items-center gap-4 bg-ink px-5 py-3.5">
                      <span className="u-mono text-dim">{String(index + 1).padStart(2, "0")}</span>
                      <span className="text-[13px] text-ash">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="relative border-t border-edge">
              <Marquee duration={34}>
                {Array.from({ length: 8 }).map((_, index) => (
                  <span key={index} className="flex items-center">
                    <span className="u-mono px-5 py-2.5 text-dim">Available for full-time roles — 2026</span>
                    <span className="h-1 w-1 rounded-full bg-signal/60" />
                  </span>
                ))}
              </Marquee>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
