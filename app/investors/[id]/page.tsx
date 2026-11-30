import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowRight, MapPin, Wallet } from "@phosphor-icons/react/dist/ssr";
import { INVESTORS, POSTER } from "@/lib/data/mock/investors";
import { PROJECTS } from "@/lib/data/mock/projects";
import { DemoTag } from "@/components/layout/prototype";
import { ProjectActions } from "@/components/project/detail/project-actions";

export const metadata: Metadata = { title: "Investor" };

// Front-end prototype: investor profiles come from the sample data in lib/data/mock.
export function generateStaticParams() {
  return INVESTORS.map((i) => ({ id: i.id }));
}

export default function InvestorPage({ params }: PageProps<"/investors/[id]">) {
  return (
    <div className="mx-auto max-w-5xl px-4 pt-10 pb-24 md:px-6">
      <Suspense fallback={<div className="h-80 animate-pulse rounded-[1.25rem] bg-zinc-200/60" />}>
        <Profile params={params} />
      </Suspense>
    </div>
  );
}

async function Profile({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [investors, projects, poster] = [INVESTORS, PROJECTS, POSTER];
  const inv = investors.find((i) => i.id === id);
  if (!inv) notFound();
  const fits = projects.filter((p) => p.sectors.some((s) => inv.sectors.includes(s)) && inv.stages.includes(p.stage)).slice(0, 4);
  const hasPoster = poster?.investorId === inv.id;

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link href="/browse" className="text-sm text-zinc-500 hover:text-zinc-900">Browse</Link>
        <DemoTag />
      </div>
      <header className="mt-6 grid gap-8 md:grid-cols-[auto_1fr] md:items-center">
        <span className="grid size-24 place-items-center rounded-[1.25rem] bg-accent-700 text-2xl font-semibold text-zinc-50">
          {inv.name.split(" ").map((w) => w[0]).slice(0, 2).join("")}
        </span>
        <div>
          <p className="text-sm text-zinc-500">Investor · discoverable to builders</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tighter text-zinc-950 md:text-[2.75rem] md:leading-[1.1]">{inv.name}</h1>
          <p className="mt-2 text-lg text-zinc-600">{inv.org}</p>
          <p className="mt-3 flex flex-wrap gap-4 text-sm text-zinc-500">
            <span className="inline-flex items-center gap-1.5"><MapPin size={15} /> {inv.district}</span>
            <span className="inline-flex items-center gap-1.5"><Wallet size={15} /> {inv.ticket}</span>
          </p>
        </div>
      </header>

      <div className="mt-8">
        <ProjectActions slug={`investor-${inv.id}`} name={inv.name} userId={inv.id} others={[]} mode="investor" />
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        <section className="rounded-[1.25rem] border border-zinc-200/70 bg-white p-6">
          <h2 className="text-xs font-medium tracking-wide text-zinc-500 uppercase">Interested in</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {inv.sectors.map((s) => <li key={s} className="rounded-full bg-accent-50 px-3 py-1.5 text-sm text-accent-700">{s}</li>)}
          </ul>
          <h2 className="mt-6 text-xs font-medium tracking-wide text-zinc-500 uppercase">Stages</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {inv.stages.map((s) => <li key={s} className="rounded-full bg-zinc-100 px-3 py-1.5 text-sm text-zinc-700">{s}</li>)}
          </ul>
        </section>
        {hasPoster ? (
          <section className="rounded-[1.25rem] bg-accent-700 p-6 text-zinc-50">
            <span className="text-[11px] text-accent-100">Sponsored</span>
            <p className="mt-3 text-xl leading-snug font-medium tracking-tight">{poster?.headline}</p>
          </section>
        ) : (
          <section className="rounded-[1.25rem] border border-zinc-200/70 bg-white p-6">
            <h2 className="text-xs font-medium tracking-wide text-zinc-500 uppercase">How to reach</h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-600">Send a connection request. Contact details are shared only after {inv.name.split(" ")[0]} accepts.</p>
          </section>
        )}
      </div>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">Projects that match these interests</h2>
        <ul className="mt-4 divide-y divide-zinc-200/80 border-y border-zinc-200/80">
          {fits.map((p) => (
            <li key={p.slug}>
              <Link href={`/projects/${p.slug}`} className="group flex items-center gap-4 py-4">
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">{p.name}</span>
                  <span className="block truncate text-sm text-zinc-500">{p.pitch}</span>
                </span>
                <span className="text-sm text-zinc-500">{p.stage}</span>
                <ArrowRight size={16} className="text-zinc-300 transition-transform group-hover:translate-x-1 group-hover:text-zinc-700" />
              </Link>
            </li>
          ))}
          {fits.length === 0 && <li className="py-6 text-sm text-zinc-500">No listed projects match yet.</li>}
        </ul>
        <p className="mt-3 text-xs text-zinc-400">Synthetic demo data</p>
      </section>
    </>
  );
}
