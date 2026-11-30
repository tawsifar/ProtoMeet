import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  ArrowUpRight, CaretRight, Certificate, Clock, FilePdf, GitBranch, Globe, MapPin, SealCheck,
  Sparkle, Star, Trophy, UsersThree, VideoCamera,
} from "@phosphor-icons/react/dist/ssr";
import clsx from "clsx";
import { ai } from "@/lib/data";
import { DETAILS } from "@/lib/data/mock/details";
import { PROJECTS } from "@/lib/data/mock/projects";
import { DemoTag } from "@/components/layout/prototype";
import { ProjectCover } from "@/components/project/project-cover";
import { ProjectActions } from "@/components/project/detail/project-actions";
import { AiInsights } from "@/components/project/detail/ai-insights";
import { DetailTabs } from "@/components/project/detail/detail-tabs";
import { RevenueChart, UsersChart } from "@/components/project/detail/lazy-charts";
import { AppIcon } from "@/components/ui/app-icon";

// Front-end prototype: every project page is built from the sample data in lib/data/mock.
const getProject = (slug: string) => PROJECTS.find((p) => p.slug === slug);

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: p.name, description: p.pitch } : {};
}

const STATUS = {
  Built: "bg-accent-50 text-accent-700",
  "In progress": "bg-amber-50 text-amber-800",
  Planned: "bg-zinc-100 text-zinc-600",
};

const fmt = (n: number) => n.toLocaleString("en-US");

function Section({ title, aside, children, className }: { title: string; aside?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section className={clsx("border-t border-zinc-200/80 pt-10", className)}>
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="text-xl font-semibold tracking-tight md:text-2xl">{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  );
}

// URL data is read inside Suspense so navigation can show the skeleton instantly (Next 16 partial prefetching).
export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <ProjectDetail params={params} />
    </Suspense>
  );
}

function DetailSkeleton() {
  const bar = "rounded-full bg-zinc-200/70";
  return (
    <div aria-busy aria-label="Loading project" className="mx-auto max-w-[1280px] px-4 pt-8 pb-24 md:px-6">
      <div className={`${bar} h-4 w-40`} />
      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div className="space-y-5">
          <div className={`${bar} h-6 w-64`} />
          <div className="h-14 w-2/3 rounded-2xl bg-zinc-200/70" />
          <div className={`${bar} h-5 w-1/2`} />
          <div className="flex gap-2">{[0, 1, 2, 3].map((i) => <div key={i} className={`${bar} h-11 w-28`} />)}</div>
        </div>
        <div className="relative hidden aspect-[4/3] overflow-hidden rounded-2xl bg-zinc-200/70 lg:block">
          <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-transparent via-white/60 to-transparent" />
        </div>
      </div>
      <div className="mt-14 h-48 rounded-[1.25rem] bg-zinc-200/70" />
    </div>
  );
}

