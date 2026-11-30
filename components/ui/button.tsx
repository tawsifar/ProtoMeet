"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { ArrowRight } from "@phosphor-icons/react";
import clsx from "clsx";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  arrow?: boolean;
  magnetic?: boolean;
  className?: string;
};

const variants = {
  primary:
    "bg-accent-700 text-zinc-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_10px_24px_-12px_rgba(24,24,27,0.55)] hover:bg-accent-800",
  secondary:
    "bg-white text-zinc-900 ring-1 ring-zinc-200 shadow-[0_8px_20px_-14px_rgba(24,24,27,0.35)] hover:ring-zinc-300",
  ghost: "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950",
};

const sizes = { md: "h-10 px-4 text-sm", lg: "h-12 px-6 text-[15px]" };

const spring = { stiffness: 220, damping: 18, mass: 0.6 };

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  arrow = false,
  magnetic = false,
  className,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  // Motion values live outside React state, so pointer moves never re-render.
  const x = useSpring(useMotionValue(0), spring);
  const y = useSpring(useMotionValue(0), spring);

  function onMove(e: React.PointerEvent) {
    if (!magnetic || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div ref={ref} style={{ x, y }} onPointerMove={onMove} onPointerLeave={reset} className="inline-flex">
      <Link
        href={href}
        className={clsx(
          "group inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight",
          "transition-[background-color,box-shadow,color,transform] duration-300 ease-out-expo active:scale-[0.97]",
          variants[variant],
          sizes[size],
          className,
        )}
      >
        {children}
        {arrow && (
          <span className="relative -mr-1 grid size-6 place-items-center overflow-hidden rounded-full bg-white/10">
            <ArrowRight
              size={14}
              weight="bold"
              className="transition-transform duration-500 ease-out-expo group-hover:translate-x-5"
            />
            <ArrowRight
              size={14}
              weight="bold"
              className="absolute -translate-x-5 transition-transform duration-500 ease-out-expo group-hover:translate-x-0"
            />
          </span>
        )}
      </Link>
    </motion.div>
  );
}
