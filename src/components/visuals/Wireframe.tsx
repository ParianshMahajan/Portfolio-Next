"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { useFinePointer, useReducedMotion } from "@/hooks/useMediaFlags";
import { scrollToSection } from "@/components/layout/SmoothScroll";

/**
 * The mark set into the name: an icosahedron rendered as live wireframe.
 *
 * Vertices and edges are derived from the golden ratio at module load, then
 * projected every frame with a real rotation matrix and a perspective divide.
 * Depth drives edge opacity and vertex size, so the solid genuinely reads as
 * three dimensional rather than as a spinning flat drawing. The pointer tilts
 * it, and clicking it moves down the page.
 *
 * Attributes are written straight to the DOM in the rAF loop rather than
 * through React state, so a 60fps animation costs zero re-renders. The frame
 * rendered on the server is the same deterministic t=0 frame the client starts
 * from, rounded, so hydration matches exactly.
 */

const PHI = (1 + Math.sqrt(5)) / 2;
const NORM = Math.sqrt(1 + PHI * PHI);

const VERTICES: [number, number, number][] = [
  [0, 1, PHI], [0, -1, PHI], [0, 1, -PHI], [0, -1, -PHI],
  [1, PHI, 0], [-1, PHI, 0], [1, -PHI, 0], [-1, -PHI, 0],
  [PHI, 0, 1], [-PHI, 0, 1], [PHI, 0, -1], [-PHI, 0, -1],
].map(([x, y, z]) => [x / NORM, y / NORM, z / NORM] as [number, number, number]);

/** Every pair at the icosahedron's edge length. */
const EDGES: [number, number][] = (() => {
  const out: [number, number][] = [];
  const target = (2 / NORM) ** 2;
  for (let i = 0; i < VERTICES.length; i++) {
    for (let j = i + 1; j < VERTICES.length; j++) {
      const [ax, ay, az] = VERTICES[i];
      const [bx, by, bz] = VERTICES[j];
      const d = (ax - bx) ** 2 + (ay - by) ** 2 + (az - bz) ** 2;
      if (Math.abs(d - target) < 1e-6) out.push([i, j]);
    }
  }
  return out;
})();

const R = 34;
const C = 50;
const r2 = (n: number) => Math.round(n * 100) / 100;

function project(rx: number, ry: number) {
  const cosX = Math.cos(rx), sinX = Math.sin(rx);
  const cosY = Math.cos(ry), sinY = Math.sin(ry);
  return VERTICES.map(([x, y, z]) => {
    const x1 = x * cosY + z * sinY;
    const z1 = -x * sinY + z * cosY;
    const y1 = y * cosX - z1 * sinX;
    const z2 = y * sinX + z1 * cosX;
    const scale = 1.9 / (2.5 - z2); // perspective divide
    return { x: C + x1 * R * scale, y: C + y1 * R * scale, z: z2 };
  });
}

const INITIAL = project(0.42, 0.68);

export function Wireframe({ play }: { play: boolean }) {
  const rootRef = useRef<SVGSVGElement>(null);
  const lineRefs = useRef<(SVGLineElement | null)[]>([]);
  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);
  const reduced = useReducedMotion();
  const fine = useFinePointer();
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (reduced) return;

    const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
    let frame = 0;
    let running = true;

    const onMove = (event: PointerEvent) => {
      if (!fine) return;
      tilt.tx = (event.clientY / window.innerHeight - 0.5) * 1.1;
      tilt.ty = (event.clientX / window.innerWidth - 0.5) * 1.3;
    };

    const draw = (time: number) => {
      frame = requestAnimationFrame(draw);
      if (!running) return;

      tilt.x += (tilt.tx - tilt.x) * 0.06;
      tilt.y += (tilt.ty - tilt.y) * 0.06;

      const t = time * 0.00034;
      const points = project(0.42 + t * 0.72 + tilt.x, 0.68 + t + tilt.y);

      for (let i = 0; i < EDGES.length; i++) {
        const line = lineRefs.current[i];
        if (!line) continue;
        const a = points[EDGES[i][0]];
        const b = points[EDGES[i][1]];
        const depth = (a.z + b.z) / 2;
        line.setAttribute("x1", String(r2(a.x)));
        line.setAttribute("y1", String(r2(a.y)));
        line.setAttribute("x2", String(r2(b.x)));
        line.setAttribute("y2", String(r2(b.y)));
        line.setAttribute("opacity", String(r2(0.18 + (depth + 1) * 0.34)));
        line.setAttribute("stroke-width", String(r2(0.5 + (depth + 1) * 0.5)));
      }

      for (let i = 0; i < points.length; i++) {
        const dot = dotRefs.current[i];
        if (!dot) continue;
        const p = points[i];
        dot.setAttribute("cx", String(r2(p.x)));
        dot.setAttribute("cy", String(r2(p.y)));
        dot.setAttribute("r", String(r2(1 + (p.z + 1) * 1.15)));
        dot.setAttribute("opacity", String(r2(0.3 + (p.z + 1) * 0.35)));
      }
    };

    frame = requestAnimationFrame(draw);
    window.addEventListener("pointermove", onMove, { passive: true });

    const observer = new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting;
    });
    if (rootRef.current) observer.observe(rootRef.current);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      observer.disconnect();
    };
  }, [reduced, fine]);

  return (
    <motion.button
      type="button"
      onClick={() => scrollToSection("about")}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      aria-label="Scroll to about"
      data-cursor="hover"
      className="relative mr-[0.04em] inline-block h-[0.92em] w-[0.92em] shrink-0 self-center"
      initial={reduced ? undefined : { scale: 0, opacity: 0, rotate: -60 }}
      animate={reduced ? undefined : play ? { scale: 1, opacity: 1, rotate: 0 } : { scale: 0, opacity: 0 }}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.38 }}
    >
      <span
        aria-hidden
        className="absolute inset-[-22%] rounded-full bg-signal/25 blur-2xl transition-opacity duration-700"
        style={{ opacity: hovered ? 1 : 0.55 }}
      />
      <svg ref={rootRef} viewBox="0 0 100 100" className="relative h-full w-full overflow-visible" aria-hidden>
        {EDGES.map(([a, b], i) => (
          <line
            key={i}
            ref={(node) => {
              lineRefs.current[i] = node;
            }}
            x1={r2(INITIAL[a].x)}
            y1={r2(INITIAL[a].y)}
            x2={r2(INITIAL[b].x)}
            y2={r2(INITIAL[b].y)}
            stroke="var(--color-signal)"
            strokeWidth="0.9"
            strokeLinecap="round"
            opacity="0.5"
          />
        ))}
        {INITIAL.map((p, i) => (
          <circle
            key={i}
            ref={(node) => {
              dotRefs.current[i] = node;
            }}
            cx={r2(p.x)}
            cy={r2(p.y)}
            r="1.6"
            fill="var(--color-bone)"
            opacity="0.6"
          />
        ))}
      </svg>
    </motion.button>
  );
}
