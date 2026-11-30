"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion } from "motion/react";
import { BookmarkSimple, MapPin, Scales, SealCheck, Sparkle, Trophy, Users } from "@phosphor-icons/react";
import clsx from "clsx";
import type { Project } from "@/lib/data";
import { ProjectCover } from "@/components/project/project-cover";

type Props = {
  project: Project;
  sponsored?: boolean;
  why?: string;
  saved?: boolean;
  onSave?: () => void;
  compared?: boolean;
  onCompare?: () => void;
};

export function ProjectCard({ project, sponsored, why, saved, onSave, compared, onCompare }: Props) {
  const ref = useRef<HTMLElement>(null);
  const latest = project.metrics.at(-1);
  const prev = project.metrics.at(-2);
  const growth = latest && prev ? ((latest.totalUsers - prev.totalUsers) / prev.totalUsers) * 100 : undefined;
  const hack = project.hackathons[0];

  // Spotlight follows the cursor via CSS variables, no re-render.
  function onMove(e: React.PointerEvent) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  return (
    <article
      ref={ref}
      onPointerMove={onMove}
      className={clsx(
        "group relative flex h-full flex-col overflow-hidden rounded-[1.25rem] border bg-white",
        "shadow-[0_1px_2px_rgba(16,27,22,0.04),0_16px_32px_-24px_rgba(20,71,50,0.28)] transition-[transform,box-shadow,border-color] duration-500 ease-out-expo",
        "hover:-translate-y-1 hover:shadow-[0_1px_2px_rgba(16,27,22,0.04),0_28px_48px_-26px_rgba(20,71,50,0.4)] has-[a:active]:scale-[0.99]",
        compared ? "border-accent-500 ring-2 ring-accent-100" : "border-zinc-200/70",
      )}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[1.25rem] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(360px circle at var(--mx) var(--my), rgba(47,138,100,0.09), transparent 60%)" }}
      />

      <div className="relative aspect-[16/10] overflow-hidden">
        <ProjectCover seed={project.coverSeed} name={project.name} image={project.cover} className="absolute inset-0" flush />

        {/* Quick preview on hover (PRD §4.3) */}
        <div className="absolute inset-0 flex translate-y-full flex-col justify-end gap-3 bg-white/90 p-4 backdrop-blur-md transition-transform duration-500 ease-out-expo group-hover:translate-y-0">
          <div>
            <div className="flex justify-between text-[11px] text-zinc-500">
              <span>Readiness Index</span>
              <span className="font-mono text-zinc-900">{project.readiness}/100</span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-zinc-200">
              <div className="h-full rounded-full bg-accent-500" style={{ width: `${project.readiness}%` }} />
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-2 text-[11px]">
            <div>
              <dt className="text-zinc-500">MAU</dt>
              <dd className="font-mono text-sm text-zinc-900">{latest ? latest.mau.toLocaleString("en-US") : "Not provided"}</dd>
            </div>
            <div>
              <dt className="text-zinc-500">Month-over-month</dt>
              <dd className={clsx("font-mono text-sm", growth === undefined ? "text-zinc-900" : growth >= 0 ? "text-accent-700" : "text-rose-700")}>
                {growth === undefined ? "Not provided" : `${growth >= 0 ? "+" : ""}${growth.toFixed(1)}%`}
              </dd>
            </div>
          </dl>
          {project.tags.length > 0 && (
            <p className="truncate font-mono text-[11px] text-zinc-500">{project.tags.join(" · ")}</p>
          )}
        </div>

        {sponsored && (
          <span className="absolute top-3 left-3 rounded-full bg-sun-500 px-2.5 py-1 text-[11px] font-medium text-white shadow-sm">
            Sponsored
          </span>
        )}

        {(onSave || onCompare) && (
          <div className="absolute top-3 right-3 z-10 flex gap-1.5">
            {onCompare && (
              <IconToggle on={!!compared} onClick={onCompare} label={compared ? "Remove from compare" : "Add to compare"}>
                <Scales size={16} weight={compared ? "fill" : "regular"} />
              </IconToggle>
            )}
            {onSave && (
              <IconToggle on={!!saved} onClick={onSave} label={saved ? "Remove from saved" : "Save project"}>
                <BookmarkSimple size={16} weight={saved ? "fill" : "regular"} />
              </IconToggle>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 px-4 pt-4 pb-4">
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          <span className="rounded-md bg-zinc-100 px-2 py-0.5 font-medium text-zinc-700">{project.stage}</span>
          {project.isLive && (
            <span className="inline-flex items-center gap-1.5 rounded-md bg-accent-50 px-2 py-0.5 font-medium text-accent-700">
              <span className="relative size-1.5">
                <span className="absolute inset-0 animate-breathe rounded-full bg-accent-500" />
                <span className="absolute inset-0 rounded-full bg-accent-500" />
              </span>
              Live
            </span>
          )}
          {project.sectors.map((s) => (
            <span key={s} className="rounded-md bg-accent-50/60 px-2 py-0.5 font-medium text-accent-700 ring-1 ring-accent-100">{s}</span>
          ))}
        </div>

        <div className="flex-1">
          <h3 className="flex items-center gap-1.5 text-lg font-semibold tracking-tight text-zinc-950">
            {/* Stretched link: the whole card opens the project, buttons sit above it. */}
            <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:rounded-[1.25rem] focus-visible:outline-none">
              {project.name}
            </Link>
            {hack?.verified && <SealCheck size={18} weight="fill" className="text-accent-600" aria-label="Organizer verified" />}
          </h3>
          <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-zinc-600">{project.pitch}</p>
          {why && (
            <p className="mt-2 flex items-start gap-1.5 text-xs text-accent-700">
              <Sparkle size={13} weight="fill" className="mt-px shrink-0" />
              <span>Matches: {why}</span>
            </p>
          )}
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-zinc-100 pt-3 text-xs text-zinc-500">
          {hack ? (
            <span className="inline-flex min-w-0 items-center gap-1.5">
              <Trophy size={14} className="shrink-0" />
              <span className="truncate">{hack.placement} · {hack.eventName} {hack.year}</span>
            </span>
          ) : (
            <span />
          )}
          <span className="inline-flex shrink-0 items-center gap-3">
            {project.outsideDhaka && (
              <span className="inline-flex items-center gap-1"><MapPin size={13} />{project.district}</span>
            )}
            <span className="inline-flex items-center gap-1 font-mono">
              <Users size={13} /> {latest ? latest.totalUsers.toLocaleString("en-US") : "0"}
            </span>
          </span>
        </div>
      </div>
    </article>
  );
}

function IconToggle({ on, onClick, label, children }: { on: boolean; onClick: () => void; label: string; children: React.ReactNode }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={on}
      title={label}
      whileTap={{ scale: 0.85 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
      className={clsx(
        "grid size-8 place-items-center rounded-full backdrop-blur transition-colors duration-300",
        on ? "bg-accent-700 text-zinc-50" : "bg-white/85 text-zinc-700 hover:bg-white",
      )}
    >
      {children}
    </motion.button>
  );
}
