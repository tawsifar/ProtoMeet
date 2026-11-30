// Static sample data for the workspace preview. Synthetic, not real accounts or numbers.
import { INVESTORS, POSTER } from "@/lib/data/mock/investors";
import { PROJECTS } from "@/lib/data/mock/projects";

const bySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug)!;

export const PERSONAS = {
  builder: { name: "Tawsif Azam", unread: 4 },
  investor: { name: "Alif Abdullah", org: "Banana Company", unread: 3 },
};

export const BUILDER = {
  project: bySlug("karkhanasafe"),
  views: { total: 312, investors: 47 },
  requests: [
    { id: "r1", name: "Alif Abdullah", context: "Banana Company", note: "Interested in the factory-floor reporting idea. Open to a call next week?" },
    { id: "r2", name: "Nabila Haque", context: "Meghna Angels", note: "Saw KarkhanaSafe at Aethermind. Would love to learn more." },
  ],
  investorFits: [
    { investor: INVESTORS[7], percent: 82, reason: "Shared sector: Industry & Automation" },
    { investor: INVESTORS[3], percent: 74, reason: "Shared sector: Social Impact · based in Chattogram" },
    { investor: INVESTORS[6], percent: 61, reason: "Backs Idea-stage teams with mentoring" },
  ],
  poster: POSTER,
};

export const INVESTOR = {
  interests: "FinTech, Agritech, EdTech, Prototype, Live",
  recommendations: [
    { project: bySlug("dokankhata"), percent: 91, reason: "FinTech · Live" },
    { project: bySlug("porashona-pod"), percent: 84, reason: "EdTech · Earning revenue" },
    { project: bySlug("krishiradar"), percent: 77, reason: "Agritech · Prototype" },
  ],
  saved: 4,
  searches: ["agritech prototype outside dhaka", "fintech live with revenue"],
  poster: { headline: "Looking for early FinTech and Agritech teams outside Dhaka", status: "active", impressions: 1240, clicks: 38 },
};
