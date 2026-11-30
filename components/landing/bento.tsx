"use client";

import { memo, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle, Lightning, WarningCircle } from "@phosphor-icons/react";

const spring = { type: "spring", stiffness: 100, damping: 20 } as const;

function useTick(ms: number) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), ms);
    return () => clearInterval(id);
  }, [ms]);
  return tick;
}

/* Readiness Gap: checklist re-prioritising itself. */
const GAPS = [
  { label: "Add monthly users for 3 months", pts: 12 },
  { label: "Attach revenue proof", pts: 8 },
  { label: "Add a live link", pts: 6 },
  { label: "Explain who pays and how much", pts: 5 },
];

export const GapList = memo(function GapList() {
  const tick = useTick(2600);
  const order = GAPS.map((_, i) => GAPS[(i + tick) % GAPS.length]);
  return (
    <ul className="space-y-2">
      {order.map((g, i) => (
        <motion.li
          key={g.label}
          layout
          transition={spring}
          className={`flex items-center justify-between rounded-2xl px-4 py-3 text-sm ${i === 0 ? "bg-accent-700 text-zinc-50" : "bg-zinc-50 text-zinc-700"}`}
        >
          <span>{g.label}</span>
          <span className={`font-mono text-xs ${i === 0 ? "text-accent-100" : "text-zinc-400"}`}>+{g.pts}</span>
        </motion.li>
      ))}
    </ul>
  );
});

/* Deep Check: evidence lines highlight, then a flag floats in. */
const LINES = ["Stage: Earning revenue", "Revenue, last 3 months: Not provided", "Live link: returns 200", "Hackathon: Finalist, certificate attached"];

export const DeepCheckFocus = memo(function DeepCheckFocus() {
  const tick = useTick(900);
  const step = tick % 8;
  return (
    <div className="relative">
      <ul className="space-y-2.5 font-mono text-[12px] text-zinc-500">
        {LINES.map((l, i) => (
          <li
            key={l}
            className={`rounded-lg px-2.5 py-1.5 transition-colors duration-500 ${step === i ? "bg-accent-50 text-zinc-900" : ""} ${i === 1 && step >= 4 ? "bg-amber-50 text-amber-900" : ""}`}
          >
            {l}
          </li>
        ))}
      </ul>
      <AnimatePresence>
        {step >= 4 && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6 }}
            transition={{ type: "spring", stiffness: 260, damping: 16 }}
            className="mt-4 flex items-start gap-2 rounded-2xl bg-white p-3 text-xs text-zinc-700 ring-1 ring-zinc-200 shadow-[0_12px_24px_-16px_rgba(24,24,27,0.35)]"
          >
            <WarningCircle size={16} weight="fill" className="mt-px shrink-0 text-amber-600" />
            <span>
              <b className="font-medium text-zinc-900">Needs verification · High.</b> Stage says earning, but no revenue is
              listed.
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

/* Credits: five free checks drain, then the paywall chip appears. */
export const CreditMeter = memo(function CreditMeter() {
  const tick = useTick(1100);
  const left = 5 - (tick % 8 > 5 ? 5 : tick % 8);
  return (
    <div className="flex h-full flex-col justify-between gap-6">
      <div>
        <p className="font-mono text-4xl font-medium tracking-tight">{left}</p>
        <p className="mt-1 text-xs text-zinc-500">AI checks left</p>
      </div>
      <div className="flex gap-1.5">
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.span
            key={i}
            animate={{ scaleY: i < left ? 1 : 0.35, opacity: i < left ? 1 : 0.3 }}
            transition={spring}
            className="h-8 flex-1 origin-bottom rounded-full bg-accent-500"
          />
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.p
          key={left === 0 ? "pay" : "free"}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          className="text-xs text-zinc-500"
        >
          {left === 0 ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-accent-700 px-2.5 py-1 text-zinc-50">
              <Lightning size={12} weight="fill" /> Go Premium
            </span>
          ) : (
            "Search never uses a credit."
          )}
        </motion.p>
      </AnimatePresence>
    </div>
  );
});

/* Traction stream: endless strip of metric chips. */
const STREAM = [
  ["DokanKhata", "1,247 users", "+55.3%"],
  ["Shohoj Clinic", "2,871 MAU", "+19.4%"],
  ["Porashona Pod", "BDT 36,250", "+29.9%"],
  ["TantShilpo", "736 users", "+28.9%"],
  ["KrishiRadar", "Prototype", "Bogura"],
  ["GhatLink", "Demo only", "Barishal"],
];

export const MetricStream = memo(function MetricStream() {
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <div className="flex w-max animate-marquee gap-3 hover:[animation-play-state:paused]">
        {[...STREAM, ...STREAM].map(([name, a, b], i) => (
          <div key={i} className="w-48 shrink-0 rounded-2xl bg-zinc-50 p-4 ring-1 ring-zinc-200/60">
            <p className="text-sm font-medium text-zinc-900">{name}</p>
            <p className="mt-3 font-mono text-lg tracking-tight text-zinc-800">{a}</p>
            <p className="font-mono text-xs text-accent-600">{b}</p>
          </div>
        ))}
      </div>
    </div>
  );
});

/* Connections: breathing presence dots and an accepted-request toast. */
const PEOPLE = [
  ["Nabila Haque", "Meghna Angels"],
  ["Tanvir Rezwan", "Padma Seed Circle"],
  ["Ishrat Kabir", "Jamuna Ventures"],
];

export const ConnectionPing = memo(function ConnectionPing() {
  const tick = useTick(1000);
  const show = tick % 6 >= 2 && tick % 6 < 5;
  return (
    <div className="relative">
      <ul className="divide-y divide-zinc-100">
        {PEOPLE.map(([name, org], i) => (
          <li key={name} className="flex items-center gap-3 py-2.5">
            <span className="grid size-8 place-items-center rounded-full bg-zinc-100 text-[11px] font-medium text-zinc-600">
              {name.split(" ").map((w) => w[0]).join("")}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm text-zinc-900">{name}</span>
              <span className="block truncate text-xs text-zinc-500">{org}</span>
            </span>
            {i < 2 && (
              <span className="relative size-2">
                <span className="absolute inset-0 animate-breathe rounded-full bg-accent-500" />
                <span className="absolute inset-0 rounded-full bg-accent-500" />
              </span>
            )}
          </li>
        ))}
      </ul>
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 320, damping: 14 }}
            className="absolute inset-x-0 -bottom-2 flex items-center gap-2 rounded-2xl bg-accent-700 px-3.5 py-2.5 text-xs text-zinc-50 shadow-xl"
          >
            <CheckCircle size={16} weight="fill" className="text-accent-500" />
            Nabila accepted your connection
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});
