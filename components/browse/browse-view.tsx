"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, FadersHorizontal, X } from "@phosphor-icons/react";
import clsx from "clsx";
import type { BrowseFilters, PosterAd as Poster, Project } from "@/lib/data";
import { ProjectCard } from "@/components/project/project-card";
import { FilterPanel } from "@/components/browse/filter-panel";
import { SearchBox } from "@/components/browse/search-box";

const spring = { type: "spring", stiffness: 260, damping: 28 } as const;

// Front-end prototype: filters, sort and search are shown as designed but do not change the list yet.
const FILTERS: BrowseFilters = {
  q: "", sectors: [], live: "", engagement: [], stages: [], event: "", year: "",
  placements: [], location: "", district: "", tech: [], repo: "", verify: [], sort: "best",
};
const SORTS = ["Best match", "Newest", "Most users", "Fastest growth", "Readiness Index"];
const noop = () => {};
const uniq = (list: string[]) => [...new Set(list)].sort();

type Props = { projects: Project[]; promotedSlugs: string[]; poster?: Poster };

export function BrowseView({ projects, promotedSlugs, poster }: Props) {
  const [drawer, setDrawer] = useState(false);
  const facets = {
    events: uniq(projects.flatMap((p) => p.hackathons.map((h) => h.eventName))),
    years: uniq(projects.flatMap((p) => p.hackathons.map((h) => String(h.year)))),
    districts: uniq(projects.map((p) => p.district)),
    tech: uniq(projects.flatMap((p) => p.tags)),
  };
  // Sponsored cards sit first and after every fifth result, as in the final layout.
  const sponsored = projects.filter((p) => promotedSlugs.includes(p.slug));
  const items = projects.flatMap((p, i) => {
    const ad = i % 5 === 0 ? sponsored[i / 5] : undefined;
    return ad ? [{ project: ad, sponsored: true }, { project: p, sponsored: false }] : [{ project: p, sponsored: false }];
  });

  return (
    <>
      <SearchBox />

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[264px_1fr]">
        {/* Filters: sticky sidebar on desktop */}
        <aside className="hidden lg:block">
          <div data-lenis-prevent className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain rounded-[1.25rem] border border-zinc-200/70 bg-white p-5 shadow-[0_16px_32px_-28px_rgba(20,71,50,0.3)] [scrollbar-width:thin]">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-zinc-950">Filters</h2>
            <FilterPanel f={FILTERS} facets={facets} set={noop} />
            {poster && <PosterAd headline={poster.headline} cta={poster.cta} who={`${poster.investorName}, ${poster.org}`} />}
          </div>
        </aside>

        <div className="min-w-0">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawer(true)}
              className="inline-flex h-9 items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 text-sm text-zinc-800 transition active:scale-95 lg:hidden"
            >
              <FadersHorizontal size={16} /> Filters
            </button>
            <p className="text-sm text-zinc-500">
              <span className="font-mono text-zinc-900">{projects.length}</span> projects
            </p>
            <div role="radiogroup" aria-label="Sort by" className="ml-auto flex flex-wrap gap-1 rounded-full bg-white p-1 ring-1 ring-zinc-200/80">
              {SORTS.map((label, i) => (
                <button
                  key={label}
                  type="button"
                  role="radio"
                  aria-checked={i === 0}
                  className={clsx("relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors", i === 0 ? "bg-accent-700 text-white" : "text-zinc-600 hover:text-zinc-950")}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <ul className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {items.map((it, i) => (
              <motion.li
                key={`${it.project.id}-${it.sponsored ? "ad" : "org"}`}
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1, transition: { ...spring, delay: Math.min(i, 8) * 0.03 } }}
              >
                <ProjectCard project={it.project} sponsored={it.sponsored} />
              </motion.li>
            ))}
          </ul>

          <p className="mt-8 font-mono text-xs text-zinc-400">Synthetic demo data · Sponsored cards never change the order of other results</p>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {drawer && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawer(false)}
              className="fixed inset-0 z-50 bg-zinc-950/30 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              role="dialog"
              aria-label="Filters"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 34 }}
              className="fixed inset-x-0 bottom-0 z-50 flex max-h-[85dvh] flex-col rounded-t-[1.25rem] bg-white lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-zinc-100 px-5 py-4">
                <p className="font-semibold tracking-tight">Filters</p>
                <button type="button" onClick={() => setDrawer(false)} aria-label="Close filters" className="grid size-9 place-items-center rounded-full bg-zinc-100 active:scale-90">
                  <X size={16} />
                </button>
              </div>
              <div data-lenis-prevent className="overflow-y-auto px-5 py-5">
                <FilterPanel f={FILTERS} facets={facets} set={noop} />
              </div>
              <div className="border-t border-zinc-100 p-4">
                <button type="button" onClick={() => setDrawer(false)} className="h-12 w-full rounded-full bg-accent-700 text-sm font-medium text-zinc-50 active:scale-[0.98]">
                  Show {projects.length} projects
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function PosterAd({ headline, cta, who }: { headline: string; cta: string; who: string }) {
  return (
    <div className="group mt-6 block rounded-3xl bg-accent-700 p-5 text-zinc-50">
      <span className="text-[11px] text-accent-100">Sponsored</span>
      <p className="mt-2 text-[15px] leading-snug font-medium tracking-tight">{headline}</p>
      <p className="mt-2 text-xs text-accent-100">{who}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-xs text-accent-100">
        {cta}
        <ArrowRight size={12} />
      </span>
    </div>
  );
}
