// Browse filtering, search and autocomplete over a loaded project list (pure functions, run in the browser).
// shortcut: filters a list held in memory; move filtering into SQL once listings pass a few thousand.
import type { BrowseFilters, BrowseResult, Investor, Project, ResultItem, Suggestion } from "@/lib/data/types";
import { SECTORS } from "@/lib/reference/taxonomy";

const latestUsers = (p: Project) => p.metrics.at(-1)?.totalUsers ?? 0;

function growth(p: Project) {
  const [prev, last] = p.metrics.slice(-2).map((m) => m.totalUsers);
  return prev ? (last - prev) / prev : 0;
}

// "dokan khatta" and "DokanKhata" both squash to "dokankhata".
const squash = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "").replace(/(.)\1+/g, "$1");

const STOP = new Set(["app", "for", "with", "has", "the", "a", "an", "and", "of", "in", "that", "to", "on", "users", "user"]);

// Small Banglish dictionary for the demo (PRD §8.4 A step 1).
const SYNONYMS: Record<string, string[]> = {
  dokan: ["shop", "grocer", "mudi"], mudi: ["shop", "grocer"], baki: ["credit", "due", "baki"],
  khata: ["ledger", "due-book", "khata"], bikash: ["bkash"], krishi: ["agri", "farmer", "crop", "paddy"],
  chikitsa: ["health", "clinic"], porashona: ["ssc", "lesson", "student"], taka: ["bdt"], tk: ["bdt"],
};

function matches(p: Project, f: BrowseFilters) {
  const any = <T,>(sel: T[], test: (v: T) => boolean) => sel.length === 0 || sel.some(test);
  return (
    any(f.sectors, (s) => p.sectors.includes(s)) &&
    (!f.live || (f.live === "live") === p.isLive) &&
    any(f.engagement, (e) =>
      e === "none" ? latestUsers(p) === 0 : e === "active" ? (p.metrics.at(-1)?.mau ?? 0) > 0 : growth(p) > 0,
    ) &&
    any(f.stages, (s) => p.stage === s) &&
    (!f.event || p.hackathons.some((h) => h.eventName === f.event)) &&
    (!f.year || p.hackathons.some((h) => String(h.year) === f.year)) &&
    any(f.placements, (pl) => p.hackathons.some((h) => h.placement === pl)) &&
    (!f.location || (f.location === "outside") === p.outsideDhaka) &&
    (!f.district || p.district === f.district) &&
    any(f.tech, (t) => p.tags.includes(t)) &&
    (!f.repo || (f.repo === "yes") === p.hasRepo) &&
    any(f.verify, (v) =>
      v === "verified" ? p.hackathons.some((h) => h.verified) : v === "flags" ? p.openFlags > 0 : p.openFlags === 0,
    )
  );
}

function sortProjects(list: Project[], sort: BrowseFilters["sort"]) {
  const by: Record<string, (a: Project, b: Project) => number> = {
    newest: (a, b) => b.listedAt.localeCompare(a.listedAt),
    users: (a, b) => latestUsers(b) - latestUsers(a),
    growth: (a, b) => growth(b) - growth(a),
    readiness: (a, b) => b.readiness - a.readiness,
  };
  return by[sort] ? [...list].sort(by[sort]) : list;
}

function search(q: string, pool: Project[]) {
  const sq = squash(q);
  const exact = pool.find((p) => squash(p.name) === sq);
  const terms = q
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length > 1 && !STOP.has(t))
    .flatMap((t) => [t, ...(SYNONYMS[t] ?? [])]);
  const wantsUsers = /has users|with users|active users/i.test(q);

  const hits = pool
    .filter((p) => p !== exact)
    .map((p) => {
      const hay = [p.name, p.pitch, p.district, p.stage, ...p.sectors, ...p.tags].join(" ").toLowerCase();
      const found = [...new Set(terms.filter((t) => hay.includes(t)))];
      const users = latestUsers(p);
      const why = [
        ...p.sectors.filter((s) => found.some((t) => s.toLowerCase().includes(t))),
        ...found.filter((t) => !p.sectors.some((s) => s.toLowerCase().includes(t))).slice(0, 2),
        users ? `${users.toLocaleString("en-US")} users` : "",
        p.isLive ? "live" : "",
      ].filter(Boolean);
      // "has users" only boosts projects that already matched a term.
      return { p, n: found.length && found.length + (wantsUsers && users ? 1 : 0), why: why.join(" · ") };
    })
    .filter((h) => h.n > 0)
    .sort((a, b) => b.n - a.n || latestUsers(b.p) - latestUsers(a.p));

  return { exact, hits };
}

export function browse(all: Project[], f: BrowseFilters, promotedIds: string[]): BrowseResult {
  const pool = all.filter((p) => matches(p, f));
  let organic: ResultItem[];
  let exact: Project | undefined;
  if (f.q.trim()) {
    const s = search(f.q, pool);
    exact = s.exact;
    organic = sortProjects(s.hits.map((h) => h.p), f.sort).map((p) => ({
      project: p,
      sponsored: false,
      why: s.hits.find((h) => h.p === p)?.why,
    }));
  } else {
    organic = sortProjects(pool, f.sort).map((p) => ({ project: p, sponsored: false }));
  }

  // Sponsored cards fill fixed slots (top, then every fifth card) after ranking; organic order never changes.
  // promotedIds arrive newest campaign first, so that one takes the top slot.
  const ads = promotedIds.map((id) => pool.find((p) => p.id === id)).filter((p): p is Project => !!p);
  const items = [...organic];
  ads.forEach((p, i) => {
    const slot = i * 5;
    if (items.length >= slot) items.splice(slot, 0, { project: p, sponsored: true });
  });

  return { exact, items, total: organic.length + (exact ? 1 : 0) };
}

export function suggest(all: Project[], investors: Investor[], q: string): Suggestion[] {
  const t = q.trim().toLowerCase();
  if (t.length < 2) return [];
  const sq = squash(t);
  const hit = (s: string) => s.toLowerCase().includes(t) || squash(s).includes(sq);
  const out: Suggestion[] = [
    ...all.filter((p) => hit(p.name)).map((p) => ({ kind: "project" as const, label: p.name, slug: p.slug })),
    ...SECTORS.filter(hit).map((s) => ({ kind: "sector" as const, label: s })),
    ...[...new Set(all.flatMap((p) => p.hackathons.map((h) => h.eventName)))]
      .filter(hit)
      .map((e) => ({ kind: "hackathon" as const, label: e })),
    ...investors.filter((i) => hit(i.name) || hit(i.org)).map((i) => ({ kind: "investor" as const, label: i.name, sub: i.org, id: i.id })),
  ];
  return out.slice(0, 8);
}

export function facets(all: Project[]) {
  return {
    events: [...new Set(all.flatMap((p) => p.hackathons.map((h) => h.eventName)))].sort(),
    years: [...new Set(all.flatMap((p) => p.hackathons.map((h) => String(h.year))))].sort().reverse(),
    districts: [...new Set(all.map((p) => p.district))].sort(),
    tech: [...new Set(all.flatMap((p) => p.tags))].sort(),
  };
}
