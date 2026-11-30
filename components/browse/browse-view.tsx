"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, FadersHorizontal, MagnifyingGlass, Scales, Sparkle, X } from "@phosphor-icons/react";
import clsx from "clsx";
import type { BrowseFilters, Investor, PosterAd as Poster, Project, SortKey, Suggestion } from "@/lib/data";
import { browse, facets as getFacets } from "@/lib/data/browse";
import { activeChips, EMPTY_FILTERS, parseFilters, SORT_LABELS, toQuery } from "@/lib/data/filters";
import type { Sector } from "@/lib/reference/taxonomy";
import { ProjectCard } from "@/components/project/project-card";
import { FilterPanel } from "@/components/browse/filter-panel";
import { SearchBox } from "@/components/browse/search-box";
import { toggleSave, useSaved } from "@/lib/client/saved";

const spring = { type: "spring", stiffness: 260, damping: 28 } as const;

type Props = { projects: Project[]; investors: Investor[]; promotedIds: string[]; poster?: Poster };

export function BrowseView({ projects, investors, promotedIds, poster }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const f = useMemo(() => parseFilters(sp), [sp]);
  const result = useMemo(() => browse(projects, f, promotedIds), [projects, f, promotedIds]);
  const facets = useMemo(() => getFacets(projects), [projects]);
  const chips = activeChips(f);

  // Saved and compare live in client memory only (Phase A).
  const saved = useSaved();
  const [compare, setCompare] = useState<string[]>([]);
  const [drawer, setDrawer] = useState(false);

  const set = (next: BrowseFilters) => {
    const q = toQuery(next);
    router.replace(q ? `${pathname}?${q}` : pathname, { scroll: false });
  };

  function onPick(s: Suggestion) {
    if (s.kind === "project") router.push(`/projects/${s.slug}`);
    else if (s.kind === "sector") set({ ...f, q: "", sectors: [...new Set([...f.sectors, s.label as Sector])] });
    else if (s.kind === "hackathon") set({ ...f, q: "", event: s.label });
    else router.push(`/investors/${s.id}`);
  }

  const toggleCompare = (id: string) =>
    setCompare((l) => (l.includes(id) ? l.filter((x) => x !== id) : [...l, id].slice(-2)));
  const compared = compare.map((slug) => projects.find((p) => p.slug === slug));

  const cardProps = (p: Project) => ({
    saved: saved.includes(p.id),
    onSave: () => toggleSave(p.id),
    compared: compare.includes(p.slug),
    onCompare: () => toggleCompare(p.slug),
  });


  return (
    <>
      <SearchBox key={f.q} initial={f.q} projects={projects} investors={investors} onSearch={(q) => set({ ...f, q })} onPick={onPick} />

      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[264px_1fr]">
        {/* Filters: sticky sidebar on desktop */}
        <aside className="hidden lg:block">
          <div data-lenis-prevent className="sticky top-24 max-h-[calc(100dvh-7rem)] overflow-y-auto overscroll-contain rounded-[1.25rem] border border-zinc-200/70 bg-white p-5 shadow-[0_16px_32px_-28px_rgba(20,71,50,0.3)] [scrollbar-width:thin]">
            <h2 className="mb-4 text-lg font-bold tracking-tight text-zinc-950">Filters</h2>
            <FilterPanel f={f} facets={facets} set={set} />
            {poster && <PosterAd headline={poster.headline} cta={poster.cta} who={`${poster.investorName}, ${poster.org}`} href={`/investors/${poster.investorId}`} />}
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
              {chips.length > 0 && <span className="rounded-full bg-accent-700 px-1.5 font-mono text-[11px] text-zinc-50">{chips.length}</span>}
            </button>
            <p className="text-sm text-zinc-500">
              <span className="font-mono text-zinc-900">{result.total}</span> {result.total === 1 ? "project" : "projects"}
            </p>
            {/* Sort as pill tabs (reference), the active pill slides between options */}
            <div role="radiogroup" aria-label="Sort by" className="ml-auto flex flex-wrap gap-1 rounded-full bg-white p-1 ring-1 ring-zinc-200/80">
              {(Object.entries(SORT_LABELS) as [SortKey, string][]).map(([k, label]) => (
                <button
                  key={k}
                  type="button"
                  role="radio"
                  aria-checked={f.sort === k}
                  onClick={() => set({ ...f, sort: k })}
                  className={clsx("relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors", f.sort === k ? "text-white" : "text-zinc-600 hover:text-zinc-950")}
                >
                  {f.sort === k && <motion.span layoutId="sort-pill" transition={spring} className="absolute inset-0 rounded-full bg-accent-700" />}
                  <span className="relative">{label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Active filter chips */}
          <AnimatePresence initial={false}>
            {chips.length > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <ul className="flex flex-wrap items-center gap-2 pt-4">
                  <AnimatePresence initial={false}>
                    {chips.map((c) => (
                      <motion.li key={c.label} layout initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} transition={spring}>
                        <button
                          type="button"
                          onClick={() => set(c.next)}
                          aria-label={`Remove filter ${c.label}`}
                          className="group inline-flex items-center gap-1.5 rounded-full bg-accent-50 py-1 pr-2 pl-3 text-xs text-accent-700 ring-1 ring-accent-100 transition hover:bg-accent-100 active:scale-95"
                        >
                          {c.label}
                          <X size={12} className="transition-transform duration-300 group-hover:rotate-90" />
                        </button>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                  <li>
                    <button type="button" onClick={() => set({ ...EMPTY_FILTERS, q: f.q, sort: f.sort })} className="px-2 text-xs text-zinc-500 underline-offset-4 hover:text-zinc-900 hover:underline">
                      Clear all
                    </button>
                  </li>
                </ul>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Smart search header */}
          {f.q && (
            <motion.div
              key={f.q}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-zinc-200/80 bg-white px-4 py-3"
            >
              <p className="flex items-center gap-2 text-sm text-zinc-700">
                <Sparkle size={16} weight="fill" className="text-accent-500" />
                Smart search for <span className="font-medium text-zinc-950">&ldquo;{f.q}&rdquo;</span>
              </p>
              <span className="rounded-full bg-zinc-100 px-2.5 py-1 font-mono text-[11px] text-zinc-500">Sample results · AI search not connected yet</span>
            </motion.div>
          )}

          {/* Exact match pinned first */}
          {result.exact && (
            <section className="mt-6">
              <h2 className="mb-3 text-sm font-medium text-zinc-900">Exact match</h2>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
                <ProjectCard project={result.exact} why="Name match" {...cardProps(result.exact)} />
              </div>
              {result.items.length > 0 && <h2 className="mt-10 mb-3 text-sm font-medium text-zinc-900">Similar projects</h2>}
            </section>
          )}

          {/* Results */}
          {result.items.length > 0 ? (
            <motion.ul layout className={clsx("grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3", !result.exact && "mt-6")}>
              <AnimatePresence mode="popLayout" initial={false}>
                {result.items.map((it, i) => (
                  <motion.li
                    key={`${it.project.id}-${it.sponsored ? "ad" : "org"}`}
                    layout
                    initial={{ opacity: 0, y: 16, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1, transition: { ...spring, delay: Math.min(i, 8) * 0.03 } }}
                    exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
                    transition={spring}
                  >
                    <ProjectCard project={it.project} sponsored={it.sponsored} why={it.why} {...cardProps(it.project)} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          ) : (
            !result.exact && <EmptyState onClear={() => set(EMPTY_FILTERS)} />
          )}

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
                <FilterPanel f={f} facets={facets} set={set} />
              </div>
              <div className="border-t border-zinc-100 p-4">
                <button type="button" onClick={() => setDrawer(false)} className="h-12 w-full rounded-full bg-accent-700 text-sm font-medium text-zinc-50 active:scale-[0.98]">
                  Show {result.total} projects
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Compare tray */}
      <AnimatePresence>
        {compare.length > 0 && (
          <motion.div
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 120, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="fixed inset-x-4 bottom-5 z-40 mx-auto flex max-w-xl items-center gap-3 rounded-full bg-accent-700 py-2 pr-2 pl-5 text-zinc-50 shadow-[0_24px_48px_-16px_rgba(24,24,27,0.6)]"
          >
            <Scales size={18} className="shrink-0 text-accent-500" />
            <p className="min-w-0 flex-1 truncate text-sm">
              {compared.map((p) => p?.name).join(" vs ")}
              {compare.length === 1 && <span className="text-zinc-400"> · pick one more</span>}
            </p>
            <button type="button" onClick={() => setCompare([])} className="px-2 text-xs text-zinc-400 hover:text-zinc-50">Clear</button>
            <Link
              href={compare.length === 2 ? `/compare?a=${compared[0]?.slug}&b=${compared[1]?.slug}` : "#"}
              aria-disabled={compare.length < 2}
              className={clsx(
                "inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-sm font-medium transition-[background-color,transform,opacity] duration-300 active:scale-95",
                compare.length === 2 ? "bg-white text-zinc-950 hover:bg-zinc-100" : "pointer-events-none bg-white/10 text-zinc-400",
              )}
            >
              Compare <ArrowRight size={14} weight="bold" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function PosterAd({ headline, cta, who, href }: { headline: string; cta: string; who: string; href: string }) {
  return (
    <Link
      href={href}
      className="group mt-6 block rounded-3xl bg-accent-700 p-5 text-zinc-50 transition-transform duration-500 ease-out-expo hover:-translate-y-0.5 active:scale-[0.98]"
    >
      <span className="text-[11px] text-accent-100">Sponsored</span>
      <p className="mt-2 text-[15px] leading-snug font-medium tracking-tight">{headline}</p>
      <p className="mt-2 text-xs text-accent-100">{who}</p>
      <span className="mt-4 inline-flex items-center gap-1.5 text-xs text-accent-100">
        {cta}
        <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

function EmptyState({ onClear }: { onClear: () => void }) {
  return (
    <div className="mt-6 grid place-items-center rounded-[1.25rem] border border-dashed border-zinc-300 px-6 py-20 text-center">
      <span className="grid size-14 place-items-center rounded-2xl bg-white text-zinc-400 ring-1 ring-zinc-200">
        <MagnifyingGlass size={24} />
      </span>
      <h2 className="mt-5 text-lg font-semibold tracking-tight">No projects match these filters</h2>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-500">
        Remove a filter or two, or search in plain words like &ldquo;agri prototype outside dhaka&rdquo;.
      </p>
      <button
        type="button"
        onClick={onClear}
        className="mt-6 h-10 rounded-full bg-accent-700 px-5 text-sm font-medium text-zinc-50 transition hover:bg-accent-800 active:scale-[0.97]"
      >
        Clear all filters
      </button>
    </div>
  );
}
