import type { Metadata } from "next";
import { Suspense } from "react";
import { CompareView } from "@/components/compare/compare-view";
import { PROJECTS } from "@/lib/data/mock/projects";
import { DemoTag } from "@/components/layout/prototype";

export const metadata: Metadata = { title: "Compare projects" };

export default function ComparePage() {
  return (
    <div className="mx-auto max-w-[1180px] px-4 pt-10 pb-24 md:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs text-accent-600">Compare</p>
        <DemoTag />
      </div>
      <h1 className="mt-2 text-3xl font-bold tracking-tighter text-zinc-950 md:text-[2.75rem] md:leading-[1.1]">Two projects, side by side</h1>
      <p className="mt-3 max-w-[60ch] text-zinc-600">
        A similarity score with what is the same and what is different. There is no winner; read the evidence and decide.
      </p>
      <Suspense fallback={<div className="mt-10 h-96 animate-pulse rounded-[1.25rem] bg-zinc-200/60" />}>
        <CompareData />
      </Suspense>
    </div>
  );
}

// Front-end prototype: compares the sample projects. CompareView reads ?a= and ?b= from the URL.
function CompareData() {
  return <CompareView projects={PROJECTS} />;
}
