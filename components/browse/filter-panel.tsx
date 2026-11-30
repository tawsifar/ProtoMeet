"use client";

import { useId, useState } from "react";
import { motion } from "motion/react";
import { CaretDown } from "@phosphor-icons/react";
import clsx from "clsx";
import type { BrowseFilters } from "@/lib/data";
import { PLACEMENTS, SECTORS, STAGES } from "@/lib/reference/taxonomy";

type Facets = { events: string[]; years: string[]; districts: string[]; tech: string[] };
type Props = { f: BrowseFilters; facets: Facets; set: (next: BrowseFilters) => void };

const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-zinc-200/80 py-5 first:border-t-0 first:pt-0">
      <legend className="float-left mb-3 w-full text-xs font-medium tracking-wide text-zinc-500 uppercase">{title}</legend>
      <div className="clear-both">{children}</div>
    </fieldset>
  );
}

function Check({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 rounded-lg py-1 text-sm text-zinc-700 transition-colors hover:text-zinc-950">
      <input type="checkbox" checked={checked} onChange={onChange} className="size-4 rounded accent-accent-600" />
      {label}
    </label>
  );
}

function Pill({ label, on, onClick }: { label: string; on: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={clsx(
        "rounded-full px-3 py-1.5 text-xs transition-[background-color,color,transform] duration-300 active:scale-95",
        on ? "bg-accent-700 text-zinc-50" : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200",
      )}
    >
      {label}
    </button>
  );
}

// Segmented control; the highlight slides between options.
function Segmented<T extends string>({ value, options, onChange }: { value: T; options: [T, string][]; onChange: (v: T) => void }) {
  const id = useId();
  return (
    <div className="grid rounded-full bg-zinc-100 p-1" style={{ gridTemplateColumns: `repeat(${options.length}, 1fr)` }}>
      {options.map(([v, label]) => (
        <button
          key={v}
          type="button"
          aria-pressed={value === v}
          onClick={() => onChange(v)}
          className={clsx("relative rounded-full py-1.5 text-xs transition-colors", value === v ? "text-zinc-950" : "text-zinc-500 hover:text-zinc-800")}
        >
          {value === v && (
            <motion.span
              layoutId={`seg-${id}`}
              transition={{ type: "spring", stiffness: 400, damping: 32 }}
              className="absolute inset-0 rounded-full bg-white shadow-[0_2px_8px_-2px_rgba(24,24,27,0.2)]"
            />
          )}
          <span className="relative">{label}</span>
        </button>
      ))}
    </div>
  );
}

function Select({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (v: string) => void }) {
  return (
    <label className="relative block">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-9 w-full appearance-none rounded-xl border border-zinc-200 bg-white pr-8 pl-3 text-sm text-zinc-800 transition-colors hover:border-zinc-300"
      >
        <option value="">{label}</option>
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
      <CaretDown size={14} className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-zinc-400" />
    </label>
  );
}

function More({ count, open, onClick }: { count: number; open: boolean; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="mt-2 text-xs font-medium text-accent-700 hover:text-accent-600">
      {open ? "Show less" : `Show ${count} more`}
    </button>
  );
}

export function FilterPanel({ f, facets, set }: Props) {
  const [allSectors, setAllSectors] = useState(false);
  const [allTech, setAllTech] = useState(false);
  const sectors = allSectors ? SECTORS : SECTORS.slice(0, 6);
  const tech = allTech ? facets.tech : facets.tech.slice(0, 10);

  return (
    <div>
      <Group title="Sector">
        <div className="space-y-0.5">
          {sectors.map((s) => (
            <Check key={s} label={s} checked={f.sectors.includes(s)} onChange={() => set({ ...f, sectors: toggle(f.sectors, s) })} />
          ))}
        </div>
        <More count={SECTORS.length - 6} open={allSectors} onClick={() => setAllSectors((o) => !o)} />
      </Group>

      <Group title="Live status">
        <Segmented value={f.live} options={[["", "Any"], ["live", "Live"], ["not", "Not live"]]} onChange={(live) => set({ ...f, live })} />
      </Group>

      <Group title="User engagement">
        {([["active", "Has active users"], ["growing", "Growing month-over-month"], ["none", "No users yet"]] as const).map(([v, label]) => (
          <Check key={v} label={label} checked={f.engagement.includes(v)} onChange={() => set({ ...f, engagement: toggle(f.engagement, v) })} />
        ))}
      </Group>

      <Group title="Stage">
        <div className="flex flex-wrap gap-1.5">
          {STAGES.map((s) => (
            <Pill key={s} label={s} on={f.stages.includes(s)} onClick={() => set({ ...f, stages: toggle(f.stages, s) })} />
          ))}
        </div>
      </Group>

      <Group title="Hackathon">
        <div className="space-y-2">
          <Select label="Any event" value={f.event} options={facets.events} onChange={(event) => set({ ...f, event })} />
          <Select label="Any year" value={f.year} options={facets.years} onChange={(year) => set({ ...f, year })} />
          <div className="flex flex-wrap gap-1.5 pt-1">
            {PLACEMENTS.map((p) => (
              <Pill key={p} label={p} on={f.placements.includes(p)} onClick={() => set({ ...f, placements: toggle(f.placements, p) })} />
            ))}
          </div>
        </div>
      </Group>

      <Group title="Team location">
        <div className="space-y-2">
          <Segmented
            value={f.location}
            options={[["", "Anywhere"], ["inside", "Dhaka"], ["outside", "Outside"]]}
            onChange={(location) => set({ ...f, location })}
          />
          <Select label="Any district" value={f.district} options={facets.districts} onChange={(district) => set({ ...f, district })} />
        </div>
      </Group>

      <Group title="Tech stack">
        <div className="flex flex-wrap gap-1.5">
          {tech.map((t) => (
            <Pill key={t} label={t} on={f.tech.includes(t)} onClick={() => set({ ...f, tech: toggle(f.tech, t) })} />
          ))}
        </div>
        {facets.tech.length > 10 && <More count={facets.tech.length - 10} open={allTech} onClick={() => setAllTech((o) => !o)} />}
      </Group>

      <Group title="GitHub repo">
        <Segmented value={f.repo} options={[["", "Any"], ["yes", "Has repo"], ["no", "No repo"]]} onChange={(repo) => set({ ...f, repo })} />
      </Group>

      <Group title="Verification">
        {([["verified", "Organizer verified"], ["flags", "Has open verification flags"], ["clean", "No flags"]] as const).map(([v, label]) => (
          <Check key={v} label={label} checked={f.verify.includes(v)} onChange={() => set({ ...f, verify: toggle(f.verify, v) })} />
        ))}
      </Group>
    </div>
  );
}
