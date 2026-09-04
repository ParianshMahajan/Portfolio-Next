"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { useReducedMotion } from "@/hooks/useMediaFlags";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/**
 * Lenis smooth scroll, driven by rAF. Disabled entirely under reduced motion so
 * the browser's native scrolling (and any assistive tech that relies on it) stays intact.
 */
export function SmoothScroll() {
  const reduced = useReducedMotion();
  const pathname = usePathname();

  useEffect(() => {
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
      // Anything marked data-lenis-prevent keeps its own native scroll, which is
      // what lets the project sidebar scroll instead of moving the page.
      //
      // Pinch zoom bails out for the same reason. While the page is zoomed the
      // browser pans the visual viewport on a wheel; Lenis knows nothing about
      // that and scrolls the document as well, so the page travels twice as far
      // as the gesture asked for and fights the zoom. Returning true here is the
      // one path out of the handler that does not preventDefault, so the browser
      // gets the gesture back intact. (lenis.stop() would swallow it instead and
      // leave the zoomed page unscrollable.)
      prevent: (node) =>
        (window.visualViewport?.scale ?? 1) > 1 || (node.hasAttribute?.("data-lenis-prevent") ?? false),
    });

    window.__lenis = lenis;
    // The intro may already be holding the page still when Lenis comes up.
    if (document.documentElement.getAttribute("data-intro") === "active") lenis.stop();

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      delete window.__lenis;
    };
  }, [reduced]);

  // Every navigation starts at the top. Without this the browser restores the
  // previous scroll position and a fresh page opens already scrolled down.
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    window.__lenis?.stop();
    window.scrollTo(0, 0);
    window.__lenis?.scrollTo(0, { immediate: true });
    window.__lenis?.start();
  }, [pathname]);

  return null;
}

export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  if (window.__lenis) {
    window.__lenis.scrollTo(target, { offset: 0, duration: 1.2 });
  } else {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
