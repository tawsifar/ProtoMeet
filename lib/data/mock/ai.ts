// Phase A: hand-written sample AI outputs. No rules engine, similarity maths or LLM runs here.
import type { AiRepository, DeepCheck, SimilarItem } from "@/lib/data/types";
import { PROJECTS } from "./projects";
import { DETAILS } from "./details";

const DEEP_CHECKS: Record<string, DeepCheck> = {
  rickshawpay: {
    missing: [{ severity: "Low", text: "No demo video or pitch deck is linked.", evidence: "Links: live site and repo only" }],
    verify: [
      { severity: "High", text: "The stage says the project earns revenue, but no revenue is listed for any month.", evidence: "Stage: Earning revenue · Revenue Jul–Oct: Not provided", teamResponse: "We take a 2% fee per fare. Revenue numbers will be added after our bank account is approved." },
      { severity: "Medium", text: "The winning placement has no certificate attached.", evidence: "Chattogram Code Sprint 2025 · Winner · Certificate: none" },
    ],
    overclaims: [
      { severity: "High", text: "Users grew 320% in one month with no proof attached.", evidence: "Sep: 9,800 → Oct: 41,200 total users · Proof: none" },
    ],
  },
  "phishguard-bd": {
    missing: [{ severity: "Medium", text: "Only two months of metrics are listed.", evidence: "Metrics: Sep, Oct" }],
    verify: [],
    overclaims: [{ severity: "High", text: "The description calls the detector “100% accurate”, which no test result supports.", evidence: "Phrase found in description · Test results: Not provided" }],
  },
  amarambulance: {
    missing: [{ severity: "Medium", text: "No live link; only a demo video.", evidence: "Live link: Not provided" }],
    verify: [{ severity: "Medium", text: "The runner-up placement has no certificate attached.", evidence: "Padma Hack 2025 · Runner-up · Certificate: none" }],
    overclaims: [],
  },
  gaanghor: {
    missing: [
      { severity: "High", text: "No live link and no demo video.", evidence: "Links: none" },
      { severity: "High", text: "No features are marked as built yet.", evidence: "Features: 1 planned" },
      { severity: "Medium", text: "No traction data.", evidence: "Metrics: none" },
    ],
    verify: [],
    overclaims: [],
  },
  dokankhata: {
    missing: [{ severity: "Low", text: "Costs are not listed, so margin cannot be shown.", evidence: "Costs Jul–Oct: Not provided" }],
    verify: [],
    overclaims: [],
  },
};

const GENERIC: DeepCheck = {
  missing: [
    { severity: "Low", text: "Fewer than six months of metrics, so trends are early.", evidence: "Metrics: under 6 months" },
    { severity: "Low", text: "No pitch deck is linked.", evidence: "Pitch deck: Not provided" },
  ],
  verify: [],
  overclaims: [],
};

const SIMILAR: Record<string, SimilarItem[]> = {
  dokankhata: [
    { slug: "bakibox", name: "BakiBox", percent: 84, same: ["Digital due-book for grocers", "SMS reminders to customers", "FinTech · Retail & FMCG"], different: ["DokanKhata settles dues over bKash; BakiBox has mobile money planned", "DokanKhata is live with 1,247 users; BakiBox has 121", "Rangpur vs Cumilla"] },
    { slug: "loanlens", name: "LoanLens", percent: 41, same: ["Tracks money owed and due dates", "FinTech"], different: ["LoanLens serves NGO field officers, not shops", "Demo only, no users yet"] },
    { slug: "tantshilpo", name: "TantShilpo", percent: 29, same: ["Small sellers outside Dhaka", "Earns from shop owners"], different: ["Storefronts, not credit tracking", "E-commerce, not FinTech"] },
  ],
  bakibox: [
    { slug: "dokankhata", name: "DokanKhata", percent: 84, same: ["Digital due-book for grocers", "SMS reminders to customers", "FinTech · Retail & FMCG"], different: ["DokanKhata already settles dues over bKash", "DokanKhata is live with 1,247 users", "Cumilla vs Rangpur"] },
    { slug: "loanlens", name: "LoanLens", percent: 38, same: ["Tracks dues and dates"], different: ["Serves NGO field officers"] },
  ],
  "porashona-pod": [
    { slug: "choloshikhi", name: "CholoShikhi", percent: 72, same: ["Bangla learning content", "Works for learners outside Dhaka", "EdTech"], different: ["Porashona Pod works offline; CholoShikhi streams video", "SSC students vs first-job seekers", "Porashona Pod earns revenue"] },
    { slug: "devdesh", name: "DevDesh", percent: 46, same: ["Teaching in Bangla", "Students"], different: ["Programming, not school exams", "VS Code extension, not a phone app"] },
    { slug: "shishupusti", name: "ShishuPusti", percent: 27, same: ["Offline-first with later sync"], different: ["Health workers, not students"] },
  ],
  choloshikhi: [
    { slug: "porashona-pod", name: "Porashona Pod", percent: 72, same: ["Bangla learning content", "EdTech"], different: ["Offline packs vs streamed video", "SSC students vs job seekers"] },
    { slug: "devdesh", name: "DevDesh", percent: 51, same: ["Skills for work, taught in Bangla"], different: ["Programming errors vs office software"] },
  ],
};

