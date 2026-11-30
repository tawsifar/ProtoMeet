// Synthetic demo data. Not real people or organisations.
import type { Investor, PosterAd } from "@/lib/data/types";

export const INVESTORS: Investor[] = [
  { id: "i01", name: "Nabila Haque", org: "Meghna Angels", sectors: ["FinTech", "Retail & FMCG"], stages: ["Prototype", "Live"], ticket: "BDT 2–5 lakh", district: "Dhaka" },
  { id: "i02", name: "Tanvir Rezwan", org: "Padma Seed Circle", sectors: ["Agritech", "Climate & Energy"], stages: ["Prototype", "Demo only"], ticket: "BDT 1–3 lakh", district: "Rajshahi" },
  { id: "i03", name: "Ishrat Kabir", org: "Jamuna Ventures", sectors: ["EdTech", "Health & MedTech"], stages: ["Live", "Earning revenue"], ticket: "BDT 5–15 lakh", district: "Dhaka" },
  { id: "i04", name: "Arif Chowdhury", org: "Karnaphuli Impact Fund", sectors: ["Social Impact", "Climate & Energy"], stages: ["Live"], ticket: "BDT 3–8 lakh", district: "Chattogram" },
  { id: "i05", name: "Sadia Momin", org: "Delta Scouts", sectors: ["Developer Tools", "Security & Cybersecurity"], stages: ["Prototype", "Live"], ticket: "BDT 1–2 lakh", district: "Dhaka" },
  { id: "i06", name: "Rafiq Uddin Talukder", org: "Surma Angel Network", sectors: ["E-commerce", "Food & Restaurant"], stages: ["Earning revenue"], ticket: "BDT 4–10 lakh", district: "Sylhet" },
  { id: "i07", name: "Farzana Akter", org: "Teesta Incubator", sectors: ["Agritech", "GovTech & Civic"], stages: ["Idea", "Prototype"], ticket: "Mentoring + BDT 50k", district: "Rangpur" },
  { id: "i08", name: "Mahbub Alam", org: "Shitalakshya Capital", sectors: ["Logistics & Mobility", "Industry & Automation"], stages: ["Live", "Earning revenue"], ticket: "BDT 10–25 lakh", district: "Narayanganj" },
];

export const POSTER: PosterAd = {
  id: "ad01",
  investorId: "i01",
  investorName: "Nabila Haque",
  org: "Meghna Angels",
  headline: "Looking for prototype-stage FinTech, ticket BDT 2–5 lakh",
  cta: "See what Meghna Angels backs",
};
