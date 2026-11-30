import type { Metadata } from "next";
import { Legal } from "@/components/layout/legal";

export const metadata: Metadata = { title: "Privacy" };

const AI_FIELDS = [
  ["Project Brief, Deep Check wording", "Name, pitch, problem, description, feature titles, flag codes"],
  ["Smart search", "The search text you type"],
  ["Similarity, Compare", "Feature titles and the matched pairs our code found"],
  ["Matching reasons", "Sectors, stages and the scores our code computed"],
];

export default function PrivacyPage() {
  return (
    <Legal
      title="Privacy"
      updated="28 Nov 2026"
      intro="What we collect, why, and which fields go to which outside service. We keep it to what the product needs."
      sections={[
        { id: "collect", title: "What we collect", body: (
          <ul>
            <li>Account: name, email, password (stored only as a hash), role, district.</li>
            <li>Projects: the fields teams enter, including monthly metrics and contact channels.</li>
            <li>Investor interests: sectors, stages, ticket band, location preference, keywords.</li>
            <li>Activity: searches, project views, contact reveals and connection requests, to run the product and our SDG 8.3 indicators.</li>
            <li>Messages between users, readable only by the two people in each conversation.</li>
          </ul>
        ) },
        { id: "contact", title: "Contact details", body: <p>Email, phone and WhatsApp are shown only to logged-in users, and only the channels each representative chooses. Every reveal is logged, and each user can reveal at most 30 contacts per day to stop scraping.</p> },
        { id: "messages", title: "Messages", body: <p>Messages you send on ProtoMeet are stored in our database and can be read only by the two people in the conversation. They are never sent to AI providers. If someone is not connected with you yet, they can send one message request; declining it closes the conversation. Deleting your account deletes your messages.</p> },
        { id: "ai", title: "AI providers", body: (
          <>
            <p>AI calls go through one router, in this order: Google Gemini (two keys), Groq, NVIDIA Nemotron through OpenRouter, then our offline engine. We send only the fields a task needs:</p>
            <div className="overflow-hidden rounded-2xl border border-zinc-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-zinc-50 text-xs text-zinc-500"><tr><th className="px-4 py-2.5 font-medium">Feature</th><th className="px-4 py-2.5 font-medium">Fields sent</th></tr></thead>
                <tbody className="divide-y divide-zinc-100">
                  {AI_FIELDS.map(([f, d]) => <tr key={f}><td className="px-4 py-2.5">{f}</td><td className="px-4 py-2.5 text-zinc-600">{d}</td></tr>)}
                </tbody>
              </table>
            </div>
            <p>We never send emails, phone numbers, passwords or fields the team marked hidden. Free-tier AI providers may process submitted text under their own terms.</p>
          </>
        ) },
        { id: "analytics", title: "Analytics", body: <p>We use PostHog for product analytics and error tracking. Events carry internal IDs only, never emails, phones or free text. Session replay masks every input and never records checkout pages.</p> },
        { id: "payments", title: "Payments", body: <p>In the prototype no payment provider is connected. Checkout never asks for a PIN, OTP, card number or account number.</p> },
        { id: "rights", title: "Your choices", body: <p>You can edit or delete your projects, hide revenue and funding from the public, turn investor discoverability off, and ask us to delete your account.</p> },
      ]}
    />
  );
}
