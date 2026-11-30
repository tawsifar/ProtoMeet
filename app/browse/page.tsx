import type { Metadata } from "next";
import { BrowseView } from "@/components/browse/browse-view";
import { POSTER } from "@/lib/data/mock/investors";
import { PROJECTS, PROMOTED_SLUGS } from "@/lib/data/mock/projects";

export const metadata: Metadata = { title: "Browse projects" };

export default function BrowsePage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 pt-10 pb-24 md:px-6">
      <header className="mb-8 grid gap-3 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="font-mono text-xs text-accent-600">Browse</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tighter text-zinc-950 md:text-[2.75rem] md:leading-[1.1]">Find a project worth backing</h1>
        </div>
        <p className="max-w-sm text-sm leading-relaxed text-zinc-500 md:text-right">
          Search is free and unlimited. Type a name, or describe what you want in plain words, then press Enter.
        </p>
      </header>
      <BrowseView projects={PROJECTS} promotedSlugs={PROMOTED_SLUGS} poster={POSTER} />
    </div>
  );
}
