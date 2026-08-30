"use client";

import { useEffect, useState } from "react";

function useMatchMedia(query: string, initial = false) {
  const [matches, setMatches] = useState(initial);

  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [query]);

  return matches;
}

/** True once the component has mounted on the client. Guards SSR-unsafe UI. */
export function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

/** Respects the OS "reduce motion" setting. Defaults to false so SSR markup matches. */
export function useReducedMotion() {
  return useMatchMedia("(prefers-reduced-motion: reduce)");
}

/** Fine pointer (mouse/trackpad) with enough width — gates the custom cursor. */
export function useFinePointer() {
  return useMatchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)");
}

export function useIsDesktop() {
  return useMatchMedia("(min-width: 1024px)");
}
