// URL <-> BrowseFilters. The URL is the single source of truth for Browse (PRD §5.2).
import type { BrowseFilters, SortKey } from "@/lib/data/types";

export const EMPTY_FILTERS: BrowseFilters = {
  q: "", sectors: [], live: "", engagement: [], stages: [], event: "", year: "",
  placements: [], location: "", district: "", tech: [], repo: "", verify: [], sort: "best",
};

const LISTS = ["sectors", "engagement", "stages", "placements", "tech", "verify"] as const;
const SINGLES = ["q", "live", "event", "year", "location", "district", "repo", "sort"] as const;

type Params = { getAll(k: string): string[]; get(k: string): string | null };

export function parseFilters(sp: Params): BrowseFilters {
  const f = { ...EMPTY_FILTERS } as Record<string, unknown>;
  for (const k of LISTS) f[k] = sp.getAll(k);
  for (const k of SINGLES) f[k] = sp.get(k) ?? EMPTY_FILTERS[k];
  return f as BrowseFilters;
}

export function toQuery(f: BrowseFilters): string {
  const sp = new URLSearchParams();
  for (const k of SINGLES) if (f[k] && f[k] !== EMPTY_FILTERS[k]) sp.set(k, f[k] as string);
  for (const k of LISTS) for (const v of f[k]) sp.append(k, v);
  return sp.toString();
}

// Each active filter as a removable chip.
export function activeChips(f: BrowseFilters): { label: string; next: BrowseFilters }[] {
  const chips: { label: string; next: BrowseFilters }[] = [];
  for (const k of LISTS) {
    for (const v of f[k] as string[]) {
      chips.push({ label: CHIP_LABELS[v] ?? v, next: { ...f, [k]: (f[k] as string[]).filter((x) => x !== v) } });
    }
  }
  for (const k of ["live", "event", "year", "location", "district", "repo"] as const) {
    if (f[k]) chips.push({ label: CHIP_LABELS[`${k}:${f[k]}`] ?? f[k], next: { ...f, [k]: "" } });
  }
  return chips;
}

const CHIP_LABELS: Record<string, string> = {
  active: "Has active users", growing: "Growing", none: "No users yet",
  verified: "Organizer verified", flags: "Has open flags", clean: "No flags",
  "live:live": "Live", "live:not": "Not live",
  "location:inside": "Inside Dhaka", "location:outside": "Outside Dhaka",
  "repo:yes": "Has GitHub repo", "repo:no": "No GitHub repo",
};

export const SORT_LABELS: Record<SortKey, string> = {
  best: "Best match", newest: "Newest", users: "Most users", growth: "Fastest growth", readiness: "Readiness Index",
};
