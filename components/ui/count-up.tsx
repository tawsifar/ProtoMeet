"use client";

import { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

// Counts from 0 to `value` the first time it scrolls into view. Writes to the DOM directly (no re-renders).
export function CountUp({ value, suffix = "", className }: { value: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    if (reduce) {
      el.textContent = `${value.toLocaleString("en-US")}${suffix}`;
      return;
    }
    const controls = animate(0, value, {
      duration: 1.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => (el.textContent = `${Math.round(v).toLocaleString("en-US")}${suffix}`),
    });
    return () => controls.stop();
  }, [inView, value, suffix, reduce]);
  return (
    <span ref={ref} className={className}>
      {/* Final value for no-JS and screen readers until the animation runs */}
      {value.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}
