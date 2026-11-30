// Domain types shared by the mock (Phase A) and DB (Phase B) implementations. PRD §13.
import type { Placement, Sector, Stage } from "@/lib/reference/taxonomy";

export type HackathonEntry = {
  eventName: string;
  year: number;
  placement: Placement;
  verified: boolean;
};

export type MonthlyMetric = {
  month: string; // YYYY-MM
  totalUsers: number;
  mau: number;
  revenueBdt?: number;
};

export type Project = {
  id: string;
  slug: string;
  name: string;
  pitch: string;
  sectors: Sector[];
  stage: Stage;
  district: string;
  outsideDhaka: boolean;
  isLive: boolean;
  hasRepo: boolean;
  tags: string[]; // tech stack
  openFlags: number; // open "needs verification" / overclaim flags
  listedAt: string; // YYYY-MM-DD
  coverSeed: string;
  cover?: string; // local photo path
  hackathons: HackathonEntry[];
  metrics: MonthlyMetric[];
  readiness: number; // 0–100, hand-written in Phase A
};

export type Investor = {
  id: string;
  name: string;
  org: string;
  sectors: Sector[];
  stages: Stage[];
  ticket: string; // display band, e.g. "BDT 2–5 lakh"
  district: string;
};

export type PosterAd = {
  id: string;
  investorId: string;
  investorName: string;
  org: string;
  headline: string;
  cta: string;
};

export type Engagement = "active" | "growing" | "none";
export type SortKey = "best" | "newest" | "users" | "growth" | "readiness";

// AND across groups, OR within a group (PRD §5.2).
export type BrowseFilters = {
  q: string;
  sectors: Sector[];
  live: "" | "live" | "not";
  engagement: Engagement[];
  stages: Stage[];
  event: string;
  year: string;
  placements: Placement[];
  location: "" | "inside" | "outside";
  district: string;
  tech: string[];
  repo: "" | "yes" | "no";
  verify: ("verified" | "flags" | "clean")[];
  sort: SortKey;
};

export type ResultItem = { project: Project; sponsored: boolean; why?: string };

export type BrowseResult = {
  exact?: Project; // pinned "Exact match" from a search
  items: ResultItem[];
  total: number; // organic count
};

export type Suggestion =
  | { kind: "project"; label: string; slug: string }
  | { kind: "sector"; label: string }
  | { kind: "hackathon"; label: string }
  | { kind: "investor"; label: string; sub: string; id: string };

export type FeatureStatus = "Built" | "In progress" | "Planned";

export type TeamMember = {
  name: string;
  role: string;
  representative?: "Owner" | "Representative";
  email?: string;
  phone?: string;
  whatsapp?: string;
};

export type ProjectDetails = {
  problem: string;
  targetUsers: string;
  features: { title: string; description: string; status: FeatureStatus }[];
  team: TeamMember[];
  rolesNeeded: string[];
  links: { live?: string; repo?: string; video?: string; deck?: string };
  repoFacts?: { stars: number; lastCommit: string; contributors: number; licence: string };
  proofAttached: boolean; // metrics have proof (not machine-verified)
  revenueVisibility: "public" | "investors" | "hidden";
  funding: { raisedBdt?: number; sources?: string; seeking?: string; visibility: "public" | "investors" | "hidden" };
  images?: { url: string; caption: string }[]; // builder-uploaded screenshots, in order
};

// Phase A sample AI outputs (hand-written). Phase B replaces with the real pipeline.
export type Severity = "High" | "Medium" | "Low";
export type Flag = { severity: Severity; text: string; evidence: string; teamResponse?: string };
export type DeepCheck = { missing: Flag[]; verify: Flag[]; overclaims: Flag[] };
export type SimilarItem = { slug: string; name: string; percent: number; same: string[]; different: string[] };
export type ReadinessPart = { label: string; score: number; max: number };

export interface AiRepository {
  brief(slug: string): string;
  deepCheck(slug: string): DeepCheck;
  similar(slug: string): SimilarItem[];
  compare(a: Project, b: Project): SimilarItem;
  readiness(slug: string): ReadinessPart[];
}

