"use client";

import { useRef } from "react";
import clsx from "clsx";

type Part = { text: string; className?: string };

// Letters near the cursor lift and grow, falling off with distance, so moving across the line sends a ripple
// through it (Componentry's text-repel idea). Transforms are written straight to the DOM; no re-renders.
export function RippleText({ parts, radius = 120, lift = 14 }: { parts: Part[]; radius?: number; lift?: number }) {
  const root = useRef<HTMLSpanElement>(null);
  const frame = useRef(0);

  function onMove(e: React.PointerEvent) {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const { clientX: x, clientY: y } = e;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      root.current?.querySelectorAll<HTMLSpanElement>("[data-l]").forEach((el) => {
        const r = el.getBoundingClientRect();
        const d = Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2));
        const t = Math.max(0, 1 - d / radius);
        const ease = t * t * (3 - 2 * t); // smoothstep falloff
        el.style.transform = ease ? `translateY(${-lift * ease}px) scale(${1 + 0.12 * ease})` : "";
      });
    });
  }

  function reset() {
    cancelAnimationFrame(frame.current);
    root.current?.querySelectorAll<HTMLSpanElement>("[data-l]").forEach((el) => (el.style.transform = ""));
  }

  return (
    <span ref={root} onPointerMove={onMove} onPointerLeave={reset} aria-hidden>
      {parts.map((p, pi) =>
        p.text.split(/(\s+)/).map((word, wi) =>
          /^\s+$/.test(word) ? (
            <span key={`${pi}-${wi}`}>{word}</span>
          ) : (
            // Words stay unbreakable so lines wrap between words, not letters.
            <span key={`${pi}-${wi}`} className={clsx("inline-block whitespace-nowrap", p.className)}>
              {[...word].map((ch, ci) => (
                <span key={ci} data-l className="inline-block origin-bottom transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]">
                  {ch}
                </span>
              ))}
            </span>
          ),
        ),
      )}
    </span>
  );
}
