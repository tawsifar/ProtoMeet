"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useSpring, useTransform, type MotionValue } from "motion/react";

// macOS-style magnetic dock (Componentry's idea): items grow and lean toward the cursor by proximity.
// The parent tracks pointer x in one MotionValue (Infinity = away), so nothing re-renders while moving.
export function DockItem({ mouseX, children, max = 1.22, distance = 140 }: { mouseX: MotionValue<number>; children: React.ReactNode; max?: number; distance?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReducedMotion();
  const dist = useTransform(mouseX, (m) => {
    const r = ref.current?.getBoundingClientRect();
    return r ? m - (r.left + r.width / 2) : Infinity;
  });
  const spring = { stiffness: 320, damping: 22, mass: 0.4 };
  const scale = useSpring(useTransform(dist, [-distance, 0, distance], [1, max, 1]), spring);
  const x = useSpring(useTransform(dist, (d) => (Math.abs(d) < distance ? d * 0.12 : 0)), spring);

  return (
    <motion.span ref={ref} style={reduce ? undefined : { scale, x }} className="inline-block origin-bottom">
      {children}
    </motion.span>
  );
}
