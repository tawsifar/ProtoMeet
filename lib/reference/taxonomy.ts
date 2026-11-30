// PRD §5: sector and stage taxonomy shared by filters, cards and forms.
export const SECTORS = [
  "FinTech",
  "Retail & FMCG",
  "Food & Restaurant",
  "Agritech",
  "Health & MedTech",
  "EdTech",
  "Security & Cybersecurity",
  "Logistics & Mobility",
  "Climate & Energy",
  "Industry & Automation",
  "GovTech & Civic",
  "Social Impact",
  "E-commerce",
  "Media & Entertainment",
  "Developer Tools",
  "Other",
] as const;

export const STAGES = [
  "Idea",
  "Prototype",
  "Demo only",
  "Live",
  "Earning revenue",
  "Paused",
  "Archived",
] as const;

export const PLACEMENTS = ["Winner", "Runner-up", "Finalist", "Participant"] as const;

export type Sector = (typeof SECTORS)[number];
export type Stage = (typeof STAGES)[number];
export type Placement = (typeof PLACEMENTS)[number];
