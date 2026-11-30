"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Info, Plus, Trash } from "@phosphor-icons/react";
import clsx from "clsx";
import { PLACEMENTS, SECTORS, STAGES, type Sector } from "@/lib/reference/taxonomy";
import { DISTRICTS } from "@/lib/reference/districts";
import { PillGroup, SelectInput, TextArea, TextInput, Toggle } from "@/components/ui/form";

export type FormValues = {
  name: string; pitch: string; description: string; problem: string; targetUsers: string;
  sectors: Sector[]; stage: string; sdg: string; tags: string; district: string;
  live: string; repo: string; video: string; deck: string;
  features: { title: string; description: string; status: string }[];
  hackathons: { event: string; organiser: string; year: string; location: string; placement: string; certificate: string }[];
  metrics: { month: string; users: string; mau: string; revenue: string; costs: string; proof: string }[];
  revenueVisibility: string; raised: string; seeking: string; fundingVisibility: string;
  team: { name: string; role: string }[]; rolesNeeded: string; invites: string;
  email: string; phone: string; whatsapp: string; showPhone: boolean; showWhatsapp: boolean; linkedin: string; facebook: string;
};

export const EMPTY_FORM: FormValues = {
  name: "", pitch: "", description: "", problem: "", targetUsers: "", sectors: [], stage: "", sdg: "SDG 8.3", tags: "", district: "",
  live: "", repo: "", video: "", deck: "",
  features: [{ title: "", description: "", status: "Built" }],
  hackathons: [],
  metrics: [],
  revenueVisibility: "Investors only", raised: "", seeking: "", fundingVisibility: "Investors only",
  team: [{ name: "", role: "" }], rolesNeeded: "", invites: "",
  email: "", phone: "", whatsapp: "", showPhone: true, showWhatsapp: true, linkedin: "", facebook: "",
};

const STEPS = ["Basics", "Links", "Features", "Hackathon history", "Traction", "Team", "Contact", "Review"] as const;
const SDGS = ["SDG 1 No poverty", "SDG 3 Good health", "SDG 4 Quality education", "SDG 5 Gender equality", "SDG 7 Clean energy", "SDG 8.3 Decent work and growth", "SDG 9 Industry and innovation", "SDG 11 Sustainable cities", "SDG 13 Climate action"];
const isUrl = (s: string) => /^https?:\/\/\S+\.\S+/.test(s);
const isPhone = (s: string) => /^\+?[0-9][0-9 -]{6,18}$/.test(s.trim());
const thisMonth = () => new Date().toISOString().slice(0, 7);

// Client-side checks for a smooth form. The server re-validates everything once publishing is connected.
function validate(step: number, v: FormValues): string[] {
  const e: string[] = [];
  if (step === 0) {
    if (!v.name.trim()) e.push("Add a project name.");
    if (!v.pitch.trim()) e.push("Add a one-line pitch.");
    if (!v.description.trim()) e.push("Add a description.");
    if (!v.problem.trim()) e.push("Describe the problem you solve.");
    if (!v.sectors.length) e.push("Pick at least one sector.");
    if (!v.stage) e.push("Choose a stage.");
    if (!v.district) e.push("Choose your district.");
  }
  if (step === 1) {
    const links = [v.live, v.repo, v.video, v.deck].filter(Boolean);
    if (!links.length) e.push("Add at least one link.");
    if (links.some((l) => !isUrl(l))) e.push("Links must start with http:// or https://");
  }
  if (step === 2 && !v.features.some((f) => f.title.trim())) e.push("Add at least one feature.");
  if (step === 3) {
    const rows = v.hackathons.filter((h) => h.event.trim());
    if (rows.some((h) => !h.placement)) e.push("Choose a placement for each hackathon.");
    if (rows.some((h) => !/^20\d\d$/.test(h.year.trim()))) e.push("Hackathon year must be a four-digit year, e.g. 2026.");
    if (rows.some((h) => h.certificate && !isUrl(h.certificate))) e.push("Certificate links must start with http:// or https://");
  }
  if (step === 4) {
    const months = v.metrics.map((m) => m.month);
    if (months.some((m) => !m)) e.push("Pick a month for each traction row, or remove the empty row.");
    if (new Set(months).size !== months.length) e.push("Each month can appear only once.");
    if (months.some((m) => m > thisMonth())) e.push("Traction months cannot be in the future.");
    if (v.metrics.some((m) => [m.users, m.mau, m.revenue, m.costs].some((n) => n !== "" && !/^\d+$/.test(n)))) e.push("Traction numbers must be whole numbers, 0 or more.");
    if (v.metrics.some((m) => m.users && m.mau && Number(m.mau) > Number(m.users))) e.push("Monthly active users cannot be more than total users.");
    if (v.metrics.some((m) => m.proof && !isUrl(m.proof))) e.push("Proof links must start with http:// or https://");
  }
  if (step === 5 && !v.team.some((m) => m.name.trim())) e.push("Add at least one team member.");
  if (step === 6 && !/^\S+@\S+\.\S+$/.test(v.email)) e.push("Add a valid contact email.");
  if (step === 6 && [v.phone, v.whatsapp].some((n) => n && !isPhone(n))) e.push("Phone and WhatsApp numbers: digits only, e.g. +8801712345678.");
  if (step === 6 && v.linkedin && !/^https:\/\/([a-z0-9-]+\.)?linkedin\.com\/\S+$/.test(v.linkedin.trim())) e.push("LinkedIn: paste your full profile link, e.g. https://www.linkedin.com/in/your-name");
  if (step === 6 && v.facebook && !/^https:\/\/([a-z0-9-]+\.)?(facebook\.com|fb\.com)\/\S+$/.test(v.facebook.trim())) e.push("Facebook: paste your full profile link, e.g. https://www.facebook.com/your.name");
  return e;
}

