import type { Metadata } from "next";
import { Suspense } from "react";
import { BrowseView } from "@/components/browse/browse-view";
import { INVESTORS, POSTER } from "@/lib/data/mock/investors";
import { PROJECTS, PROMOTED_SLUGS } from "@/lib/data/mock/projects";
import { DemoTag } from "@/components/layout/prototype";

export const metadata: Metadata = { title: "Browse projects" };

export default function BrowsePage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 pt-10 pb-24 md:px-6">
      <header className="mb-8 grid gap-3 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="flex flex-wrap items-center gap-3 font-mono text-xs text-accent-600">Browse <DemoTag className="font-sans" /></p>
          <h1 className="mt-2 text-3xl font-bold tracking-tighter text-zinc-950 md:text-[2.75rem] md:leading-[1.1]">Find a project worth backing</h1>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-zinc-500 md:text-right">
          Search is free and unlimited. Type a name, or describe what you want in plain words, then press Enter.
        </p>
      </header>
      {/* useSearchParams needs a Suspense boundary; the fallback is the loading skeleton. */}
      <Suspense fallback={<BrowseSkeleton />}>
        <BrowseData />
      </Suspense>
    </div>
  );
}

// Front-end prototype: sample data from lib/data/mock; search, filters and sorting run in the browser.
function BrowseData() {
  const promotedIds = PROMOTED_SLUGS.map((slug) => PROJECTS.find((p) => p.slug === slug)!.id);
  return <BrowseView projects={PROJECTS} investors={INVESTORS} promotedIds={promotedIds} poster={POSTER} />;
}

function BrowseSkeleton() {
  const block = "relative overflow-hidden rounded-[1.25rem] bg-zinc-200/60";
  return (
    <div aria-busy aria-label="Loading projects">
      <div className="h-16 rounded-2xl bg-zinc-200/60" />
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[264px_1fr]">
        <div className="hidden space-y-3 lg:block">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="h-5 rounded-full bg-zinc-200/60" style={{ width: `${55 + ((i * 17) % 40)}%` }} />
          ))}
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className={`${block} h-80`}>
              <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/60 to-transparent" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
