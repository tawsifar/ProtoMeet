import Link from "next/link";
import { Logo } from "@/components/layout/logo";

const COLUMNS = [
  { title: "Product", links: [["Browse projects", "/browse"], ["Pricing", "/pricing"], ["List a project", "/signup"]] },
  // Icons8's free licence asks for a visible link; image credits live here instead of on each page.
  { title: "Legal", links: [["Terms", "/terms"], ["Privacy", "/privacy"], ["Image credits", "/credits"], ["Icons by Icons8", "https://icons8.com"]] },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-zinc-200/80 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-[2fr_1fr_1fr] md:px-6">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-3 text-sm font-medium text-accent-700">Where prototypes meet potential backers.</p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-500">
            ProtoMeet does not verify all information and does not give investment advice. AI output is
            information only. We never hold or move investment money.
          </p>
        </div>
        {COLUMNS.map((c) => (
          <div key={c.title}>
            <h2 className="text-xs font-medium tracking-wide text-zinc-400 uppercase">{c.title}</h2>
            <ul className="mt-4 space-y-2.5">
              {c.links.map(([label, href]) => (
                <li key={href}>
                  <Link href={href} className="text-sm text-zinc-600 transition-colors hover:text-zinc-950">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
