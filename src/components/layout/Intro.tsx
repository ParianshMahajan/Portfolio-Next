"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { profile } from "@/data/site";
import { DotField } from "@/components/visuals/DotField";

const IntroContext = createContext<{ ready: boolean }>({ ready: false });

/** Lets any section wait for the intro curtain before playing its own entrance. */
export const useIntro = () => useContext(IntroContext);

const DURATION = 1700;

const MANIFEST = [
  { key: "identity", value: "Pariansh Mahajan" },
  { key: "discipline", value: "Backend · Infrastructure · Full Stack" },
  { key: "latest", value: "Amazon, Payments" },
  { key: "index", value: "25 projects" },
];

export function IntroProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);
  const [ready, setReady] = useState(false);

  // Deliberately mount-only. Reading the media query inside means the effect
  // never re-runs when `prefers-reduced-motion` resolves, which would otherwise
  // cancel the in-flight rAF and strand the curtain on screen forever.
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Escape hatch for previews, screenshots and automated checks.
    const skipped =
      window.location.pathname !== "/" ||
      new URLSearchParams(window.location.search).get("intro") === "off";

    if (reduce || skipped) {
      setProgress(100);
      setLoading(false);
      setReady(true);
      return;
    }

    const root = document.documentElement;
    root.setAttribute("data-intro", "active");
    window.scrollTo(0, 0);
    window.__lenis?.stop();

    // Keys scroll too, and the CSS lock does not cover them.
    const SCROLL_KEYS = new Set([
      " ", "PageDown", "PageUp", "End", "Home", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight",
    ]);
    const blockKeys = (event: KeyboardEvent) => {
      if (SCROLL_KEYS.has(event.key)) event.preventDefault();
    };
    window.addEventListener("keydown", blockKeys, { passive: false });

    // overflow:hidden does not stop a programmatic scroll, and neither does it
    // stop a hash jump or the browser restoring a position. Pin it back.
    const pin = () => {
      if (window.scrollY !== 0) window.scrollTo(0, 0);
    };
    window.addEventListener("scroll", pin, { passive: true });

    const release = () => {
      root.removeAttribute("data-intro");
      window.removeEventListener("keydown", blockKeys);
      window.removeEventListener("scroll", pin);
      window.scrollTo(0, 0);
      // Start before seeking: a stopped Lenis ignores scrollTo and would snap
      // back to whatever target it was holding.
      window.__lenis?.start();
      window.__lenis?.scrollTo(0, { immediate: true, force: true });
    };

    const start = performance.now();
    let frame = 0;
    let exitTimer = 0;

    const tick = (now: number) => {
      // Linear, so the number matches the bar and the wait feels honest.
      const t = Math.min(1, (now - start) / DURATION);
      setProgress(Math.round(t * 100));
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setLoading(false);
        release();
        exitTimer = window.setTimeout(() => setReady(true), 380);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(exitTimer);
      release();
    };
  }, []);

  const value = useMemo(() => ({ ready }), [ready]);
  void pathname;

  return (
    <IntroContext.Provider value={value}>
      <AnimatePresence>{loading ? <Curtain progress={progress} /> : null}</AnimatePresence>
      {children}
    </IntroContext.Provider>
  );
}

function Curtain({ progress }: { progress: number }) {
  const revealed = Math.min(MANIFEST.length, Math.floor((progress / 100) * (MANIFEST.length + 0.6)));

  return (
    <motion.div
      key="curtain"
      className="fixed inset-0 z-[500] overflow-hidden bg-void"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: [0.83, 0, 0.17, 1] }}
    >
      <div className="absolute inset-0 opacity-40">
        <DotField className="h-full w-full" />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_50%,transparent_0%,var(--color-void)_100%)]" />

      <motion.div
        className="relative flex h-full flex-col justify-between px-5 py-6 md:px-10 md:py-9"
        exit={{ opacity: 0, transition: { duration: 0.3 } }}
      >
        <div className="flex items-start justify-between">
          <span className="u-mono text-dim">Portfolio, 2026</span>
          <span className="u-mono hidden text-dim sm:inline">{profile.location}</span>
        </div>

        {/* Manifest lines tick in as the bar fills, so the wait has content */}
        <div className="mx-auto w-full max-w-3xl">
          <ul className="space-y-2.5">
            {MANIFEST.map((row, i) => (
              <li
                key={row.key}
                className="flex items-baseline justify-between gap-6 border-b border-edge/60 pb-2.5 transition-opacity duration-500"
                style={{ opacity: i < revealed ? 1 : 0.12 }}
              >
                <span className="u-mono text-dim">{row.key}</span>
                <span className="truncate text-right text-[13px] text-bone md:text-sm">{row.value}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <div className="mb-5 flex items-end justify-between gap-6">
            <h1 className="u-display text-[clamp(2rem,7vw,4.5rem)] text-bone">
              <span className="u-mask-line">
                <motion.span
                  className="inline-block"
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
                >
                  Pariansh Mahajan
                </motion.span>
              </span>
            </h1>
            <span className="u-display shrink-0 text-2xl tabular-nums text-signal md:text-4xl">
              {String(progress).padStart(3, "0")}
            </span>
          </div>

          <div className="relative h-px w-full bg-edge">
            <span className="absolute inset-y-0 left-0 bg-signal" style={{ width: `${progress}%` }} />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
