"use client";

import { useEffect, useRef } from "react";

type Pixel = { x: number; y: number; color: string; size: number; max: number; phase: number };

// Componentry-style pixel canvas, kept to a small patch: pixels light up only within `radius` of the cursor,
// largest at the centre, shimmer while there and fade as it moves on. Fills its positioned parent; put
// `isolate` on the parent.
export function PixelCanvas({ colors, gap = 6, radius = 70 }: { colors: string[]; gap?: number; radius?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const host = canvas.parentElement!;
    const ctx = canvas.getContext("2d")!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let pixels: Pixel[] = [];
    let raf = 0;
    let cursor: { x: number; y: number } | null = null;

    function build() {
      const { width, height } = host.getBoundingClientRect();
      const dpr = devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pixels = [];
      for (let x = 0; x < width; x += gap)
        for (let y = 0; y < height; y += gap)
          pixels.push({ x, y, color: colors[Math.floor(Math.random() * colors.length)], size: 0, max: 1.5 + Math.random() * 1.5, phase: Math.random() * 6.3 });
    }

    function frame(t: number) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let busy = !!cursor;
      for (const p of pixels) {
        const d = cursor ? Math.hypot(p.x - cursor.x, p.y - cursor.y) : Infinity;
        const shimmer = 0.75 + 0.25 * Math.sin(t / 180 + p.phase);
        const target = d < radius ? p.max * (1 - d / radius) * shimmer : 0;
        p.size += (target - p.size) * 0.18; // ease toward the target, so the patch trails the cursor
        if (p.size < 0.05) { p.size = 0; continue; }
        busy = true;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x + (3 - p.size) / 2, p.y + (3 - p.size) / 2, p.size, p.size);
      }
      raf = busy ? requestAnimationFrame(frame) : 0;
    }

    function move(e: PointerEvent) {
      const r = host.getBoundingClientRect();
      cursor = { x: e.clientX - r.left, y: e.clientY - r.top };
      if (!raf) raf = requestAnimationFrame(frame);
    }
    function enter(e: PointerEvent) {
      build();
      move(e);
    }
    function leave() {
      cursor = null;
    }

    host.addEventListener("pointerenter", enter);
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      host.removeEventListener("pointerenter", enter);
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, [colors, gap, radius]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 -z-10 size-full rounded-[inherit]" />;
}
