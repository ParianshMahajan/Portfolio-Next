"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { profile } from "@/data/site";

const IntroContext = createContext<{ ready: boolean }>({ ready: false });

/** Lets any section wait for the intro curtain before playing its own entrance. */
export const useIntro = () => useContext(IntroContext);

const COLUMNS = 6;
const DURATION = 1250;

export function IntroProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [ready, setReady] = useState(false);

  // Deliberately mount-only. Reading the media query inside means the effect
  // never re-runs when `prefers-reduced-motion` resolves, which would otherwise
  // cancel the in-flight rAF and strand the curtain on screen forever.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Escape hatch for previews, screenshots and automated checks.
    const skipped = new URLSearchParams(window.location.search).get("intro") === "off";

    if (reduce || skipped) {
      setProgress(100);
      setLoading(false);
      setReady(true);
      return;
    }

    document.body.style.overflow = "hidden";
    const start = performance.now();
    let frame = 0;
    let exitTimer = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION);
      // ease-out-expo so the counter sprints then settles
      const eased = t === 1 ? 1 : 1 - Math.pow(2, -9 * t);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setLoading(false);
        document.body.style.overflow = "";
        exitTimer = window.setTimeout(() => setReady(true), 420);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(exitTimer);
      document.body.style.overflow = "";
    };
  }, []);

  const value = useMemo(() => ({ ready }), [ready]);

  return (
    <IntroContext.Provider value={value}>
      <AnimatePresence>{loading ? <Curtain progress={progress} /> : null}</AnimatePresence>
      {children}
    </IntroContext.Provider>
  );
}

function Curtain({ progress }: { progress: number }) {
  const words = profile.name.split(" ");

  return (
    <motion.div
      key="curtain"
      className="fixed inset-0 z-[500] flex flex-col justify-between overflow-hidden bg-void px-5 py-6 md:px-10 md:py-10"
      exit={{ transition: { staggerChildren: 0.04 } }}
    >
      {/* Shutter slabs that lift away on exit */}
      <motion.div aria-hidden className="absolute inset-0 flex" exit={{ transition: { staggerChildren: 0.05 } }}>
        {Array.from({ length: COLUMNS }).map((_, i) => (
          <motion.span
            key={i}
            className="h-full flex-1 bg-void"
            initial={{ scaleY: 1 }}
            exit={{ scaleY: 0, transition: { duration: 0.75, ease: [0.83, 0, 0.17, 1], delay: i * 0.045 } }}
            style={{ transformOrigin: "top" }}
          />
        ))}
      </motion.div>

      <motion.div
        className="relative z-10 flex items-start justify-between"
        exit={{ opacity: 0, y: -12, transition: { duration: 0.35 } }}
      >
        <span className="u-mono text-dim">Portfolio — 2026</span>
        <span className="u-mono hidden text-dim sm:inline">{profile.location}</span>
      </motion.div>

      <motion.div
        className="relative z-10 flex flex-col gap-6"
        exit={{ opacity: 0, y: -20, transition: { duration: 0.4 } }}
      >
        <h1 className="u-display u-fluid-section text-bone">
          {words.map((word, wi) => (
            <span key={word} className="u-mask-line">
              <motion.span
                className="inline-block"
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.08 + wi * 0.09 }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="flex items-end justify-between gap-6">
          <div className="relative h-px w-full max-w-xl bg-edge">
            <span
              className="absolute inset-y-0 left-0 bg-signal transition-none"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="u-display text-3xl tabular-nums text-bone md:text-5xl">
            {String(progress).padStart(3, "0")}
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}
