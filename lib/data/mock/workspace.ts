// Static sample data for the workspace preview. Synthetic, not real accounts, messages or numbers.
import { INVESTORS, POSTER } from "@/lib/data/mock/investors";
import { PROJECTS } from "@/lib/data/mock/projects";

const bySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug)!;

export type Persona = "builder" | "investor";

export const PERSONAS = {
  builder: { name: "Tawsif Azam", unread: 4 },
  investor: { name: "Alif Abdullah", org: "Banana Company", unread: 3 },
};

export const BUILDER = {
  project: bySlug("karkhanasafe"),
  views: { total: 312, investors: 47 },
  requests: [
    { id: "r1", name: "Nabila Haque", context: "Meghna Angels", note: "Saw KarkhanaSafe at Aethermind. Would love to learn more." },
    { id: "r2", name: "Arif Chowdhury", context: "Karnaphuli Impact Fund", note: "We back worker-safety projects in Chattogram. Open to a call?" },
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
  searches: [
    { id: "s1", label: "agritech prototype outside dhaka", href: "/browse?q=agritech+prototype+outside+dhaka" },
    { id: "s2", label: "FinTech · Live", href: "/browse?sectors=FinTech&live=live" },
  ],
  poster: { headline: "Looking for early FinTech and Agritech teams outside Dhaka", status: "active", impressions: 1240, clicks: 38 },
};

/* ---------- Network ---------- */

export type Connection = {
  id: string; direction: "incoming" | "outgoing"; status: "pending" | "accepted";
  name: string; role: "builder" | "investor"; context: string; href: string; date: string; note?: string; chat?: string;
};

export const CONNECTIONS: Record<Persona, Connection[]> = {
  builder: [
    { id: "n1", direction: "incoming", status: "accepted", name: "Alif Abdullah", role: "investor", context: "Banana Company", href: "/browse", date: "24 Nov", chat: "c1" },
    { id: "n2", direction: "outgoing", status: "accepted", name: "Rafiq Uddin Talukder", role: "investor", context: "Surma Angel Network", href: "/investors/i06", date: "19 Nov", chat: "c5" },
    { id: "n3", direction: "incoming", status: "pending", name: "Nabila Haque", role: "investor", context: "Meghna Angels", href: "/investors/i01", date: "28 Nov", note: "Saw KarkhanaSafe at Aethermind. Would love to learn more." },
    { id: "n4", direction: "incoming", status: "pending", name: "Arif Chowdhury", role: "investor", context: "Karnaphuli Impact Fund", href: "/investors/i04", date: "27 Nov", note: "We back worker-safety projects in Chattogram. Open to a call?" },
    { id: "n5", direction: "outgoing", status: "pending", name: "Mahbub Alam", role: "investor", context: "Shitalakshya Capital", href: "/investors/i08", date: "26 Nov" },
  ],
  investor: [
    { id: "n6", direction: "outgoing", status: "accepted", name: "Tawsif Azam", role: "builder", context: "KarkhanaSafe", href: "/projects/karkhanasafe", date: "24 Nov", chat: "c6" },
    { id: "n7", direction: "incoming", status: "accepted", name: "Ayesha Siddiqua", role: "builder", context: "Porashona Pod", href: "/projects/porashona-pod", date: "20 Nov", chat: "c9" },
    { id: "n8", direction: "incoming", status: "pending", name: "Muhtasim Khan", role: "builder", context: "MeghBarta", href: "/projects/meghbarta", date: "29 Nov", note: "MeghBarta sends flood warnings to haor villages. Would you take a look?" },
    { id: "n9", direction: "outgoing", status: "pending", name: "Nusrat Jahan", role: "builder", context: "KrishiRadar", href: "/projects/krishiradar", date: "25 Nov" },
  ],
};

/* ---------- Messages ---------- */

export type Conversation = {
  id: string; status: "active" | "request"; unread: boolean; lastAt: string;
  other: { name: string; role: "builder" | "investor"; context: string; href: string };
  messages: { mine: boolean; body: string; at: string }[];
};

export const CONVERSATIONS: Record<Persona, Conversation[]> = {
  builder: [
    {
      id: "c1", status: "active", unread: true, lastAt: "10:42",
      other: { name: "Alif Abdullah", role: "investor", context: "Banana Company", href: "/browse" },
      messages: [
        { mine: false, body: "Hi Tawsif, I read about KarkhanaSafe after Aethermind. How do workers report a hazard without being identified?", at: "10:12" },
        { mine: true, body: "Hi Alif! Reports go in anonymously by a short form or SMS, and only the compliance officer sees them.", at: "10:20" },
        { mine: false, body: "Loved your KarkhanaSafe hazard-reporting idea. Could we talk this week about a pilot in two factories?", at: "10:42" },
      ],
    },
    {
      id: "c2", status: "active", unread: true, lastAt: "09:15",
      other: { name: "Sadia Momin", role: "investor", context: "Delta Scouts", href: "/investors/i05" },
      messages: [{ mine: false, body: "Could you share your pilot plan for the Chattogram factories?", at: "09:15" }],
    },
    {
      id: "c3", status: "active", unread: true, lastAt: "Yesterday",
      other: { name: "Ayesha Siddiqua", role: "builder", context: "Porashona Pod", href: "/projects/porashona-pod" },
      messages: [{ mine: false, body: "Congrats on the Aethermind finalist spot! Happy to swap notes on running pilots.", at: "Yesterday" }],
    },
    {
      id: "c4", status: "request", unread: true, lastAt: "Yesterday",
      other: { name: "Tanvir Rezwan", role: "investor", context: "Padma Seed Circle", href: "/investors/i02" },
      messages: [{ mine: false, body: "Hi Tawsif, Padma Seed Circle runs a mentoring track for idea-stage teams. Interested?", at: "Yesterday" }],
    },
    {
      id: "c5", status: "active", unread: false, lastAt: "27 Nov",
      other: { name: "Rafiq Uddin Talukder", role: "investor", context: "Surma Angel Network", href: "/investors/i06" },
      messages: [
        { mine: false, body: "Interesting project. What do factories pay for it?", at: "27 Nov" },
        { mine: true, body: "Thank you! Factories pay a monthly fee per site. Happy to answer any questions.", at: "27 Nov" },
      ],
    },
  ],
  investor: [
    {
      id: "c6", status: "active", unread: true, lastAt: "11:05",
      other: { name: "Tawsif Azam", role: "builder", context: "KarkhanaSafe", href: "/projects/karkhanasafe" },
      messages: [
        { mine: true, body: "Loved your KarkhanaSafe hazard-reporting idea. Could we talk this week about a pilot in two factories?", at: "10:42" },
        { mine: false, body: "Thanks Alif! Thursday at 4pm works for us. I'll bring the pilot plan.", at: "11:05" },
      ],
    },
    {
      id: "c7", status: "active", unread: true, lastAt: "08:30",
      other: { name: "Rafiul Islam", role: "builder", context: "DokanKhata", href: "/projects/dokankhata" },
      messages: [{ mine: false, body: "Sharing our last three months of bKash settlement numbers, as promised.", at: "08:30" }],
    },
    {
      id: "c8", status: "request", unread: true, lastAt: "Yesterday",
      other: { name: "Muhtasim Khan", role: "builder", context: "MeghBarta", href: "/projects/meghbarta" },
      messages: [{ mine: false, body: "Hello Alif, MeghBarta sends flood warnings to haor villages. Would you take a look?", at: "Yesterday" }],
    },
    {
      id: "c9", status: "active", unread: false, lastAt: "26 Nov",
      other: { name: "Ayesha Siddiqua", role: "builder", context: "Porashona Pod", href: "/projects/porashona-pod" },
      messages: [
        { mine: false, body: "We just released the new SSC revision packs.", at: "26 Nov" },
        { mine: true, body: "They look great. Let's talk after your next release.", at: "26 Nov" },
      ],
    },
  ],
};

export const ALL_CONVERSATION_IDS = [...CONVERSATIONS.builder, ...CONVERSATIONS.investor].map((c) => c.id);
