"use client";

import Link from "next/link";
import { BookmarkSimple, ChatsCircle, House, Megaphone, PlusCircle, UsersThree } from "@phosphor-icons/react";
import clsx from "clsx";
import { AppIcon } from "@/components/ui/app-icon";
import { usePersona } from "@/lib/client/preview";

// The signed-in sidebar from the reference designs. Front-end prototype: only the Dashboard is built.
const ITEMS = [
  ["/dashboard", "Dashboard", House],
  ["/projects/new", "List a project", PlusCircle],
  ["/saved", "Saved", BookmarkSimple],
  ["/network", "Network", UsersThree],
  ["/messages", "Messages", ChatsCircle],
  ["/ads/new", "Create an ad", Megaphone],
] as const;

function SideNav({ items }: { items: readonly (readonly [string, string, React.ElementType])[] }) {
  return (
    <nav aria-label="Workspace" className="min-w-0">
      <p className="px-3 font-mono text-xs tracking-wide text-accent-600 uppercase">Workspace</p>
      <ul className="mt-3 flex gap-1 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
        {items.map(([href, text, Icon]) => {
          const on = href === "/dashboard";
          return (
            <li key={href}>
              <button type="button" aria-current={on ? "page" : undefined} className={clsx("relative flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium whitespace-nowrap transition-colors", on ? "bg-accent-50 text-accent-800 ring-1 ring-accent-100" : "text-zinc-500 hover:text-zinc-900")}>
                <Icon size={18} weight={on ? "fill" : "regular"} />
                {text}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

// Page frame for the signed-in workspace: sidebar on desktop, scrollable tab row on mobile.
export function Workspace({ children }: { children: React.ReactNode }) {
  // Investors back projects; they do not list them.
  const persona = usePersona();
  const items = ITEMS.filter(([href]) => href !== "/projects/new" || persona !== "investor");
  return (
    <div className="mx-auto grid max-w-[1320px] gap-8 px-4 pt-8 pb-24 md:px-6 lg:grid-cols-[210px_1fr]">
      <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
        <SideNav items={items} />
        {/* Upgrade card from the reference sidebar; plans live on the Pricing page */}
        <Link href="/pricing" className="group mt-6 hidden rounded-2xl bg-gradient-to-br from-accent-50 to-sun-50 p-4 ring-1 ring-accent-100 transition hover:ring-accent-300 lg:block">
          <AppIcon name="crown" size={34} />
          <p className="mt-2 text-sm font-semibold text-zinc-950">Upgrade to Pro</p>
          <p className="mt-0.5 text-xs text-zinc-500">Get more features</p>
          <span className="mt-3 inline-flex h-8 items-center rounded-full bg-accent-700 px-3.5 text-xs font-medium text-white transition group-hover:bg-accent-800">Go Pro</span>
        </Link>
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