export const mockAi: AiRepository = {
  // Template brief, like the offline engine's (PRD §8.4 B).
  brief(slug) {
    const p = PROJECTS.find((x) => x.slug === slug);
    const d = DETAILS[slug];
    if (!p || !d) return "Not provided.";
    const users = p.metrics.at(-1)?.totalUsers;
    return [
      `${p.name} is ${/^[aeiou]/i.test(p.stage) ? "an" : "a"} ${p.stage.toLowerCase()} ${p.sectors.join(" and ")} project from ${p.district}.`,
      d.problem,
      `It is built for ${d.targetUsers.charAt(0).toLowerCase()}${d.targetUsers.slice(1).replace(/\.$/, "")}.`,
      users ? `The team reports ${users.toLocaleString("en-US")} total users as of the latest month.` : "The team has not reported users yet.",
    ].join(" ");
  },

  deepCheck: (slug) => DEEP_CHECKS[slug] ?? GENERIC,

  similar(slug) {
    if (SIMILAR[slug]) return SIMILAR[slug];
    // Sample fallback: neighbours in the same sector, with placeholder percentages.
    const p = PROJECTS.find((x) => x.slug === slug);
    if (!p) return []; // projects listed by users have no sample neighbours
    return PROJECTS.filter((x) => x.slug !== slug && x.sectors.some((s) => p.sectors.includes(s)))
      .slice(0, 3)
      .map((x, i) => ({
        slug: x.slug,
        name: x.name,
        percent: [58, 44, 31][i],
        same: [...x.sectors.filter((s) => p.sectors.includes(s)), ...x.tags.filter((t) => p.tags.includes(t))],
        different: [`${x.stage} vs ${p.stage}`, `${x.district} vs ${p.district}`, x.pitch],
      }));
  },

  // Reuses a hand-written pair when one exists; otherwise a labelled sample from shared fields.
  // Takes the projects themselves, so projects listed by users compare too.
  compare(pa, pb) {
    const pair = SIMILAR[pa.slug]?.find((s) => s.slug === pb.slug);
    if (pair) return pair;
    const same = [
      ...pa.sectors.filter((s) => pb.sectors.includes(s)),
      ...pa.tags.filter((t) => pb.tags.includes(t)),
      ...(pa.outsideDhaka && pb.outsideDhaka ? ["Both teams are outside Dhaka"] : []),
      ...(pa.stage === pb.stage ? [`Both are at the ${pa.stage.toLowerCase()} stage`] : []),
    ];
    return {
      slug: pb.slug,
      name: pb.name,
      percent: same.length ? 34 : 12, // placeholder until Phase B similarity maths
      same: same.length ? same : ["No shared sector, stack or stage"],
      different: [pa.pitch, pb.pitch, `${pa.district} vs ${pb.district}`],
    };
  },

  // Splits the hand-written index across PRD §8.5 components for display.
  readiness(slug) {
    const r = PROJECTS.find((x) => x.slug === slug)?.readiness ?? 0;
    const parts: [string, number, number][] = [
      ["Traction", 25, 1.05], ["Team & execution", 20, 1.1], ["Business model", 20, 0.85],
      ["Market clarity", 15, 1.15], ["Evidence quality", 10, 0.8], ["Momentum", 10, 1],
    ];
    return parts.map(([label, max, tilt]) => ({ label, max, score: Math.min(max, Math.round((max * r * tilt) / 100)) }));
  },
};
