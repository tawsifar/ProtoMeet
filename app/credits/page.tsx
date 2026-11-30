import type { Metadata } from "next";
import Image from "next/image";
import { PHOTO_CREDITS } from "@/lib/reference/photo-credits";

export const metadata: Metadata = { title: "Image credits" };

const WHERE: Record<string, string> = { "hero-dhaka": "Home page hero", "auth-river": "Sign-in panel" };

export default function CreditsPage() {
  const rows = Object.entries(PHOTO_CREDITS);
  return (
    <div className="mx-auto max-w-5xl px-4 pt-10 pb-24 md:px-6">
      <p className="font-mono text-xs text-accent-600">Credits</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tighter text-zinc-950 md:text-[2.75rem] md:leading-[1.1]">Image credits</h1>
      <p className="mt-4 max-w-[62ch] leading-relaxed text-zinc-600">
        Every photo on ProtoMeet comes from Wikimedia Commons, Pexels or the ProtoMeet team, under the licence shown, and is stored with the app so the
        demo works offline. Photos illustrate a project&apos;s setting; they do not show the fictional teams. None are
        AI-generated. Photos may be cropped and colour-tinted.
      </p>
      <ul className="mt-10 divide-y divide-zinc-200/80 border-y border-zinc-200/80">
        {rows.map(([key, c]) => (
          <li key={key} className="grid grid-cols-[96px_1fr] gap-4 py-4 sm:grid-cols-[120px_1fr_auto] sm:items-center">
            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-zinc-200">
              <Image src={WHERE[key] ? `/images/${key}.jpg` : `/images/covers/${key}.jpg`} alt="" fill sizes="120px" className="object-cover" />
            </div>
            <div className="min-w-0 text-sm">
              <p className="truncate font-medium">{c.title}</p>
              <p className="text-zinc-500">by {c.author}</p>
              <p className="mt-0.5 text-xs text-zinc-400">Used for: {WHERE[key] ?? `${key} project cover`}</p>
            </div>
            <div className="col-start-2 flex gap-3 text-xs sm:col-start-auto">
              {c.licenseUrl ? (
                <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-zinc-100 px-2.5 py-1 text-zinc-700 hover:bg-zinc-200">{c.license}</a>
              ) : (
                <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-zinc-700">{c.license}</span>
              )}
              {c.source && <a href={c.source} target="_blank" rel="noopener noreferrer" className="py-1 text-accent-700 hover:underline">Source</a>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
