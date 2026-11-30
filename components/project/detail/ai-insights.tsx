"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChatTeardropText, LockSimple, MagnifyingGlass, ShieldCheck, Sparkle, UsersThree } from "@phosphor-icons/react";
import clsx from "clsx";
import type { DeepCheck, Flag, SimilarItem } from "@/lib/data";
import { demoStore, useDemo } from "@/lib/client/demo-store";
import { CreditChip, Paywall } from "@/components/ui/paywall";

type Tab = "deep" | "similar";
const TABS: { id: Tab; label: string; Icon: typeof ShieldCheck; blurb: string }[] = [
  { id: "deep", label: "Deep Check", Icon: ShieldCheck, blurb: "Missing information, claims that need verification, and possible overclaims, each with its evidence." },
  { id: "similar", label: "Similarity Check", Icon: UsersThree, blurb: "The three most similar projects, with what is the same and what is different." },
];

const SEVERITY = {
  High: "bg-rose-50 text-rose-700 ring-rose-100",
  Medium: "bg-amber-50 text-amber-800 ring-amber-100",
  Low: "bg-zinc-100 text-zinc-600 ring-zinc-200",
};

const spring = { type: "spring", stiffness: 200, damping: 24 } as const;

export function AiInsights({ slug, deepCheck, similar }: { slug: string; deepCheck: DeepCheck; similar: SimilarItem[] }) {
  const { credits, premium, unlocked } = useDemo();
  const [tab, setTab] = useState<Tab>("deep");
  const [running, setRunning] = useState(false);
  const [paywall, setPaywall] = useState(false);
  const key = `${tab}:${slug}`;
  const isOpen = unlocked.includes(key);
  const meta = TABS.find((t) => t.id === tab)!;

  function run() {
    if (!demoStore.spend(key)) return setPaywall(true);
    setRunning(true);
    setTimeout(() => setRunning(false), 1200); // simulated pipeline time
  }

  return (
    <div className="rounded-[1.25rem] border border-zinc-200/70 bg-white p-2">
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 pb-2">
        <div role="tablist" className="flex rounded-full bg-zinc-100 p-1">
          {TABS.map((t) => (
            <button
              key={t.id}
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={clsx("relative flex items-center gap-1.5 rounded-full px-4 py-2 text-sm transition-colors", tab === t.id ? "text-zinc-950" : "text-zinc-500 hover:text-zinc-800")}
            >
              {tab === t.id && <motion.span layoutId="ai-tab" transition={{ type: "spring", stiffness: 400, damping: 32 }} className="absolute inset-0 rounded-full bg-white shadow-[0_2px_8px_-2px_rgba(24,24,27,0.2)]" />}
              <t.Icon size={16} className="relative" />
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>
        <CreditChip />
      </div>

      <div className="min-h-[280px] rounded-2xl bg-zinc-50 p-5 md:p-6">
        <AnimatePresence mode="wait">
          {running ? (
            <motion.div key="running" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3">
              <p className="flex items-center gap-2 text-sm text-zinc-500">
                <Sparkle size={15} weight="fill" className="animate-pulse text-accent-500" /> Running {meta.label.toLowerCase()} on the team&apos;s data
              </p>
              {[80, 64, 72].map((w, i) => (
                <div key={i} className="relative h-14 overflow-hidden rounded-2xl bg-zinc-200/60" style={{ width: `${w}%` }}>
                  <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/70 to-transparent" />
                </div>
              ))}
            </motion.div>
          ) : !isOpen ? (
            <motion.div key={`locked-${tab}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={spring} className="grid place-items-start gap-4 py-6">
              <span className="grid size-12 place-items-center rounded-2xl bg-white text-zinc-700 ring-1 ring-zinc-200">
                <meta.Icon size={22} />
              </span>
              <div>
                <h3 className="font-semibold tracking-tight">{meta.label}</h3>
                <p className="mt-1 max-w-md text-sm leading-relaxed text-zinc-600">{meta.blurb}</p>
              </div>
              <button
                type="button"
                onClick={run}
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-accent-700 px-5 text-sm font-medium text-zinc-50 transition-[background-color,transform] duration-300 hover:bg-accent-800 active:scale-[0.97]"
              >
                {credits || premium ? <Sparkle size={15} weight="fill" className="text-accent-100" /> : <LockSimple size={15} />}
                Run {meta.label}{!premium && " · 1 credit"}
              </button>
            </motion.div>
          ) : tab === "deep" ? (
            <DeepCheckResult key="deep" data={deepCheck} />
          ) : (
            <SimilarResult key="similar" items={similar} />
          )}
        </AnimatePresence>
      </div>

      <Paywall open={paywall} onClose={() => setPaywall(false)} />
    </div>
  );
}

function ResultFrame({ children, note }: { children: React.ReactNode; note: string }) {
  return (
    <motion.div initial="hidden" animate="show" exit={{ opacity: 0 }} variants={{ show: { transition: { staggerChildren: 0.07 } } }}>
      {children}
      <motion.p variants={item} className="mt-6 flex flex-wrap justify-between gap-2 border-t border-zinc-200 pt-4 text-xs text-zinc-500">
        <span>{note}</span>
        <span className="font-mono">Sample output · AI not connected yet</span>
      </motion.p>
    </motion.div>
  );
}

const item = { hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: spring } };

function DeepCheckResult({ data }: { data: DeepCheck }) {
  const groups: [string, Flag[]][] = [
    ["Missing information", data.missing],
    ["Needs verification", data.verify],
    ["Possible overclaims", data.overclaims],
  ];
  return (
    <ResultFrame note="Flags come from fixed rules on the team's own data. They are not accusations.">
      <div className="space-y-6">
        {groups.map(([title, flags]) => (
          <motion.section key={title} variants={item}>
            <h3 className="mb-2.5 flex items-center gap-2 text-sm font-semibold tracking-tight">
              {title} <span className="font-mono text-xs font-normal text-zinc-400">{flags.length}</span>
            </h3>
            {flags.length === 0 ? (
              <p className="text-sm text-zinc-500">Nothing found.</p>
            ) : (
              <ul className="space-y-2">
                {flags.map((f) => (
                  <li key={f.text} className="rounded-2xl bg-white p-4 ring-1 ring-zinc-200/70">
                    <div className="flex items-start gap-3">
                      <span className={clsx("mt-0.5 shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ring-1", SEVERITY[f.severity])}>{f.severity}</span>
                      <div className="min-w-0">
                        <p className="text-sm text-zinc-800">{f.text}</p>
                        <p className="mt-1.5 font-mono text-xs text-zinc-500">Evidence: {f.evidence}</p>
                      </div>
                    </div>
                    {f.teamResponse && (
                      <p className="mt-3 flex gap-2 rounded-xl bg-zinc-50 p-3 text-xs leading-relaxed text-zinc-600">
                        <ChatTeardropText size={15} className="mt-px shrink-0 text-zinc-400" />
                        <span><b className="font-medium text-zinc-800">Team response:</b> {f.teamResponse}</span>
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </motion.section>
        ))}
      </div>
    </ResultFrame>
  );
}

function SimilarResult({ items }: { items: SimilarItem[] }) {
  return (
    <ResultFrame note="Similarity, not plagiarism. Many teams solve the same problem in different ways.">
      {items.length === 0 && (
        <p className="flex items-center gap-2 text-sm text-zinc-500"><MagnifyingGlass size={16} /> No similar projects found.</p>
      )}
      <div className="space-y-3">
        {items.map((s) => (
          <motion.article key={s.slug} variants={item} className="rounded-2xl bg-white p-4 ring-1 ring-zinc-200/70">
            <div className="flex items-center justify-between gap-3">
              <Link href={`/projects/${s.slug}`} className="font-semibold tracking-tight hover:underline">{s.name}</Link>
              <span className="font-mono text-sm text-zinc-900">{s.percent}%</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-zinc-100">
              <motion.div initial={{ width: 0 }} animate={{ width: `${s.percent}%` }} transition={{ ...spring, delay: 0.2 }} className="h-full rounded-full bg-accent-500" />
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <List title="Same" items={s.same} dot="bg-accent-500" />
              <List title="Different" items={s.different} dot="bg-zinc-400" />
            </div>
          </motion.article>
        ))}
      </div>
    </ResultFrame>
  );
}

function List({ title, items, dot }: { title: string; items: string[]; dot: string }) {
  return (
    <div>
      <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">{title}</p>
      <ul className="mt-2 space-y-1.5">
        {items.map((t) => (
          <li key={t} className="flex gap-2 text-sm text-zinc-700">
            <span className={clsx("mt-2 size-1.5 shrink-0 rounded-full", dot)} />
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}