// Defaults merge here: a server page cannot spread EMPTY_FORM itself, it only gets a client reference.
// Front-end prototype: every step and check works in the browser, but Publish saves nothing yet.
export function ProjectForm({ initial, mode = "new" }: { initial?: Partial<FormValues>; mode?: "new" | "edit"; slug?: string }) {
  const [v, setV] = useState<FormValues>({ ...EMPTY_FORM, ...initial });
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [errors, setErrors] = useState<string[]>([]);
  const [consent, setConsent] = useState(mode === "edit");
  const [done, setDone] = useState(false);

  const set = <K extends keyof FormValues>(k: K) => (val: FormValues[K]) => setV((s) => ({ ...s, [k]: val }));
  const go = (to: number) => {
    if (to > step) {
      const e = validate(step, v);
      setErrors(e);
      if (e.length) return;
    } else setErrors([]);
    setDir(to > step ? 1 : -1);
    setStep(to);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  function publish() {
    const all = STEPS.flatMap((_, i) => validate(i, v));
    if (all.length) return setErrors(all);
    setDone(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Repeatable rows (features, hackathons, metrics, team).
  // Called as a plain function, not <Rows/>, so inputs keep focus across renders.
  function rowsOf<T extends Record<string, string>>({ k, blank, render, addLabel }: { k: "features" | "hackathons" | "metrics" | "team"; blank: T; render: (row: T, upd: (patch: Partial<T>) => void) => React.ReactNode; addLabel: string }) {
    const rows = v[k] as unknown as T[];
    const update = (i: number, patch: Partial<T>) => setV((s) => ({ ...s, [k]: (s[k] as unknown as T[]).map((r, j) => (j === i ? { ...r, ...patch } : r)) }));
    return (
      <div className="space-y-3">
        <AnimatePresence initial={false}>
          {rows.map((row, i) => (
            <motion.div key={i} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} className="relative rounded-2xl border border-zinc-200 bg-zinc-50/60 p-4 pr-12">
              {render(row, (p) => update(i, p))}
              <button type="button" aria-label="Remove" onClick={() => setV((s) => ({ ...s, [k]: (s[k] as unknown as T[]).filter((_, j) => j !== i) }))} className="absolute top-3 right-3 grid size-8 place-items-center rounded-full text-zinc-400 transition hover:bg-white hover:text-rose-600 active:scale-90">
                <Trash size={15} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
        <button type="button" onClick={() => setV((s) => ({ ...s, [k]: [...(s[k] as unknown as T[]), blank] }))} className="inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-sm text-zinc-700 ring-1 ring-zinc-200 transition hover:bg-white active:scale-95">
          <Plus size={14} /> {addLabel}
        </button>
      </div>
    );
  }

  const g2 = "grid gap-4 sm:grid-cols-2";

  const body = [
    <div key="0" className="grid gap-5">
      <TextInput label="Project name" value={v.name} onChange={set("name")} placeholder="DokanKhata" />
      <TextInput label="One-line pitch" value={v.pitch} onChange={set("pitch")} maxLength={120} placeholder="What it does, in one sentence" hint={`${v.pitch.length}/120`} />
      <TextArea label="Description" value={v.description} onChange={set("description")} rows={4} />
      <TextArea label="Problem statement" value={v.problem} onChange={set("problem")} rows={3} placeholder="Who has the problem, and what it costs them" />
      <TextInput label="Target users" value={v.targetUsers} onChange={set("targetUsers")} optional />
      <PillGroup label="Sectors" options={SECTORS} value={v.sectors} onChange={set("sectors")} />
      <div className={g2}>
        <SelectInput label="Stage" value={v.stage} onChange={set("stage")} options={STAGES.slice(0, 6)} />
        <SelectInput label="District" value={v.district} onChange={set("district")} options={DISTRICTS} />
        <SelectInput label="SDG tag" value={v.sdg} onChange={set("sdg")} options={SDGS} optional />
        <TextInput label="Tech stack tags" value={v.tags} onChange={set("tags")} placeholder="Next.js, PostgreSQL" optional hint="Separate with commas." />
      </div>
    </div>,
    <div key="1" className="grid gap-5">
      <p className="text-sm text-zinc-500">At least one link. We check live links daily to show the Live badge.</p>
      <TextInput label="Live site" value={v.live} onChange={set("live")} placeholder="https://" optional />
      <TextInput label="GitHub repo" value={v.repo} onChange={set("repo")} placeholder="https://github.com/..." optional hint="Public repos show stars, last commit and licence." />
      <TextInput label="Demo video" value={v.video} onChange={set("video")} placeholder="https://" optional />
      <TextInput label="Pitch deck" value={v.deck} onChange={set("deck")} placeholder="https://" optional />
    </div>,
    <div key="2">{rowsOf({ k: "features", addLabel: "Add a feature", blank: { title: "", description: "", status: "Built" }, render: (r, u) => (
      <div className="grid gap-3 sm:grid-cols-[1fr_160px]">
        <TextInput label="Feature" value={r.title} onChange={(x) => u({ title: x })} />
        <SelectInput label="Status" value={r.status} onChange={(x) => u({ status: x })} options={["Built", "In progress", "Planned"]} />
        <TextInput label="Short description" value={r.description} onChange={(x) => u({ description: x })} className="sm:col-span-2" optional />
      </div>
    ) })}</div>,
    <div key="3">{rowsOf({ k: "hackathons", addLabel: "Add a hackathon", blank: { event: "", organiser: "", year: "2026", location: "", placement: "", certificate: "" }, render: (r, u) => (
      <div className="grid gap-3 sm:grid-cols-3">
        <TextInput label="Event" value={r.event} onChange={(x) => u({ event: x })} className="sm:col-span-2" />
        <TextInput label="Year" value={r.year} onChange={(x) => u({ year: x })} />
        <TextInput label="Organiser" value={r.organiser} onChange={(x) => u({ organiser: x })} optional />
        <TextInput label="Location" value={r.location} onChange={(x) => u({ location: x })} optional />
        <SelectInput label="Placement" value={r.placement} onChange={(x) => u({ placement: x })} options={PLACEMENTS} />
        <TextInput label="Certificate link" value={r.certificate} onChange={(x) => u({ certificate: x })} optional className="sm:col-span-3" hint="Organizers can verify entries that name their event." />
      </div>
    ) })}</div>,
    <div key="4" className="grid gap-6">
      {rowsOf({ k: "metrics", addLabel: "Add a month", blank: { month: "", users: "", mau: "", revenue: "", costs: "", proof: "" }, render: (r, u) => (
        <div className="grid gap-3 sm:grid-cols-3">
          <TextInput label="Month" type="month" value={r.month} onChange={(x) => u({ month: x })} />
          <TextInput label="Total users" type="number" value={r.users} onChange={(x) => u({ users: x })} optional />
          <TextInput label="Monthly active" type="number" value={r.mau} onChange={(x) => u({ mau: x })} optional />
          <TextInput label="Revenue (BDT)" type="number" value={r.revenue} onChange={(x) => u({ revenue: x })} optional />
          <TextInput label="Costs (BDT)" type="number" value={r.costs} onChange={(x) => u({ costs: x })} optional />
          <TextInput label="Proof link" value={r.proof} onChange={(x) => u({ proof: x })} optional />
        </div>
      ) })}
      <div className={g2}>
        <SelectInput label="Who sees revenue and costs" value={v.revenueVisibility} onChange={set("revenueVisibility")} options={["Public", "Investors only", "Hidden"]} hint="Hidden: share on request after you connect." />
        <SelectInput label="Who sees funding" value={v.fundingVisibility} onChange={set("fundingVisibility")} options={["Public", "Investors only", "Hidden"]} />
        <TextInput label="Raised so far (BDT)" type="number" value={v.raised} onChange={set("raised")} optional />
        <TextInput label="Seeking" value={v.seeking} onChange={set("seeking")} placeholder="BDT 3–5 lakh pre-seed" optional />
      </div>
    </div>,
    <div key="5" className="grid gap-6">
      {rowsOf({ k: "team", addLabel: "Add a member", blank: { name: "", role: "" }, render: (r, u) => (
        <div className={g2}>
          <TextInput label="Name" value={r.name} onChange={(x) => u({ name: x })} />
          <TextInput label="Role" value={r.role} onChange={(x) => u({ role: x })} />
        </div>
      ) })}
      <TextInput label="Roles you need" value={v.rolesNeeded} onChange={set("rolesNeeded")} optional placeholder="Growth lead, backend developer" />
      <TextInput label="Invite representatives" value={v.invites} onChange={set("invites")} optional placeholder="Email addresses, separated by commas" hint="You are the Owner. Invitees must accept before they can edit or be contacted." />
    </div>,
    <div key="6" className="grid gap-5">
      <TextInput label="Contact email" type="email" value={v.email} onChange={set("email")} hint="Required. Shown only to logged-in users." />
      <div className={g2}>
        <TextInput label="Phone" value={v.phone} onChange={set("phone")} optional placeholder="+880" />
        <TextInput label="WhatsApp" value={v.whatsapp} onChange={set("whatsapp")} optional placeholder="+880" />
      </div>
      <Toggle label="Show phone to investors" checked={v.showPhone} onChange={set("showPhone")} />
      <Toggle label="Show WhatsApp to investors" checked={v.showWhatsapp} onChange={set("showWhatsapp")} />
      <div className={g2}>
        <TextInput label="LinkedIn" value={v.linkedin} onChange={set("linkedin")} optional placeholder="https://www.linkedin.com/in/…" />
        <TextInput label="Facebook" value={v.facebook} onChange={set("facebook")} optional placeholder="https://www.facebook.com/…" />
      </div>
    </div>,
    <div key="7" className="space-y-3">
      {[
        [0, "Basics", `${v.name || "Untitled"} · ${v.stage || "No stage"} · ${v.sectors.join(", ") || "No sector"} · ${v.district || "No district"}`],
        [1, "Links", [v.live, v.repo, v.video, v.deck].filter(Boolean).length + " links"],
        [2, "Features", v.features.filter((f) => f.title).map((f) => f.title).join(", ") || "None"],
        [3, "Hackathons", v.hackathons.map((h) => `${h.placement || "Entry"} · ${h.event}`).join(", ") || "None"],
        [4, "Traction", `${v.metrics.length} months · revenue ${v.revenueVisibility.toLowerCase()}`],
        [5, "Team", v.team.filter((m) => m.name).map((m) => m.name).join(", ") || "None"],
        [6, "Contact", v.email || "No email"],
      ].map(([i, title, text]) => (
        <div key={title as string} className="flex items-start justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-4">
          <div className="min-w-0">
            <p className="text-sm font-medium">{title}</p>
            <p className="mt-0.5 truncate text-sm text-zinc-500">{text}</p>
          </div>
          <button type="button" onClick={() => go(i as number)} className="shrink-0 text-sm text-accent-700 hover:underline">Edit</button>
        </div>
      ))}
      <label className="flex cursor-pointer items-start gap-3 rounded-2xl bg-zinc-50 p-4 text-sm">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 size-4 accent-accent-600" />
        All listed team members agreed to this listing.
      </label>
    </div>,
  ];

  if (done) {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="grid place-items-center rounded-[1.25rem] border border-zinc-200/70 bg-white px-6 py-20 text-center">
        <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 14 }} className="grid size-14 place-items-center rounded-full bg-amber-100 text-amber-700"><Info size={26} weight="bold" /></motion.span>
        <h2 className="mt-5 text-2xl font-semibold tracking-tight">{v.name} passed every check</h2>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-500">
          This is a front-end prototype: publishing needs the database, which is not connected yet, so nothing was saved.
          Once it is, the project page goes live here.
        </p>
        <Link href="/browse" className="mt-6 inline-flex h-10 items-center rounded-full bg-accent-700 px-5 text-sm font-medium text-zinc-50 transition active:scale-95">See listed projects</Link>
      </motion.div>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[220px_1fr]">
      {/* Step rail */}
      <nav aria-label="Steps" className="lg:sticky lg:top-24 lg:self-start">
        <ol className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible">
          {STEPS.map((s, i) => (
            <li key={s}>
              <button
                type="button"
                onClick={() => i < step && go(i)}
                aria-current={i === step ? "step" : undefined}
                className={clsx("relative flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-sm whitespace-nowrap transition-colors", i === step ? "font-medium text-accent-800" : i < step ? "text-zinc-600 hover:bg-zinc-100" : "cursor-default text-zinc-400")}
              >
                {i === step && <motion.span layoutId="step-active" transition={{ type: "spring", stiffness: 400, damping: 32 }} className="absolute inset-0 rounded-xl bg-accent-50 ring-1 ring-accent-100" />}
                <span className={clsx("relative grid size-6 shrink-0 place-items-center rounded-full font-mono text-[11px]", i < step ? "bg-accent-600 text-white" : i === step ? "bg-accent-700 text-white" : "bg-zinc-200 text-zinc-500")}>
                  {i < step ? <Check size={12} weight="bold" /> : i + 1}
                </span>
                <span className="relative">{s}</span>
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <div className="min-w-0 rounded-[1.25rem] border border-zinc-200/70 bg-white p-6 shadow-[0_16px_32px_-28px_rgba(20,71,50,0.3)] md:p-8">
        <div className="h-1 overflow-hidden rounded-full bg-zinc-200">
          <motion.div className="h-full rounded-full bg-accent-500" animate={{ width: `${((step + 1) / STEPS.length) * 100}%` }} transition={{ type: "spring", stiffness: 120, damping: 20 }} />
        </div>
        <h2 className="mt-8 text-2xl font-semibold tracking-tight">{STEPS[step]}</h2>

        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={step}
            custom={dir}
            initial={{ opacity: 0, x: dir * 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -30 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
            className="mt-6"
          >
            {body[step]}
          </motion.div>
        </AnimatePresence>

        <AnimatePresence>
          {errors.length > 0 && (
            <motion.ul role="alert" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="mt-6 space-y-1 overflow-hidden rounded-2xl bg-rose-50 p-4 text-sm text-rose-700">
              {errors.map((e) => <li key={e}>{e}</li>)}
            </motion.ul>
          )}
        </AnimatePresence>

        <div className="mt-8 flex items-center justify-between gap-3 border-t border-zinc-200/80 pt-6">
          <button type="button" onClick={() => go(step - 1)} disabled={step === 0} className="inline-flex h-11 items-center gap-1.5 rounded-full px-4 text-sm text-zinc-600 transition hover:bg-zinc-100 active:scale-95 disabled:invisible">
            <ArrowLeft size={14} /> Back
          </button>
          {step < STEPS.length - 1 ? (
            <button type="button" onClick={() => go(step + 1)} className="group inline-flex h-11 items-center gap-2 rounded-full bg-accent-700 px-6 text-sm font-medium text-zinc-50 transition-[background-color,transform] duration-300 hover:bg-accent-800 active:scale-[0.97]">
              Continue <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          ) : (
            <button type="button" disabled={!consent} onClick={publish} className="inline-flex h-11 items-center gap-2 rounded-full bg-accent-600 px-6 text-sm font-medium text-white transition-[background-color,transform,opacity] duration-300 hover:bg-accent-700 active:scale-[0.97] disabled:opacity-40">
              {mode === "edit" ? "Save changes" : "Publish project"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
