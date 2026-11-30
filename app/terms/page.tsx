import type { Metadata } from "next";
import { Legal } from "@/components/layout/legal";

export const metadata: Metadata = { title: "Terms of use" };

export default function TermsPage() {
  return (
    <Legal
      title="Terms of use"
      updated="28 Nov 2026"
      intro="ProtoMeet helps builders list hackathon projects and helps investors, mentors and incubators find them. These terms explain what ProtoMeet is, and what it is not."
      sections={[
        { id: "what", title: "What ProtoMeet is", body: <p>A discovery and introduction platform. We show project information that teams provide, help people search it, and let them contact each other directly.</p> },
        { id: "not", title: "What ProtoMeet is not", body: (
          <ul>
            <li>Not a broker, investment adviser or party to any deal between users.</li>
            <li>We never hold, move or collect investment money.</li>
            <li>We do not give investment advice. Nothing on ProtoMeet says whether to invest.</li>
          </ul>
        ) },
        { id: "ai", title: "AI output", body: <p>Project Briefs, Deep Check, Similarity, Compare, Readiness and matching are produced by our rules and scoring code, with language models used only to parse queries and word results. AI output is information only. It can be wrong or incomplete, and every result shows which engine produced it.</p> },
        { id: "listings", title: "Listings and accuracy", body: (
          <ul>
            <li>Teams are responsible for what they list. Numbers are self-reported unless proof is attached, and proof is not machine-verified.</li>
            <li>By publishing, the Owner confirms that all listed team members agreed to the listing.</li>
            <li>Every project must keep at least one representative. Owners can archive or delete a project.</li>
            <li>Flags such as &ldquo;needs verification&rdquo; point to missing or inconsistent data. They are not accusations, and teams can respond to each one.</li>
          </ul>
        ) },
        { id: "conduct", title: "Your conduct", body: <p>Do not post false or copied projects, scrape contact details, harass other users, or try to get around rate limits or paywalls. We may hide listings or suspend accounts that break these terms. Anyone can report a project.</p> },
        { id: "plans", title: "Plans, credits and ads", body: (
          <ul>
            <li>Free accounts include 5 AI credits. Search is never metered.</li>
            <li>Paid plans and ads unlock features and visibility. They never change scores, flags, similarity or the order of organic results.</li>
            <li>Sponsored content is always labelled. Ad prices shown in the prototype are assumptions.</li>
            <li>In the prototype, checkout is simulated: no payment endpoint is connected and no money is charged.</li>
          </ul>
        ) },
        { id: "liability", title: "Liability", body: <p>ProtoMeet is provided as is. To the extent the law allows, we are not liable for decisions made using information on the platform, or for dealings between users.</p> },
        { id: "contact", title: "Contact", body: <p>Questions about these terms can be sent to the team through the contact details listed in the project README.</p> },
      ]}
    />
  );
}
