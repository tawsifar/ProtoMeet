"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { CaretDown, LockSimple, Scales, Sparkle } from "@phosphor-icons/react";
import { ai, type Project } from "@/lib/data";
import { demoStore, useDemo } from "@/lib/client/demo-store";
import { CreditChip, Paywall } from "@/components/ui/paywall";
import { ProjectCover } from "@/components/project/project-cover";

const spring = { type: "spring", stiffness: 200, damping: 24 } as const;
const fmt = (n: number) => n.toLocaleString("en-US");

function facts(p: Project): [string, string][] {
  const last = p.metrics.at(-1);
  const prev = p.metrics.at(-2);
  const growth = last && prev ? `${(((last.totalUsers - prev.totalUsers) / prev.totalUsers) * 100).toFixed(1)}%` : "Not provided";
  const h = p.hackathons[0];
  return [
    ["Stage", p.stage],
    ["Live", p.isLive ? "Yes" : "No"],
    ["District", p.district],
    ["Total users", last ? fmt(last.totalUsers) : "Not provided"],
    ["Monthly active", last ? fmt(last.mau) : "Not provided"],
    ["Month-over-month", growth],
    ["Readiness Index", `${p.readiness}/100`],
    ["Hackathon", h ? `${h.placement} · ${h.eventName} ${h.year}` : "Not provided"],
    ["Tech stack", p.tags.join(", ") || "Not provided"],
  ];
}

