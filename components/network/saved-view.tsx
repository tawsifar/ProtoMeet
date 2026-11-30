"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { BookmarkSimple, DownloadSimple, MagnifyingGlass } from "@phosphor-icons/react";
import type { Project } from "@/lib/data";
import { toggleSave, useSaved } from "@/lib/client/saved";
import { ProjectCard } from "@/components/project/project-card";

type Props = { projects: Project[]; searches: { id: string; label: string; href: string }[]; premium: boolean };

export function SavedView({ projects, searches, premium }: Props) {
  const saved = useSaved();
  const list = projects.filter((p) => saved.includes(p.id));

  return (
    <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_300px]">
      <section>
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold tracking-tight">Projects <span className="font-mono text-sm text-zinc-400">{list.length}</span></h2>
          <button
            type="button"
            disabled={!premium || list.length === 0}
            onClick={() => {
              const esc = (x: string) => `"${x.replace(/"/g, '""')}"`;
              const rows = [["Name", "Stage", "District", "Sectors", "Total users", "Link"], ...list.map((p) => [p.name, p.stage, p.district, p.sectors.join("; "), String(p.metrics.at(-1)?.totalUsers ?? ""), `${location.origin}/projects/${p.slug}`])];
              const a = document.createElement("a");
              a.href = URL.createObjectURL(new Blob([rows.map((r) => r.map(esc).join(",")).join("\n")], { type: "text/csv" }));
              a.download = "protomeet-shortlist.csv";
              a.click();
              URL.revokeObjectURL(a.href);
            }}
            title={premium ? "Download your shortlist" : "CSV export is part of Investor Premium"}
            className="inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-sm ring-1 ring-zinc-200 transition hover:bg-white active:scale-95 disabled:opacity-40"
          >
            <DownloadSimple size={15} /> Export CSV{!premium && " · Premium"}
          </button>
        </div>
        {list.length === 0 ? (
          <div className="mt-6 grid place-items-center rounded-[1.25rem] border border-dashed border-zinc-300 px-6 py-20 text-center">
            <span className="grid size-14 place-items-center rounded-2xl bg-white text-zinc-400 ring-1 ring-zinc-200"><BookmarkSimple size={24} /></span>
            <p className="mt-5 font-medium">Nothing saved yet</p>
            <p className="mt-1 text-sm text-zinc-500">Tap the bookmark on any project card to keep it here.</p>
            <Link href="/browse" className="mt-6 inline-flex h-10 items-center rounded-full bg-accent-700 px-5 text-sm text-zinc-50 transition active:scale-95">Browse projects</Link>
          </div>
        ) : (
          <ul className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map((p) => (
                <motion.li key={p.slug} layout exit={{ opacity: 0, scale: 0.95 }}>
                  <ProjectCard project={p} saved onSave={() => toggleSave(p.id)} />
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
      </section>

      <aside>
        <h2 className="text-lg font-semibold tracking-tight">Saved searches</h2>
        <ul className="mt-6 space-y-2">
          {searches.map((s) => (
            <li key={s.id}>
              <Link href={s.href} className="group flex items-center gap-3 rounded-2xl border border-zinc-200/70 bg-white p-4 text-sm transition hover:border-zinc-300">
                <MagnifyingGlass size={16} className="text-zinc-400" />
                <span className="flex-1 truncate">{s.label}</span>
              </Link>
            </li>
          ))}
        </ul>
        {searches.length === 0 && <p className="mt-3 text-sm text-zinc-500">No saved searches yet.</p>}
        <p className="mt-3 text-xs text-zinc-500">Saving searches is part of Investor Premium.</p>
      </aside>
    </div>
  );
}
