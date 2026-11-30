"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Check, Eye, ImageSquare, PencilSimple, Plus, UsersThree, X } from "@phosphor-icons/react";
import clsx from "clsx";
import { ProjectCard } from "@/components/project/project-card";
import { ProjectCover } from "@/components/project/project-cover";
import { Avatar } from "@/components/ui/avatar";
import { CountUp } from "@/components/ui/count-up";
import { Sparkline } from "@/components/ui/sparkline";
import { AppIcon } from "@/components/ui/app-icon";
import { DemoTag } from "@/components/layout/prototype";
import { setPersona, usePersona } from "@/lib/client/preview";
import { toggleSave, useSaved } from "@/lib/client/saved";
import { READINESS_GAP } from "@/lib/data/mock/app";
import { BUILDER, INVESTOR, PERSONAS, type Persona } from "@/lib/data/mock/workspace";

const spring = { type: "spring", stiffness: 220, damping: 26 } as const;
const card = "rounded-[1.25rem] border border-zinc-200/70 bg-white p-6 shadow-[0_16px_32px_-28px_rgba(20,71,50,0.3)]";
const pill = "inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-sm ring-1 ring-zinc-200 transition hover:bg-zinc-50 active:scale-95";
const NOT_SAVED = "needs the database, which is not connected yet in this front-end prototype.";

// Front-end prototype of the signed-in dashboard: sample data; actions that need the back-end show a notice.
// Rendered inside Workspace, which asks the visitor to pick a side first.
export function Dashboard() {
  const persona = usePersona();
  if (!persona) return null;
  const me = PERSONAS[persona];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex items-end gap-4">
          <Avatar name={me.name} size={64} />
          <div>
            <p className="flex flex-wrap items-center gap-3 font-mono text-xs text-accent-600">Dashboard · {persona} <DemoTag className="font-sans" /></p>
            <h1 className="mt-2 text-3xl font-bold tracking-tighter text-zinc-950 md:text-[2.75rem] md:leading-[1.1]">Welcome back, {me.name.split(" ")[0]}</h1>
          </div>
        </div>
        <RoleSwitch persona={persona} />
      </div>
      <motion.div key={persona} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={spring} className="mt-10">
        {persona === "builder" ? <BuilderView /> : <InvestorView />}
      </motion.div>
    </div>
  );
}

function RoleSwitch({ persona }: { persona: Persona }) {
  return (
    <div role="radiogroup" aria-label="Viewing as" className="flex gap-1 rounded-full bg-white p-1 ring-1 ring-zinc-200/80">
      {(["builder", "investor"] as const).map((id) => (
        <button
          key={id}
          type="button"
          role="radio"
          aria-checked={persona === id}
          onClick={() => setPersona(id)}
          className={clsx("rounded-full px-4 py-1.5 text-sm font-medium capitalize transition-colors", persona === id ? "bg-accent-700 text-white" : "text-zinc-600 hover:text-zinc-950")}
        >
          {id}
        </button>
      ))}
    </div>
  );
}

/* ---------- Builder ---------- */

