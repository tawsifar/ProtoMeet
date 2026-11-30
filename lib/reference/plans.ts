// PRD §9.2–9.3. Prices are ASSUMPTIONS (PRD §22).
export type Item = {
  id: string;
  kind: "plan" | "ad";
  title: string;
  audience: string;
  priceBdt: number;
  period: string;
  includes: string[];
};

export const ITEMS: Item[] = [
  { id: "builder-pro", kind: "plan", title: "Builder Pro", audience: "Builders", priceBdt: 199, period: "month", includes: ["Message investors directly, without connecting first", "Unlimited AI checks", "Unlimited projects", "Profile view counts", "Full “Investors who may fit” list"] },
  { id: "investor-premium", kind: "plan", title: "Investor Premium", audience: "Investors", priceBdt: 1500, period: "month", includes: ["Unlimited AI checks", "Saved searches", "Full matching list", "Compare any two projects", "CSV export of your shortlist"] },
  { id: "promoted-week", kind: "ad", title: "Promoted Project", audience: "Builders", priceBdt: 500, period: "week", includes: ["Sponsored slot on Browse and search", "Home “Featured” strip", "Impressions, clicks and contact reveals"] },
  { id: "promoted-4weeks", kind: "ad", title: "Promoted Project", audience: "Builders", priceBdt: 1600, period: "4 weeks", includes: ["Everything in the weekly package", "Saves BDT 400"] },
  { id: "poster-week", kind: "ad", title: "“Looking for” poster", audience: "Investors", priceBdt: 1000, period: "week", includes: ["Banner on builder dashboards and Browse", "Links to your investor profile", "Admin-approved, labelled Sponsored"] },
];

export const getItem = (id: string) => ITEMS.find((i) => i.id === id);

// PRD §10.1: Pubali Bank pinned first as the hackathon sponsor. Names as text only.
export const METHODS = [
  { group: "Banks", names: ["Pubali Bank PLC", "BRAC Bank", "Dutch-Bangla Bank", "The City Bank", "Eastern Bank", "Islami Bank Bangladesh", "Sonali Bank"] },
  { group: "Cards", names: ["Visa", "Mastercard", "American Express"] },
  { group: "Mobile banking", names: ["bKash", "Nagad", "Rocket", "Upay"] },
] as const;

export const SPONSOR = "Pubali Bank PLC";
