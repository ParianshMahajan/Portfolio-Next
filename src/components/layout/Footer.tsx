"use client";

import { ArrowUp } from "lucide-react";
import { IconPlate } from "@/components/primitives/IconPlate";
import { socials } from "@/data/site";
import { Magnetic } from "@/components/primitives/Magnetic";
import { Monogram } from "./Monogram";
import { scrollToSection } from "./SmoothScroll";

export function Footer() {
  return (
    <footer className="relative border-t border-edge">
      <div className="u-container flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <Monogram className="h-4 w-[15px] opacity-50" />
          <span className="u-mono text-dim">© {new Date().getFullYear()} Pariansh Mahajan</span>
        </div>

        <div className="flex items-center gap-6">
          <ul className="hidden items-center gap-2 sm:flex">
            {socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  data-cursor="hover"
                  aria-label={social.label}
                  className="transition-transform duration-500 hover:scale-105"
                >
                  <IconPlate src={social.icon} alt={social.label} />
                </a>
              </li>
            ))}
          </ul>
          <Magnetic strength={0.3}>
            <button
              type="button"
              onClick={() => scrollToSection("index")}
              data-cursor="hover"
              aria-label="Back to top"
              className="grid h-10 w-10 place-items-center rounded-full border border-edge text-bone transition-colors duration-500 hover:border-signal hover:text-signal"
            >
              <ArrowUp className="h-4 w-4" strokeWidth={1.75} />
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