function BuilderView() {
  const { project: p, views, requests, investorFits, poster } = BUILDER;
  return (
    <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
      <div className="min-w-0 space-y-5">
        <section className={card}>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-semibold tracking-tight">Your project</h2>
            <Link href="/projects/new" className="inline-flex h-9 items-center gap-1.5 rounded-full bg-accent-700 px-4 text-sm font-medium text-zinc-50 transition hover:bg-accent-800 active:scale-[0.97]">
              List another project <Plus size={14} />
            </Link>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <ProjectCover seed={p.coverSeed} name="" image={p.cover} sizes="96px" className="relative aspect-[4/3] w-24 shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <Link href={`/projects/${p.slug}`} className="text-lg font-semibold tracking-tight text-zinc-950 hover:underline">{p.name}</Link>
                <span className="rounded-md bg-accent-50 px-2 py-0.5 text-[11px] font-medium text-accent-700">{p.stage}</span>
              </div>
              <p className="mt-0.5 line-clamp-1 text-sm text-zinc-500">{p.pitch}</p>
              <dl className="mt-1.5 flex flex-wrap gap-x-4 text-xs text-zinc-500">
                <div className="flex gap-1"><dt>Readiness</dt><dd className="font-semibold text-zinc-800">{p.readiness}</dd></div>
                <div className="flex gap-1"><dt>District</dt><dd className="font-semibold text-zinc-800">{p.district}</dd></div>
              </dl>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" data-demo={`Editing a project ${NOT_SAVED}`} className={pill}><PencilSimple size={14} /> Edit</button>
              <button type="button" data-demo={`Managing representatives ${NOT_SAVED}`} className={pill}><UsersThree size={14} /> Team</button>
              <button type="button" data-demo={`Uploading images ${NOT_SAVED}`} className={pill}><ImageSquare size={14} /> Images</button>
            </div>
          </div>
        </section>

        <section className={clsx(card, "grid gap-4 sm:grid-cols-[1fr_1fr_1.4fr] sm:items-end")}>
          <div><p className="text-xs text-zinc-500">Page views, last 8 weeks</p><p className="mt-1 text-4xl font-bold tracking-tight text-zinc-950"><CountUp value={views.total} /></p></div>
          <div><p className="text-xs text-zinc-500">By investors</p><p className="mt-1 text-4xl font-bold tracking-tight text-accent-700"><CountUp value={views.investors} /></p></div>
          <div>
            <p className="text-xs text-zinc-500">Weekly views</p>
            <Sparkline values={[18, 24, 21, 33, 41, 38, 52, 85]} className="mt-1 h-16 w-full" />
          </div>
        </section>

        <section className={card}>
          <h2 className="font-semibold tracking-tight">Investment Readiness Gap</h2>
          <p className="mt-1 text-sm text-zinc-500">What {p.name} still lacks, ordered by how many points each fix adds.</p>
          <ol className="mt-5 space-y-2">
            {READINESS_GAP.items.map((g, i) => (
              <li key={g.label} className={clsx("flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm", i < 3 ? "bg-accent-50 text-zinc-900" : "bg-zinc-50 text-zinc-600")}>
                <span>{g.label}</span>
                <span className="font-mono text-xs text-accent-700">+{g.points}</span>
              </li>
            ))}
          </ol>
          <p className="mt-4 font-mono text-[11px] text-zinc-400">Sample output · AI not connected yet</p>
        </section>
      </div>

      <div className="min-w-0 space-y-5">
        <Link href={`/investors/${poster.investorId}`} className="group block rounded-[1.25rem] bg-accent-700 p-6 text-zinc-50 transition-transform duration-500 ease-out-expo hover:-translate-y-0.5">
          <span className="text-[11px] text-accent-100">Sponsored</span>
          <p className="mt-2 text-lg leading-snug font-medium tracking-tight">{poster.headline}</p>
          <p className="mt-2 text-xs text-accent-100">{poster.investorName}, {poster.org}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-xs text-accent-100">{poster.cta}<ArrowRight size={12} className="transition-transform group-hover:translate-x-1" /></span>
        </Link>

        <section className={card}>
          <h2 className="font-semibold tracking-tight">Investors who may fit</h2>
          <p className="mt-1 text-xs text-zinc-500">Matched on sectors and stage.</p>
          <ul className="mt-3 divide-y divide-zinc-100">
            {investorFits.map(({ investor: inv, percent, reason }) => (
              <li key={inv.id}>
                <Link href={`/investors/${inv.id}`} className="group flex items-center gap-3 py-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-zinc-100 text-xs font-medium text-zinc-700">{inv.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium group-hover:underline">{inv.name} · {inv.org}</span>
                    <span className="block truncate text-xs text-zinc-500">{reason}</span>
                  </span>
                  <span className="font-mono text-xs text-zinc-500">{percent}%</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className={card}>
          <div className="flex items-center justify-between">
            <h2 className="font-semibold tracking-tight">Connection requests</h2>
            <Link href="/network" className="text-sm text-accent-700 hover:underline">Network</Link>
          </div>
          <ul className="mt-4 space-y-3">
            {requests.map((c) => (
              <li key={c.id} className="rounded-2xl bg-zinc-50 p-4">
                <p className="text-sm font-medium">{c.name} <span className="font-normal text-zinc-500">· {c.context}</span></p>
                <p className="mt-1 text-sm text-zinc-600">&ldquo;{c.note}&rdquo;</p>
                <div className="mt-3 flex gap-2">
                  <button type="button" data-demo={`Accepting a request ${NOT_SAVED}`} className="inline-flex h-8 items-center gap-1 rounded-full bg-accent-700 px-3 text-xs font-medium text-zinc-50 transition active:scale-95"><Check size={12} /> Accept</button>
                  <button type="button" data-demo={`Declining a request ${NOT_SAVED}`} className="inline-flex h-8 items-center gap-1 rounded-full px-3 text-xs text-zinc-600 ring-1 ring-zinc-200 transition hover:bg-white active:scale-95"><X size={12} /> Decline</button>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className={clsx(card, "flex items-center gap-4")}>
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sun-50"><AppIcon name="megaphone" size={30} /></span>
          <div className="flex-1">
            <p className="font-medium">Promote {p.name}</p>
            <p className="text-xs text-zinc-500">Sponsored slot on Browse from BDT 500/week.</p>
          </div>
          <button type="button" data-demo="The ad builder and checkout are not connected yet in this front-end prototype." className="inline-flex h-9 items-center rounded-full bg-sun-500 px-4 text-sm font-medium text-white transition hover:bg-sun-600 active:scale-95">Promote</button>
        </section>
      </div>
    </div>
  );
}

/* ---------- Investor ---------- */

function InvestorView() {
  const { recommendations, interests, searches, poster } = INVESTOR;
  const saved = useSaved();
  return (
    <div className="space-y-10">
      <dl className="grid gap-4 sm:grid-cols-3">
        {[
          { icon: "bookmark" as const, value: saved.length, label: "projects saved", tint: "bg-accent-50" },
          { icon: "search" as const, value: searches.length, label: "Saved searches", tint: "bg-sun-50" },
          { icon: "visible" as const, value: poster.impressions, label: "impressions", tint: "bg-rose-50" },
        ].map(({ icon, value, label, tint }) => (
          <div key={label} className={clsx(card, "flex items-center gap-4 p-5")}>
            <span className={clsx("grid size-14 shrink-0 place-items-center rounded-2xl", tint)}><AppIcon name={icon} size={36} /></span>
            <div className="flex flex-col-reverse">
              <dt className="text-xs text-zinc-500">{label}</dt>
              <dd className="text-2xl font-bold tracking-tight text-zinc-950"><CountUp value={value} /></dd>
            </div>
          </div>
        ))}
      </dl>

      <section>
        <h2 className="text-xl font-semibold tracking-tight">Recommended for you</h2>
        <p className="mt-1 text-sm text-zinc-500">Matched to your interests: {interests}.</p>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {recommendations.map((m) => (
            <ProjectCard key={m.project.id} project={m.project} why={`${m.percent}% fit · ${m.reason}`} saved={saved.includes(m.project.id)} onSave={() => toggleSave(m.project.id)} />
          ))}
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-3">
        <section className={card}>
          <h2 className="font-semibold tracking-tight">Saved</h2>
          <p className="mt-3 font-mono text-4xl">{saved.length}</p>
          <p className="text-sm text-zinc-500">projects saved</p>
          <Link href="/saved" className="mt-4 inline-flex items-center gap-1 text-sm text-accent-700 hover:underline">Open saved <ArrowRight size={12} /></Link>
        </section>
        <section className={card}>
          <h2 className="font-semibold tracking-tight">Saved searches</h2>
          <ul className="mt-3 space-y-1">
            {searches.map((s) => (
              <li key={s.id}><Link href={s.href} className="block truncate rounded-xl px-2 py-2 text-sm text-zinc-700 hover:bg-zinc-50">{s.label}</Link></li>
            ))}
          </ul>
        </section>
        <section className={card}>
          <h2 className="font-semibold tracking-tight">Your &ldquo;Looking for&rdquo; poster</h2>
          <p className="mt-3 text-sm text-zinc-600">&ldquo;{poster.headline}&rdquo;</p>
          <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-accent-50 px-2.5 py-1 text-xs text-accent-700">
            <Eye size={12} /> {poster.impressions.toLocaleString("en-US")} impressions · {poster.clicks} clicks · {poster.status}
          </p>
          <button type="button" data-demo="The poster builder is not connected yet in this front-end prototype." className="mt-4 block text-sm text-accent-700 hover:underline">Create a new poster</button>
        </section>
      </div>
    </div>
  );
}
