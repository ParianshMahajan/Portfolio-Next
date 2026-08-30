"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { nav, profile, socials } from "@/data/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useLocalTime } from "@/hooks/useLocalTime";
import { scrollToSection } from "./SmoothScroll";
import { Monogram } from "./Monogram";
import { cn } from "@/lib/utils";

const SECTION_IDS = nav.map((item) => item.id);

export function Chrome() {
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const active = useActiveSection(SECTION_IDS);
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.3 });

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(latest > 40);
    setHidden(latest > previous && latest > 220 && !menuOpen);
  });

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = (id: string) => {
    setMenuOpen(false);
    window.setTimeout(() => scrollToSection(id), menuOpen ? 380 : 0);
  };

  return (
    <>
      <motion.header
        className={cn(
          "fixed inset-x-0 top-0 z-[200] transition-colors duration-500",
          scrolled && !menuOpen && "bg-void/70 backdrop-blur-xl",
        )}
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="u-container flex h-[72px] items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => go("index")}
            data-cursor="hover"
            className="group flex items-center gap-3 text-bone"
            aria-label="Back to top"
          >
            <Monogram className="h-5 transition-colors duration-500 group-hover:text-signal" />
            <span className="u-mono hidden text-dim sm:inline">Pariansh Mahajan</span>
          </button>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Sections">
            {nav.slice(1).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => go(item.id)}
                data-cursor="hover"
                className={cn(
                  "group relative rounded-full px-3.5 py-2 text-[13px] transition-colors duration-300",
                  active === item.id ? "text-bone" : "text-dim hover:text-bone",
                )}
              >
                {active === item.id ? (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full border border-edge bg-raise"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span className="relative z-10 flex items-center gap-1.5">
                  <span className="u-mono text-[9px] opacity-50">{item.num}</span>
                  {item.label}
                </span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={profile.resume}
              target="_blank"
              rel="noreferrer noopener"
              data-cursor="label"
              data-cursor-label="PDF"
              className="hidden items-center gap-1.5 rounded-full border border-edge px-4 py-2 text-[13px] text-bone transition-colors duration-300 hover:border-signal hover:text-signal sm:inline-flex"
            >
              Résumé
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              data-cursor="hover"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="grid h-10 w-10 place-items-center rounded-full border border-edge text-bone transition-colors duration-300 hover:border-signal hover:text-signal lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <motion.div className="h-px origin-left bg-signal" style={{ scaleX: progress }} />
      </motion.header>

      <AnimatePresence>{menuOpen ? <MobileMenu active={active} onNavigate={go} /> : null}</AnimatePresence>

      <StatusBar />
    </>
  );
}

function MobileMenu({ active, onNavigate }: { active: string; onNavigate: (id: string) => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[190] flex flex-col bg-void pt-[72px] lg:hidden"
      initial={{ clipPath: "inset(0 0 100% 0)" }}
      animate={{ clipPath: "inset(0 0 0% 0)" }}
      exit={{ clipPath: "inset(0 0 100% 0)" }}
      transition={{ duration: 0.65, ease: [0.83, 0, 0.17, 1] }}
    >
      <nav className="u-container flex flex-1 flex-col justify-center gap-1" aria-label="Sections">
        {nav.map((item, index) => (
          <motion.button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 + index * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="group flex items-baseline gap-4 border-b border-edge/60 py-4 text-left"
          >
            <span className="u-mono text-signal">{item.num}</span>
            <span
              className={cn(
                "u-display text-4xl transition-colors duration-300 sm:text-5xl",
                active === item.id ? "text-signal" : "text-bone",
              )}
            >
              {item.label}
            </span>
          </motion.button>
        ))}
      </nav>

      <motion.div
        className="u-container flex flex-wrap items-center gap-x-6 gap-y-2 pb-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        {socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noreferrer noopener"
            className="u-mono text-dim transition-colors hover:text-signal"
          >
            {social.label}
          </a>
        ))}
      </motion.div>
    </motion.div>
  );
}

/** Persistent HUD. Held back until the hero is behind you so it never fights the ticker. */
function StatusBar() {
  const time = useLocalTime(profile.timezone);
  const [shown, setShown] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setShown(latest > window.innerHeight * 0.8);
  });

  return (
    <motion.div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[150] hidden md:block"
      initial={false}
      animate={{ opacity: shown ? 1 : 0, y: shown ? 0 : 14 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      aria-hidden={!shown}
    >
      <div className="u-container flex items-end justify-between pb-5">
        <div className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-edge bg-void/60 px-3.5 py-2 backdrop-blur-md">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-70" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-signal" />
          </span>
          <span className="u-mono text-ash">{profile.availability}</span>
        </div>
        <div className="pointer-events-auto rounded-full border border-edge bg-void/60 px-3.5 py-2 backdrop-blur-md">
          <span className="u-mono text-dim">
            IST <span className="text-bone tabular-nums">{time ?? "--:--:--"}</span>
          </span>
        </div>
      </div>
    </motion.div>
  );
}