async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const base = getProject(slug);
  if (!base) notFound();
  const d = DETAILS[slug];
  // Visitors are signed out in the prototype, so only public revenue is shown.
  const p = { ...base, metrics: base.metrics.map((m) => ({ ...m, revenueBdt: d.revenueVisibility === "public" ? m.revenueBdt : undefined })) };

  const latest = p.metrics.at(-1);
  const prev = p.metrics.at(-2);
  const growth = latest && prev ? ((latest.totalUsers - prev.totalUsers) / prev.totalUsers) * 100 : undefined;
  const hasRevenue = p.metrics.some((m) => m.revenueBdt);
  const readiness = ai.readiness(slug);
  const others = PROJECTS.filter((x) => x.slug !== slug).map((x) => ({ slug: x.slug, name: x.name }));

  return (
    <article className="mx-auto max-w-[1280px] px-4 pt-8 pb-24 md:px-6">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm text-zinc-500">
        <Link href="/browse" className="transition-colors hover:text-zinc-900">Browse</Link>
        <CaretRight size={12} />
        <span className="text-zinc-900">{p.name}</span>
        <DemoTag className="ml-auto" />
      </nav>

      {/* 1. Header */}
      <header className="mt-6 grid items-center gap-8 lg:grid-cols-[1fr_minmax(0,460px)] lg:gap-12">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-md bg-accent-700 px-2.5 py-1 font-medium text-zinc-50">{p.stage}</span>
            {p.isLive && (
              <span className="inline-flex items-center gap-1.5 rounded-md bg-accent-50 px-2.5 py-1 font-medium text-accent-700">
                <span className="relative size-1.5">
                  <span className="absolute inset-0 animate-breathe rounded-full bg-accent-500" />
                  <span className="absolute inset-0 rounded-full bg-accent-500" />
                </span>
                Live
              </span>
            )}
            {p.sectors.map((s) => (
              <Link key={s} href={`/browse?sectors=${encodeURIComponent(s)}`} className="rounded-md bg-accent-50/60 px-2.5 py-1 font-medium text-accent-700 ring-1 ring-accent-100 transition-colors hover:bg-accent-100">
                {s}
              </Link>
            ))}
            <span className="inline-flex items-center gap-1 px-1 text-zinc-500">
              <MapPin size={13} /> {p.district}{p.outsideDhaka && " · Outside Dhaka"}
            </span>
          </div>
          <h1 className="mt-5 flex items-center gap-3 text-4xl font-bold tracking-tighter text-zinc-950 md:text-6xl">
            {p.name}
            {p.hackathons.some((h) => h.verified) && <SealCheck size={34} weight="fill" className="shrink-0 text-accent-600" aria-label="Organizer verified" />}
          </h1>
          <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-zinc-600">{p.pitch}</p>
          {/* Stat chips (reference: views / saves / interest), from data already on this page */}
          <dl className="mt-6 flex flex-wrap gap-3">
            {[
              { icon: "star" as const, value: `${p.readiness}/100`, label: "Readiness", tint: "bg-accent-50" },
              { icon: "conference-call" as const, value: latest ? fmt(latest.totalUsers) : "0", label: "Users", tint: "bg-rose-50" },
              ...(p.hackathons[0] ? [{ icon: "trophy" as const, value: p.hackathons[0].placement, label: `${p.hackathons[0].eventName} ${p.hackathons[0].year}`, tint: "bg-sun-50" }] : []),
            ].map(({ icon, value, label, tint }) => (
              <div key={label} className="flex items-center gap-3 rounded-2xl border border-zinc-200/70 bg-white py-2.5 pr-4 pl-2.5 shadow-[0_10px_24px_-20px_rgba(20,71,50,0.4)]">
                <span className={clsx("grid size-11 place-items-center rounded-xl", tint)}><AppIcon name={icon} size={28} /></span>
                <div className="flex flex-col-reverse">
                  <dt className="max-w-[16ch] truncate text-xs text-zinc-500">{label}</dt>
                  <dd className="text-base font-bold tracking-tight text-zinc-950">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
          <div className="mt-7">
            <ProjectActions slug={slug} projectId={p.id} name={p.name} others={others} />
          </div>
        </div>
        <ProjectCover seed={p.coverSeed} name={p.name} image={p.cover} priority sizes="460px" className="relative hidden aspect-[4/3] shadow-[0_30px_60px_-30px_rgba(20,71,50,0.45)] lg:block" />
      </header>

      <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0">
          <DetailTabs
            tabs={[
              { id: "overview", label: "Overview", content: (
<div className="space-y-14">
          {/* 2. AI Project Brief (free) */}
          <section className="relative overflow-hidden rounded-[1.25rem] bg-accent-700 p-7 text-zinc-50 md:p-9">
            <div aria-hidden className="absolute -top-20 -right-16 size-64 rounded-full bg-accent-400/30 blur-3xl" />
            <p className="relative flex flex-wrap items-center justify-between gap-3 text-xs text-accent-100">
              <span className="inline-flex items-center gap-2">
                <Sparkle size={14} weight="fill" className="text-sun-500" /> AI summary from the team&apos;s own data · Free
              </span>
              <span className="font-mono">Sample output · AI not connected yet</span>
            </p>
            <p className="relative mt-5 max-w-[68ch] text-lg leading-relaxed text-zinc-100">{ai.brief(slug)}</p>
          </section>

          {/* Problem and users */}
          <div className="grid gap-8 md:grid-cols-[1.3fr_1fr]">
            <div>
              <h2 className="text-xs font-medium tracking-wide text-zinc-500 uppercase">Problem</h2>
              <p className="mt-3 leading-relaxed text-zinc-800">{d.problem}</p>
            </div>
            <div>
              <h2 className="text-xs font-medium tracking-wide text-zinc-500 uppercase">Built for</h2>
              <p className="mt-3 leading-relaxed text-zinc-800">{d.targetUsers}</p>
            </div>
          </div>

          {/* Screenshots the team uploaded */}
          {d.images && d.images.length > 0 && (
            <Section title="Screenshots" aside={<span className="text-sm text-zinc-500">From the team</span>}>
              <ul className="grid gap-4 sm:grid-cols-2">
                {d.images.map((img) => (
                  <li key={img.url}>
                    <figure>
                      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-zinc-100">
                        <Image src={img.url} alt={img.caption || `${p.name} screenshot`} fill sizes="(min-width: 1024px) 420px, 100vw" className="object-cover" />
                      </div>
                      {img.caption && <figcaption className="mt-2 text-sm text-zinc-600">{img.caption}</figcaption>}
                    </figure>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {/* 4. Features & scope */}
          <Section title="Features & scope" aside={<span className="text-sm text-zinc-500">According to the team</span>}>
            <ul className="divide-y divide-zinc-200/80 border-y border-zinc-200/80">
              {d.features.map((f) => (
                <li key={f.title} className="grid gap-2 py-4 sm:grid-cols-[1fr_auto] sm:items-center">
                  <div>
                    <p className="font-medium tracking-tight">{f.title}</p>
                    <p className="mt-0.5 text-sm text-zinc-600">{f.description}</p>
                  </div>
                  <span className={clsx("w-fit rounded-full px-2.5 py-1 text-xs font-medium", STATUS[f.status])}>{f.status}</span>
                </li>
              ))}
            </ul>
          </Section>

</div>
              ) },
              { id: "traction", label: "Traction", content: (
<div className="space-y-14">
          {/* 5. Traction */}
          <Section
            title="Traction"
            aside={
              <span className={clsx("rounded-full px-2.5 py-1 text-xs", d.proofAttached ? "bg-accent-50 text-accent-700" : "bg-zinc-100 text-zinc-600")} title="Proof is attached by the team and is not machine-verified.">
                {d.proofAttached ? "Proof attached" : "Self-reported"}
              </span>
            }
          >
            {p.metrics.length === 0 ? (
              <div className="rounded-[1.25rem] border border-dashed border-zinc-300 px-6 py-12 text-center">
                <p className="font-medium">No traction data yet</p>
                <p className="mt-1 text-sm text-zinc-500">The team has not added monthly users or revenue.</p>
              </div>
            ) : (
              <div className="space-y-5">
                <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-zinc-200/70 sm:grid-cols-4">
                  {[
                    ["Total users", fmt(latest!.totalUsers)],
                    ["Monthly active", fmt(latest!.mau)],
                    ["Month-over-month", growth === undefined ? "Not provided" : `${growth >= 0 ? "+" : ""}${growth.toFixed(1)}%`],
                    ["Months reported", String(p.metrics.length)],
                  ].map(([k, v]) => (
                    <div key={k} className="bg-white p-5">
                      <dt className="text-xs text-zinc-500">{k}</dt>
                      <dd className="mt-1 font-mono text-2xl tracking-tight">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="rounded-3xl border border-zinc-200/70 bg-white p-5">
                  <p className="mb-3 flex items-center gap-4 text-xs text-zinc-500">
                    <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-4 rounded bg-accent-600" /> Total users</span>
                    <span className="inline-flex items-center gap-1.5"><span className="h-0.5 w-4 rounded border-t-2 border-dashed border-zinc-400" /> MAU</span>
                  </p>
                  <UsersChart metrics={p.metrics} />
                </div>
                {hasRevenue && (
                  <div className="rounded-3xl border border-zinc-200/70 bg-white p-5">
                    <p className="mb-3 flex justify-between text-xs text-zinc-500">
                      <span>Revenue (BDT)</span>
                      <span>{d.revenueVisibility === "public" ? "Public" : "Visible to investors"}</span>
                    </p>
                    <RevenueChart metrics={p.metrics} />
                  </div>
                )}
              </div>
            )}
          </Section>

</div>
              ) },
              { id: "hackathons", label: "Hackathons", content: (
<div className="space-y-14">
          {/* 6. Hackathon journey */}
          <Section title="Hackathon journey">
            <ol className="relative space-y-8 border-l border-zinc-200 pl-7">
              {p.hackathons.map((h) => (
                <li key={h.eventName} className="relative">
                  <span className="absolute top-1 -left-[35px] grid size-4 place-items-center rounded-full bg-accent-600 ring-4 ring-zinc-50" />
                  <p className="font-mono text-xs text-zinc-500">{h.year}</p>
                  <p className="mt-1 flex flex-wrap items-center gap-2 font-medium">
                    <Trophy size={16} className="text-accent-600" /> {h.placement} at {h.eventName}
                    {h.verified ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-accent-50 px-2 py-0.5 text-xs text-accent-700"><SealCheck size={12} weight="fill" /> Organizer verified</span>
                    ) : (
                      <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-500">Not verified</span>
                    )}
                  </p>
                  <p className="mt-1 text-sm text-zinc-500">First presented here.</p>
                </li>
              ))}
              <li className="relative">
                <span className="absolute top-1 -left-[35px] size-4 rounded-full bg-white ring-4 ring-zinc-50 outline outline-zinc-300" />
                <p className="font-mono text-xs text-zinc-500">{p.listedAt}</p>
                <p className="mt-1 font-medium">Listed on ProtoMeet</p>
              </li>
              {latest && (
                <li className="relative">
                  <span className="absolute top-1 -left-[35px] size-4 rounded-full bg-white ring-4 ring-zinc-50 outline outline-zinc-300" />
                  <p className="font-mono text-xs text-zinc-500">{latest.month}</p>
                  <p className="mt-1 font-medium">{fmt(latest.totalUsers)} users reported</p>
                </li>
              )}
            </ol>
          </Section>

</div>
              ) },
              { id: "ai", label: "AI Insights", content: (
<div className="space-y-14">
          {/* 8. AI Insights */}
          <Section title="AI Insights" aside={<span className="text-sm text-zinc-500">On demand · 1 credit each</span>}>
            <AiInsights slug={slug} deepCheck={ai.deepCheck(slug)} similar={ai.similar(slug)} />
          </Section>

</div>
              ) },
              { id: "team", label: "Team", content: (
<div className="space-y-14">
          {/* 7. Team */}
          <Section title="Team & representatives">
            <ul className="grid gap-3 sm:grid-cols-2">
              {d.team.map((m) => (
                <li key={m.name} className="flex items-center gap-3 rounded-2xl border border-zinc-200/70 bg-white p-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-zinc-100 text-sm font-medium text-zinc-700">
                    {m.name.replace("Dr. ", "").split(" ").map((w) => w[0]).slice(0, 2).join("")}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-medium">{m.name}</span>
                    <span className="block truncate text-sm text-zinc-500">{m.role}</span>
                  </span>
                  {m.representative && <span className="ml-auto shrink-0 rounded-full bg-accent-50 px-2 py-0.5 text-[11px] text-accent-700">{m.representative}</span>}
                </li>
              ))}
            </ul>
            {d.rolesNeeded.length > 0 && (
              <div className="mt-6">
                <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">Roles needed</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {d.rolesNeeded.map((r) => (
                    <li key={r} className="rounded-full border border-dashed border-zinc-300 px-3 py-1.5 text-sm text-zinc-700">{r}</li>
                  ))}
                </ul>
              </div>
            )}
          </Section>
</div>
              ) },
            ]}
          />
        </div>

        {/* Sidebar */}
        <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          {/* Readiness Index (free, our code) */}
          <div className="rounded-[1.25rem] border border-zinc-200/70 bg-white p-6">
            <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">Readiness Index</p>
            <p className="mt-2 font-mono text-5xl tracking-tight">
              {p.readiness}<span className="text-xl text-zinc-400">/100</span>
            </p>
            <ul className="mt-5 space-y-3">
              {readiness.map((r) => (
                <li key={r.label}>
                  <div className="flex justify-between text-xs">
                    <span className="text-zinc-600">{r.label}</span>
                    <span className="font-mono text-zinc-900">{r.score}/{r.max}</span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-zinc-100">
                    <div className="h-full rounded-full bg-accent-500" style={{ width: `${(r.score / r.max) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-zinc-500">
              Measures how complete, consistent and active the evidence is. Not a prediction of success and not investment advice.
            </p>
          </div>

          {/* 3. Links */}
          <div className="rounded-[1.25rem] border border-zinc-200/70 bg-white p-6">
            <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">Links</p>
            <ul className="mt-3 divide-y divide-zinc-100">
              {(
                [
                  ["live", "Live site", Globe],
                  ["repo", "GitHub repo", GitBranch],
                  ["video", "Demo video", VideoCamera],
                  ["deck", "Pitch deck", FilePdf],
                ] as const
              ).map(([k, label, Icon]) =>
                d.links[k] ? (
                  <li key={k}>
                    <a href={d.links[k]} data-demo="Sample link: in the full product this opens the team's own page." className="group flex items-center gap-3 py-3 text-sm text-zinc-800">
                      <Icon size={17} className="text-zinc-400" />
                      {label}
                      <ArrowUpRight size={14} className="ml-auto text-zinc-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </li>
                ) : (
                  <li key={k} className="flex items-center gap-3 py-3 text-sm text-zinc-400">
                    <Icon size={17} /> {label} <span className="ml-auto text-xs">Not provided</span>
                  </li>
                ),
              )}
            </ul>
            {d.repoFacts && (
              <dl className="mt-4 grid grid-cols-2 gap-3 rounded-2xl bg-zinc-50 p-4 text-xs">
                <div><dt className="flex items-center gap-1 text-zinc-500"><Star size={12} /> Stars</dt><dd className="mt-0.5 font-mono text-sm">{d.repoFacts.stars}</dd></div>
                <div><dt className="flex items-center gap-1 text-zinc-500"><UsersThree size={12} /> Contributors</dt><dd className="mt-0.5 font-mono text-sm">{d.repoFacts.contributors}</dd></div>
                <div><dt className="flex items-center gap-1 text-zinc-500"><Clock size={12} /> Last commit</dt><dd className="mt-0.5 font-mono text-sm">{d.repoFacts.lastCommit}</dd></div>
                <div><dt className="flex items-center gap-1 text-zinc-500"><Certificate size={12} /> Licence</dt><dd className="mt-0.5 font-mono text-sm">{d.repoFacts.licence}</dd></div>
              </dl>
            )}
          </div>

          {/* 9. Funding */}
          <div className="rounded-[1.25rem] border border-zinc-200/70 bg-white p-6">
            <p className="text-xs font-medium tracking-wide text-zinc-500 uppercase">Funding</p>
            {d.funding.visibility === "hidden" ? (
              <p className="mt-3 text-sm text-zinc-500">The team keeps funding details private.</p>
            ) : (
              <dl className="mt-3 space-y-3 text-sm">
                <div className="flex justify-between gap-4"><dt className="text-zinc-500">Raised</dt><dd className="font-mono">{d.funding.raisedBdt ? `BDT ${fmt(d.funding.raisedBdt)}` : "Not provided"}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-zinc-500">From</dt><dd className="text-right">{d.funding.sources ?? "Not provided"}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-zinc-500">Seeking</dt><dd className="text-right font-medium">{d.funding.seeking ?? "Not provided"}</dd></div>
                {d.funding.visibility === "investors" && <p className="text-xs text-zinc-400">Visible to investors only.</p>}
              </dl>
            )}
          </div>
        </aside>
      </div>

      {/* 10. Disclaimer */}
      <p className="mt-16 border-t border-zinc-200/80 pt-6 text-sm text-zinc-500">
        ProtoMeet does not verify all information and does not give investment advice. AI output is information only.
        <span className="ml-2 font-mono text-xs text-zinc-400">Synthetic demo data</span>
      </p>
    </article>
  );
}
