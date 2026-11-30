"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChatsCircle, Check, MagnifyingGlass, X } from "@phosphor-icons/react";
import clsx from "clsx";
import { Avatar } from "@/components/ui/avatar";
import { usePersona } from "@/lib/client/preview";
import { CONNECTIONS, type Connection } from "@/lib/data/mock/workspace";

const TABS = [
  ["accepted", "Connected"],
  ["incoming", "Requests"],
  ["outgoing", "Sent"],
] as const;

type Tab = (typeof TABS)[number][0];

const inTab = (c: Connection, t: Tab) => (t === "accepted" ? c.status === "accepted" : c.status === "pending" && c.direction === t);
const NOT_SAVED = "needs the database, which is not connected yet in this front-end prototype.";

// Front-end prototype: sample connections for the previewed side. Tabs and search work in the browser;
// accepting or declining requests needs the back-end.
export function NetworkView() {
  const persona = usePersona();
  const [tab, setTab] = useState<Tab>("accepted");
  const [q, setQ] = useState("");
  if (!persona) return null;
  const list = CONNECTIONS[persona];
  const needle = q.trim().toLowerCase();
  const shown = list.filter((c) => inTab(c, tab) && (!needle || `${c.name} ${c.context}`.toLowerCase().includes(needle)));

  return (
    <div className="mt-10">
      <div role="tablist" className="flex w-fit rounded-full bg-zinc-100 p-1">
        {TABS.map(([t, label]) => {
          const n = list.filter((c) => inTab(c, t)).length;
          return (
            <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={clsx("relative rounded-full px-4 py-2 text-sm transition-colors", tab === t ? "text-zinc-950" : "text-zinc-500 hover:text-zinc-800")}>
              {tab === t && <motion.span layoutId="net-tab" transition={{ type: "spring", stiffness: 400, damping: 32 }} className="absolute inset-0 rounded-full bg-white shadow-[0_2px_8px_-2px_rgba(24,24,27,0.2)]" />}
              <span className="relative">{label} <span className="font-mono text-xs text-zinc-400">{n}</span></span>
            </button>
          );
        })}
      </div>

      <label className="relative mt-5 block">
        <span className="sr-only">Search people</span>
        <MagnifyingGlass size={16} className="absolute top-1/2 left-4 -translate-y-1/2 text-zinc-400" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search people" className="h-11 w-full rounded-xl border border-zinc-200 bg-white pr-4 pl-10 text-sm focus:border-accent-500 focus:shadow-[0_0_0_4px_var(--color-accent-50)] focus:outline-none" />
      </label>
      <ul className="mt-6 space-y-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((c) => (
            <motion.li key={c.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ type: "spring", stiffness: 260, damping: 26 }} className="flex flex-wrap items-center gap-4 rounded-2xl border border-zinc-200/70 bg-white p-5 shadow-[0_12px_28px_-24px_rgba(20,71,50,0.35)] transition-colors hover:border-accent-200">
              <Avatar name={c.name} size={48} className="ring-1 ring-accent-100" />
              <div className="min-w-0 flex-1">
                <Link href={c.href} className="font-medium hover:underline">{c.name}</Link>
                <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-sm text-zinc-500">
                  <span className={clsx("rounded-md px-1.5 py-0.5 text-[11px] font-medium", c.role === "investor" ? "bg-sun-50 text-sun-600" : "bg-accent-50 text-accent-700")}>{c.role === "investor" ? "Investor" : "Builder"}</span>
                  <span>{c.context} ·</span> <span>{c.date}</span>
                </p>
                {c.note && <p className="mt-1.5 text-sm text-zinc-600">&ldquo;{c.note}&rdquo;</p>}
              </div>
              {tab === "accepted" && c.chat && (
                <Link href={`/messages/${c.chat}`} className="inline-flex h-9 items-center gap-1.5 rounded-full bg-accent-700 px-3.5 text-sm text-zinc-50 transition active:scale-95">
                  <ChatsCircle size={15} /> Message
                </Link>
              )}
              {tab === "incoming" && (
                <div className="flex gap-2">
                  <button type="button" data-demo={`Accepting a request ${NOT_SAVED}`} className="inline-flex h-9 items-center gap-1 rounded-full bg-accent-700 px-3.5 text-sm text-zinc-50 transition active:scale-95"><Check size={14} /> Accept</button>
                  <button type="button" data-demo={`Declining a request ${NOT_SAVED}`} className="inline-flex h-9 items-center gap-1 rounded-full px-3.5 text-sm text-zinc-600 ring-1 ring-zinc-200 transition hover:bg-zinc-50 active:scale-95"><X size={14} /> Decline</button>
                </div>
              )}
              {tab === "outgoing" && <span className="rounded-full bg-amber-50 px-3 py-1 text-xs text-amber-800">Waiting</span>}
            </motion.li>
          ))}
        </AnimatePresence>
        {shown.length === 0 && (
          <li className="rounded-2xl border border-dashed border-zinc-300 px-6 py-14 text-center text-sm text-zinc-500">
            Nothing here yet. <Link href="/browse" className="text-accent-700 hover:underline">Find people to connect with</Link>
          </li>
        )}
      </ul>
    </div>
  );
}
