"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useFinePointer, useReducedMotion } from "@/hooks/useMediaFlags";

/**
 * Custom cursor: a hard dot that tracks 1:1 and a ring that lags behind it.
 *
 * Both blend with `mix-blend-mode: difference`, so the cursor inverts whatever
 * it passes over: white on the dark ground, dark over the bone panels and
 * screenshots. Carried over from the previous site, which did the same thing.
 *
 * The two layers are rendered as siblings with no positioned wrapper on
 * purpose. A wrapper with a z-index would form a stacking context and the blend
 * would only see the cursor itself rather than the page behind it.
 */
export function Cursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const enabled = fine && !reduced;

  const [hovering, setHovering] = useState(false);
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
      const target = event.target as HTMLElement | null;
      // Over a document you actually read, the OS cursor is the useful one: an
      // I-beam tells you the text is selectable, a hand that a link is live.
      // The dot stands down there rather than competing with it.
      setVisible(!target?.closest('[data-cursor="native"]'));
      setHovering(Boolean(target?.closest('[data-cursor="hover"], a, button, input')));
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

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[998] hidden rounded-full border border-white/70 mix-blend-difference lg:block"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: hovering ? 56 : 30,
          height: hovering ? 56 : 30,
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.85 : 1,
        }}
        transition={{ type: "spring", stiffness: 420, damping: 32, mass: 0.6 }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[999] hidden h-2 w-2 rounded-full bg-white mix-blend-difference lg:block"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
        animate={{ opacity: visible ? 1 : 0, scale: hovering ? 0.45 : 1 }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}
