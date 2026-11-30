"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import clsx from "clsx";

type Tab = { id: string; label: string; content: React.ReactNode };

// Reference-style underline tabs. Panels are server-rendered and passed in; only the active one is shown.
export function DetailTabs({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(tabs[0].id);
  const base = useId();
  const current = tabs.find((t) => t.id === active) ?? tabs[0];

  function onKey(e: React.KeyboardEvent, i: number) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
    setActive(next.id);
    document.getElementById(`${base}-tab-${next.id}`)?.focus();
  }

  return (
    <div>
      <div role="tablist" aria-label="Project sections" className="flex gap-1 overflow-x-auto overflow-y-hidden border-b border-zinc-200 [scrollbar-width:none]">
        {tabs.map((t, i) => (
          <button
            key={t.id}
            id={`${base}-tab-${t.id}`}
            type="button"
            role="tab"
            aria-selected={t.id === active}
            aria-controls={`${base}-panel`}
            tabIndex={t.id === active ? 0 : -1}
            onClick={() => setActive(t.id)}
            onKeyDown={(e) => onKey(e, i)}
            className={clsx("relative px-4 pt-2 pb-3 text-sm font-medium whitespace-nowrap transition-colors", t.id === active ? "text-zinc-950" : "text-zinc-500 hover:text-zinc-900")}
          >
            {t.label}
            {t.id === active && <motion.span layoutId={`${base}-underline`} transition={{ type: "spring", stiffness: 420, damping: 34 }} className="absolute inset-x-2 bottom-0 h-0.5 rounded-full bg-accent-600" />}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={current.id}
          id={`${base}-panel`}
          role="tabpanel"
          aria-labelledby={`${base}-tab-${current.id}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22 }}
          className="pt-8"
        >
          {current.content}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
