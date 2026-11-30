import type { Metadata } from "next";
import { Suspense } from "react";
import { DemoTag } from "@/components/layout/prototype";
import { ProjectForm } from "@/components/project/form/project-form";

export const metadata: Metadata = { title: "List a project" };

export default function NewProjectPage() {
  return (
    <div className="mx-auto max-w-[1180px] px-4 pt-10 pb-24 md:px-6">
      <p className="flex flex-wrap items-center gap-3 font-mono text-xs text-accent-600">New project <DemoTag className="font-sans" /></p>
      <h1 className="mt-2 text-3xl font-bold tracking-tighter text-zinc-950 md:text-[2.75rem] md:leading-[1.1]">List your project</h1>
      <p className="mt-3 max-w-[60ch] text-zinc-600">About ten minutes. Numbers you add are marked self-reported unless you attach proof. You can add screenshots after publishing.</p>
      <div className="mt-10">
        <Suspense fallback={<div className="h-96 animate-pulse rounded-[1.25rem] bg-zinc-200/60" />}>
          <NewForm />
        </Suspense>
      </div>
    </div>
  );
}

// Front-end prototype: no account yet, so the contact email starts empty.
function NewForm() {
  return <ProjectForm />;
}
