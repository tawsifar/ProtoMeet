"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";

// Scroll-linked reveal: a progress line fills down the left while each item's number pops and its text slides in.
export function ProblemList({ items }: { items: string[][] }) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  return (
    <ol ref={ref} className="relative space-y-2 pl-14">
      <span aria-hidden className="absolute top-2 bottom-2 left-[1.15rem] w-0.5 rounded-full bg-zinc-200" />
      <motion.span aria-hidden style={{ scaleY: fill }} className="absolute top-2 bottom-2 left-[1.15rem] w-0.5 origin-top rounded-full bg-accent-300" />
      {items.map(([title, body], i) => (
        <motion.li
          key={title}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-25% 0px -25% 0px" }}
          transition={{ type: "spring", stiffness: 90, damping: 18 }}
          className="relative rounded-2xl py-6 pr-2"
        >
          <motion.span
            initial={{ scale: 0.4, backgroundColor: "#ffffff", color: "#9f9a8e" }}
            whileInView={{ scale: 1, backgroundColor: "#ecf5f0", color: "#1b5a3f" }}
            viewport={{ once: true, margin: "-25% 0px -25% 0px" }}
            transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
            className="absolute top-6 -left-14 grid size-10 place-items-center rounded-full font-mono text-sm font-semibold ring-1 ring-accent-200 outline-4 outline-zinc-50"
          >
            0{i + 1}
          </motion.span>
          <h3 className="text-lg font-semibold tracking-tight text-zinc-950">{title}</h3>
          <p className="mt-2 max-w-[56ch] leading-relaxed text-zinc-600">{body}</p>
        </motion.li>
      ))}
    </ol>
  );
}
