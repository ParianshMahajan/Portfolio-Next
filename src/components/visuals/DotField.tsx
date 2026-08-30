"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useMediaFlags";

const SPACING = 24;
const RADIUS = 190;
const ALPHA_STEPS = 18;
const HEAT_STEPS = 12;

/**
 * The hero's interactive substrate: a matrix of cells breathing on a slow sine
 * wave, displaced and lit toward the accent colour by the pointer.
 *
 * Kept on a 2D canvas rather than WebGL — a few thousand fillRects with a
 * precomputed colour LUT costs far less than a shader pipeline, and it degrades
 * to a single static frame under reduced motion.
 */
export function DotField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let cols = 0;
    let rows = 0;
    let offsetX = 0;
    let offsetY = 0;
    let dpr = 1;

    // Colour lookup: [alphaStep][heatStep] -> rgba string. Built once, no per-frame allocation.
    const LUT: string[] = [];
    for (let a = 0; a < ALPHA_STEPS; a++) {
      for (let h = 0; h < HEAT_STEPS; h++) {
        const heat = h / (HEAT_STEPS - 1);
        const alpha = 0.13 + (a / (ALPHA_STEPS - 1)) * 0.26 + heat * 0.61;
        const r = Math.round(242 + (255 - 242) * heat);
        const g = Math.round(240 + (77 - 240) * heat);
        const b = Math.round(236 + (31 - 236) * heat);
        LUT[a * HEAT_STEPS + h] = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
      }
    }

    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };

    // Pre-rendered pointer glow — drawn once, blitted per frame instead of
    // rebuilding a radial gradient on every draw.
    const glow = document.createElement("canvas");
    const glowSize = RADIUS * 2;
    glow.width = glowSize;
    glow.height = glowSize;
    const glowCtx = glow.getContext("2d");
    if (glowCtx) {
      const gradient = glowCtx.createRadialGradient(RADIUS, RADIUS, 0, RADIUS, RADIUS, RADIUS);
      gradient.addColorStop(0, "rgba(255,77,31,0.16)");
      gradient.addColorStop(0.55, "rgba(255,77,31,0.05)");
      gradient.addColorStop(1, "rgba(255,77,31,0)");
      glowCtx.fillStyle = gradient;
      glowCtx.fillRect(0, 0, glowSize, glowSize);
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.ceil(width / SPACING) + 1;
      rows = Math.ceil(height / SPACING) + 1;
      offsetX = (width - (cols - 1) * SPACING) / 2;
      offsetY = (height - (rows - 1) * SPACING) / 2;
    };

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      pointer.x += (pointer.tx - pointer.x) * 0.12;
      pointer.y += (pointer.ty - pointer.y) * 0.12;

      const t = time * 0.00042;

      if (pointer.active) {
        ctx.drawImage(glow, pointer.x - RADIUS, pointer.y - RADIUS);
      }

      for (let row = 0; row < rows; row++) {
        const baseY = offsetY + row * SPACING;
        for (let col = 0; col < cols; col++) {
          const baseX = offsetX + col * SPACING;

          const wave = 0.5 + 0.5 * Math.sin(t + col * 0.24 + row * 0.19);
          let heat = 0;
          let x = baseX;
          let y = baseY;

          if (pointer.active) {
            const dx = baseX - pointer.x;
            const dy = baseY - pointer.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < RADIUS) {
              const falloff = 1 - dist / RADIUS;
              heat = falloff * falloff;
              const push = heat * 13;
              const inv = dist === 0 ? 0 : 1 / dist;
              x += dx * inv * push;
              y += dy * inv * push;
            }
          }

          const alphaIdx = Math.min(ALPHA_STEPS - 1, Math.max(0, (wave * (ALPHA_STEPS - 1)) | 0));
          const heatIdx = Math.min(HEAT_STEPS - 1, (heat * (HEAT_STEPS - 1)) | 0);
          ctx.fillStyle = LUT[alphaIdx * HEAT_STEPS + heatIdx];

          // Snap to whole pixels — fractional fillRects antialias into a smear
          // and the matrix loses its crispness.
          const size = heat > 0.05 ? Math.round(2 + heat * 4) : 2;
          const half = size / 2;
          ctx.fillRect(Math.round(x - half), Math.round(y - half), size, size);
        }
      }
    };

    resize();

    if (reduced) {
      drawFrame(0);
      const ro = new ResizeObserver(() => {
        resize();
        drawFrame(0);
      });
      ro.observe(canvas);
      return () => ro.disconnect();
    }

    let frame = 0;
    let running = true;

    const loop = (time: number) => {
      if (running) drawFrame(time);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.tx = event.clientX - rect.left;
      pointer.ty = event.clientY - rect.top;
      if (!pointer.active) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
        pointer.active = true;
      }
    };
    const onPointerLeave = () => {
      pointer.active = false;
    };

    // Only paint while the canvas is actually on screen.
    const io = new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting;
    });
    io.observe(canvas);

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);

    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [reduced]);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
