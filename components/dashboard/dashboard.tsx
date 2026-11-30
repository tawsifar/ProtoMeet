"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, Binoculars, Check, Eye, ImageSquare, PencilSimple, Plus, Rocket, UsersThree, X } from "@phosphor-icons/react";
import clsx from "clsx";
import { ProjectCard } from "@/components/project/project-card";
import { ProjectCover } from "@/components/project/project-cover";
import { Avatar } from "@/components/ui/avatar";
import { CountUp } from "@/components/ui/count-up";
import { Sparkline } from "@/components/ui/sparkline";
import { AppIcon } from "@/components/ui/app-icon";
import { setPersona, usePersona, type Persona } from "@/lib/client/preview";
import { READINESS_GAP } from "@/lib/data/mock/app";
import { BUILDER, INVESTOR, PERSONAS } from "@/lib/data/mock/workspace";

const spring = { type: "spring", stiffness: 220, damping: 26 } as const;
const card = "rounded-[1.25rem] border border-zinc-200/70 bg-white p-6 shadow-[0_16px_32px_-28px_rgba(20,71,50,0.3)]";
const pill = "inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-sm ring-1 ring-zinc-200 transition hover:bg-zinc-50 active:scale-95";

// Front-end prototype of the signed-in dashboard: static sample data, buttons are not connected yet.
export function Dashboard() {
  const persona = usePersona();
  if (!persona) return <Chooser />;
  const me = PERSONAS[persona];

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex items-end gap-4">
          <Avatar name={me.name} size={64} />
          <div>
            <p className="font-mono text-xs text-accent-600">Dashboard · {persona}</p>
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

/* ---------- Preview chooser ---------- */

const CHOICES: { id: Exclude<Persona, null>; title: string; body: string; Icon: typeof Rocket }[] = [
  { id: "builder", title: "Visit as a builder", body: "Tawsif Azam · KarkhanaSafe, Aethermind 2026 finalist", Icon: Rocket },
  { id: "investor", title: "Visit as an investor", body: "Alif Abdullah · Banana Company", Icon: Binoculars },
];

function Chooser() {
  return (
    <div className="mx-auto max-w-2xl py-6 text-center">
      <p className="font-mono text-xs text-accent-600">Workspace preview</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tighter text-zinc-950 md:text-[2.75rem] md:leading-[1.1]">See ProtoMeet from either side</h1>
      <p className="mx-auto mt-4 max-w-md text-zinc-600">Pick a side to open its dashboard with sample data.</p>
      <div className="mt-10 grid gap-4 text-left sm:grid-cols-2">
        {CHOICES.map(({ id, title, body, Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setPersona(id)}
            className="group flex flex-col gap-4 rounded-3xl border border-zinc-200 bg-white p-6 transition-[border-color,box-shadow,transform] duration-300 ease-out-expo hover:border-accent-500 hover:shadow-[0_0_0_4px_var(--color-accent-50)] active:scale-[0.98]"
          >
            <span className="grid size-12 place-items-center rounded-2xl bg-accent-50 text-accent-700 transition-colors group-hover:bg-accent-600 group-hover:text-white"><Icon size={22} /></span>
            <span>
              <span className="block font-semibold tracking-tight">{title}</span>
              <span className="mt-1 block text-sm text-zinc-500">{body}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-700">Open dashboard <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" /></span>
          </button>
        ))}
      </div>
    </div>
  );
}

function RoleSwitch({ persona }: { persona: Exclude<Persona, null> }) {
  return (
    <div role="radiogroup" aria-label="Viewing as" className="flex gap-1 rounded-full bg-white p-1 ring-1 ring-zinc-200/80">
      {CHOICES.map(({ id }) => (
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
            <button type="button" className="inline-flex h-9 items-center gap-1.5 rounded-full bg-accent-700 px-4 text-sm font-medium text-zinc-50 transition hover:bg-accent-800 active:scale-[0.97]">
              List another project <Plus size={14} />
            </button>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <ProjectCover seed={p.coverSeed} name="" image={p.cover} sizes="96px" className="relative aspect-[4/3] w-24 shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-lg font-semibold tracking-tight text-zinc-950">{p.name}</span>
                <span className="rounded-md bg-accent-50 px-2 py-0.5 text-[11px] font-medium text-accent-700">{p.stage}</span>
              </div>
              <p className="mt-0.5 line-clamp-1 text-sm text-zinc-500">{p.pitch}</p>
              <dl className="mt-1.5 flex flex-wrap gap-x-4 text-xs text-zinc-500">
                <div className="flex gap-1"><dt>Readiness</dt><dd className="font-semibold text-zinc-800">{p.readiness}</dd></div>
                <div className="flex gap-1"><dt>District</dt><dd className="font-semibold text-zinc-800">{p.district}</dd></div>
              </dl>
            </div>
            <div className="flex flex-wrap gap-2">
              <button type="button" className={pill}><PencilSimple size={14} /> Edit</button>
              <button type="button" className={pill}><UsersThree size={14} /> Team</button>
              <button type="button" className={pill}><ImageSquare size={14} /> Images</button>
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
          <p className="mt-4 font-mono text-[11px] text-zinc-400">Sample output</p>
        </section>
      </div>

      <div className="min-w-0 space-y-5">
        <div className="rounded-[1.25rem] bg-accent-700 p-6 text-zinc-50">
          <span className="text-[11px] text-accent-100">Sponsored</span>
          <p className="mt-2 text-lg leading-snug font-medium tracking-tight">{poster.headline}</p>
          <p className="mt-2 text-xs text-accent-100">{poster.investorName}, {poster.org}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-xs text-accent-100">{poster.cta}<ArrowRight size={12} /></span>
        </div>

        <section className={card}>
          <h2 className="font-semibold tracking-tight">Investors who may fit</h2>
          <p className="mt-1 text-xs text-zinc-500">Matched on sectors and stage.</p>
          <ul className="mt-3 divide-y divide-zinc-100">
            {investorFits.map(({ investor: inv, percent, reason }) => (
              <li key={inv.id} className="flex items-center gap-3 py-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-zinc-100 text-xs font-medium text-zinc-700">{inv.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{inv.name} · {inv.org}</span>
                  <span className="block truncate text-xs text-zinc-500">{reason}</span>
                </span>
                <span className="font-mono text-xs text-zinc-500">{percent}%</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={card}>
          <h2 className="font-semibold tracking-tight">Connection requests</h2>
          <ul className="mt-4 space-y-3">
            {requests.map((c) => (
              <li key={c.id} className="rounded-2xl bg-zinc-50 p-4">
                <p className="text-sm font-medium">{c.name} <span className="font-normal text-zinc-500">· {c.context}</span></p>
                <p className="mt-1 text-sm text-zinc-600">&ldquo;{c.note}&rdquo;</p>
                <div className="mt-3 flex gap-2">
                  <button type="button" className="inline-flex h-8 items-center gap-1 rounded-full bg-accent-700 px-3 text-xs font-medium text-zinc-50 transition active:scale-95"><Check size={12} /> Accept</button>
                  <button type="button" className="inline-flex h-8 items-center gap-1 rounded-full px-3 text-xs text-zinc-600 ring-1 ring-zinc-200 transition hover:bg-white active:scale-95"><X size={12} /> Decline</button>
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
          <Link href="/pricing" className="inline-flex h-9 items-center rounded-full bg-sun-500 px-4 text-sm font-medium text-white transition hover:bg-sun-600 active:scale-95">Promote</Link>
        </section>
      </div>
    </div>
  );
}

/* ---------- Investor ---------- */

function InvestorView() {
  const { recommendations, interests, saved, searches, poster } = INVESTOR;
  return (
    <div className="space-y-10">
      <dl className="grid gap-4 sm:grid-cols-3">
        {[
          { icon: "bookmark" as const, value: saved, label: "projects saved", tint: "bg-accent-50" },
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
            <ProjectCard key={m.project.id} project={m.project} why={`${m.percent}% fit · ${m.reason}`} />
          ))}
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-3">
        <section className={card}>
          <h2 className="font-semibold tracking-tight">Saved</h2>
          <p className="mt-3 font-mono text-4xl">{saved}</p>
          <p className="text-sm text-zinc-500">projects saved</p>
          <button type="button" className="mt-4 inline-flex items-center gap-1 text-sm text-accent-700 hover:underline">Open saved <ArrowRight size={12} /></button>
        </section>
        <section className={card}>
          <h2 className="font-semibold tracking-tight">Saved searches</h2>
          <ul className="mt-3 space-y-1">
            {searches.map((s) => (
              <li key={s}><button type="button" className="block w-full truncate rounded-xl px-2 py-2 text-left text-sm text-zinc-700 hover:bg-zinc-50">{s}</button></li>
            ))}
          </ul>
        </section>
        <section className={card}>
          <h2 className="font-semibold tracking-tight">Your &ldquo;Looking for&rdquo; poster</h2>
          <p className="mt-3 text-sm text-zinc-600">&ldquo;{poster.headline}&rdquo;</p>
          <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-accent-50 px-2.5 py-1 text-xs text-accent-700">
            <Eye size={12} /> {poster.impressions.toLocaleString("en-US")} impressions · {poster.clicks} clicks · {poster.status}
          </p>
          <button type="button" className="mt-4 block text-sm text-accent-700 hover:underline">Create a new poster</button>
        </section>
      </div>
    </div>
  );
}