export function CompareView({ projects }: { projects: Project[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const { unlocked, credits, premium } = useDemo();
  const [running, setRunning] = useState(false);
  const [paywall, setPaywall] = useState(false);

  const all = projects;
  const a = all.find((p) => p.slug === sp.get("a"));
  const b = all.find((p) => p.slug === sp.get("b"));
  const key = a && b ? `compare:${[a.slug, b.slug].sort().join(":")}` : "";
  const result = a && b ? ai.compare(a, b) : undefined;

  function pick(side: "a" | "b", slug: string) {
    const next = new URLSearchParams(sp.toString());
    next.set(side, slug);
    router.replace(`${pathname}?${next}`, { scroll: false });
  }

  function run() {
    if (!demoStore.spend(key)) return setPaywall(true);
    setRunning(true);
    setTimeout(() => setRunning(false), 1200); // simulated pipeline time
  }

  return (
    <div className="mt-10">
      <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr] md:items-start">
        {(["a", "b"] as const).map((side, i) => {
          const p = side === "a" ? a : b;
          return (
            <div key={side} className={i === 1 ? "md:order-3" : ""}>
              <label className="relative block">
                <span className="sr-only">Project {i + 1}</span>
                <select
                  value={p?.slug ?? ""}
                  onChange={(e) => pick(side, e.target.value)}
                  className="h-12 w-full appearance-none rounded-2xl border border-zinc-200 bg-white pr-10 pl-4 text-[15px] font-medium transition-colors hover:border-zinc-300"
                >
                  <option value="" disabled>Choose a project</option>
                  {all.map((x) => (
                    <option key={x.slug} value={x.slug} disabled={x.slug === (side === "a" ? b : a)?.slug}>{x.name}</option>
                  ))}
                </select>
                <CaretDown size={16} className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-zinc-400" />
              </label>
              <AnimatePresence mode="wait">
                {p ? (
                  <motion.div key={p.slug} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={spring} className="mt-4 rounded-[1.25rem] border border-zinc-200/70 bg-white p-2.5">
                    <ProjectCover seed={p.coverSeed} name={p.name} image={p.cover} className="relative aspect-[16/7]" sizes="(min-width: 768px) 560px, 100vw" />
                    <div className="px-3 pt-4 pb-2">
                      <Link href={`/projects/${p.slug}`} className="text-xl font-semibold tracking-tight hover:underline">{p.name}</Link>
                      <p className="mt-1 text-sm leading-relaxed text-zinc-600">{p.pitch}</p>
                      <dl className="mt-4 divide-y divide-zinc-100 text-sm">
                        {facts(p).map(([k, v]) => (
                          <div key={k} className="flex justify-between gap-4 py-2.5">
                            <dt className="text-zinc-500">{k}</dt>
                            <dd className="text-right font-mono text-[13px] text-zinc-900">{v}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  </motion.div>
                ) : (
                  <div className="mt-4 grid h-72 place-items-center rounded-[1.25rem] border border-dashed border-zinc-300 text-sm text-zinc-500">Pick a project</div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
        <span className="hidden size-12 place-items-center self-center rounded-full bg-accent-700 text-zinc-50 md:order-2 md:grid">
          <Scales size={20} />
        </span>
      </div>

      {/* Compare result (1 credit) */}
      <section className="mt-10 rounded-[1.25rem] border border-zinc-200/70 bg-white p-2">
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 pb-2">
          <h2 className="font-semibold tracking-tight">Similarity, same and different</h2>
          <CreditChip />
        </div>
        <div className="min-h-[220px] rounded-2xl bg-zinc-50 p-5 md:p-6">
          <AnimatePresence mode="wait">
            {!a || !b ? (
              <motion.p key="pick" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-zinc-500">Choose two projects above.</motion.p>
            ) : running ? (
              <motion.div key="running" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-3">
                <p className="flex items-center gap-2 text-sm text-zinc-500"><Sparkle size={15} weight="fill" className="animate-pulse text-accent-500" /> Comparing features, sectors and stack</p>
                {[78, 60].map((w) => (
                  <div key={w} className="relative h-14 overflow-hidden rounded-2xl bg-zinc-200/60" style={{ width: `${w}%` }}>
                    <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/70 to-transparent" />
                  </div>
                ))}
              </motion.div>
            ) : !unlocked.includes(key) || !result ? (
              <motion.div key={`locked-${key}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={spring}>
                <p className="max-w-md text-sm leading-relaxed text-zinc-600">See how similar {a.name} and {b.name} are, with what is the same and what is different.</p>
                <button
                  type="button"
                  onClick={run}
                  className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-accent-700 px-5 text-sm font-medium text-zinc-50 transition-[background-color,transform] duration-300 hover:bg-accent-800 active:scale-[0.97]"
                >
                  {credits || premium ? <Sparkle size={15} weight="fill" className="text-accent-100" /> : <LockSimple size={15} />}
                  Run Compare{!premium && " · 1 credit"}
                </button>
              </motion.div>
            ) : (
              <motion.div key={`result-${key}`} initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.08 } } }}>
                <motion.div variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: spring } }} className="flex items-end justify-between gap-4">
                  <p className="font-mono text-5xl tracking-tight">{result.percent}%</p>
                  <p className="text-xs text-zinc-500">similar</p>
                </motion.div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-zinc-200">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${result.percent}%` }} transition={{ ...spring, delay: 0.15 }} className="h-full rounded-full bg-accent-500" />
                </div>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  {([["Same", result.same, "bg-accent-500"], ["Different", result.different, "bg-zinc-400"]] as const).map(([title, list, dot]) => (
                    <motion.div key={title} variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: spring } }} className="rounded-2xl bg-white p-5 ring-1 ring-zinc-200/70">
                      <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">{title}</p>
                      <ul className="mt-3 space-y-2">
                        {list.map((t) => (
                          <li key={t} className="flex gap-2 text-sm text-zinc-700"><span className={`mt-2 size-1.5 shrink-0 rounded-full ${dot}`} />{t}</li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
                <p className="mt-6 flex flex-wrap justify-between gap-2 border-t border-zinc-200 pt-4 text-xs text-zinc-500">
                  <span>Similarity, not plagiarism. No winner is chosen.</span>
                  <span className="font-mono">Sample output · AI not connected yet</span>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <Paywall open={paywall} onClose={() => setPaywall(false)} />
    </div>
  );
}
