"use client";

import { ArrowUp } from "lucide-react";
import { profile } from "@/data/site";
import { Marquee } from "@/components/primitives/Marquee";
import { Magnetic } from "@/components/primitives/Magnetic";
import { Monogram } from "./Monogram";
import { scrollToSection } from "./SmoothScroll";

export function Footer() {
  return (
    <footer className="relative overflow-hidden pt-10">
      <div aria-hidden className="border-y border-edge py-4">
        <Marquee duration={38} pauseOnHover>
          {Array.from({ length: 4 }).map((_, index) => (
            <span key={index} className="flex items-center">
              <span className="u-display px-8 text-[clamp(3rem,9vw,8rem)] whitespace-nowrap text-bone/[0.14]">
                {profile.name}
              </span>
              <span className="h-2.5 w-2.5 rounded-full bg-signal" />
            </span>
          ))}
        </Marquee>
      </div>

      <div className="u-container flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between md:pb-14">
        <div className="flex items-center gap-4">
          <Monogram className="h-4 text-dim" />
          <span className="u-mono text-dim">© {new Date().getFullYear()} Pariansh Mahajan</span>
        </div>

        <div className="flex items-center gap-6">
          <span className="u-mono text-dim">Built with Next.js — designed &amp; coded from scratch</span>
          <Magnetic strength={0.3}>
            <button
              type="button"
              onClick={() => scrollToSection("index")}
              data-cursor="hover"
              aria-label="Back to top"
              className="grid h-11 w-11 place-items-center rounded-full border border-edge text-bone transition-colors duration-500 hover:border-signal hover:text-signal"
            >
              <ArrowUp className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
