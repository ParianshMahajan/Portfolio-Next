"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useFinePointer, useReducedMotion } from "@/hooks/useMediaFlags";

type Mode = "default" | "hover" | "label";

/**
 * Custom cursor: a hard dot that tracks 1:1 and a soft ring that lags behind it.
 * Any element can drive it declaratively:
 *   data-cursor="hover"                → ring expands
 *   data-cursor="label" data-cursor-label="Open"  → ring fills and carries a caption
 * Only mounts for fine pointers, and stands down entirely under reduced motion.
 */
export function Cursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const enabled = fine && !reduced;

  const [mode, setMode] = useState<Mode>("default");
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 380, damping: 34, mass: 0.5 });
  const ringY = useSpring(y, { stiffness: 380, damping: 34, mass: 0.5 });

  useEffect(() => {
    const root = document.documentElement;
    if (!enabled) {
      root.removeAttribute("data-cursor");
      return;
    }
    root.setAttribute("data-cursor", "custom");
    return () => root.removeAttribute("data-cursor");
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);

      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      if (!target) {
        setMode("default");
        setLabel("");
        return;
      }
      const next = target.dataset.cursor as Mode;
      setMode(next === "label" || next === "hover" ? next : "default");
      setLabel(target.dataset.cursorLabel ?? "");
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const ringSize = mode === "label" ? 74 : mode === "hover" ? 56 : 30;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[999] hidden lg:block">
      <motion.div
        className="absolute top-0 left-0 grid place-items-center rounded-full border"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? 1 : 0,
          backgroundColor: mode === "label" ? "var(--color-signal)" : "rgba(255,77,31,0)",
          borderColor: mode === "label" ? "rgba(255,77,31,0)" : "rgba(242,240,236,0.45)",
          scale: pressed ? 0.85 : 1,
        }}
        transition={{ type: "spring", stiffness: 420, damping: 32, mass: 0.6 }}
      >
        <AnimatePresence>
          {mode === "label" && label ? (
            <motion.span
              key={label}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
              className="u-mono text-[9px] font-medium text-void"
            >
              {label}
            </motion.span>
          ) : null}
        </AnimatePresence>
      </motion.div>

      <motion.div
        className="absolute top-0 left-0 h-1.5 w-1.5 rounded-full bg-bone"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: visible && mode !== "label" ? 1 : 0, scale: mode === "hover" ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      />
    </div>
  );
}
