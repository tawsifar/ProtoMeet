import type { Metadata } from "next";
import { Workspace } from "@/components/layout/workspace";
import { SavedView } from "@/components/network/saved-view";
import { DemoTag } from "@/components/layout/prototype";
import { PROJECTS } from "@/lib/data/mock/projects";
import { INVESTOR } from "@/lib/data/mock/workspace";

export const metadata: Metadata = { title: "Saved" };

// Front-end prototype: the shortlist lives in browser memory; saved searches are sample data.
export default function SavedPage() {
  return (
    <Workspace>
      <p className="flex flex-wrap items-center gap-3 font-mono text-xs text-accent-600">Saved <DemoTag className="font-sans" /></p>
      <h1 className="mt-2 text-3xl font-bold tracking-tighter text-zinc-950 md:text-[2.75rem] md:leading-[1.1]">Your shortlist</h1>
      <SavedView projects={PROJECTS} searches={INVESTOR.searches} premium={false} />
    </Workspace>
  );
}
