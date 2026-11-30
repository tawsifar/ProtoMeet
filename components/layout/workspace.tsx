"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { ArrowRight, Binoculars, BookmarkSimple, ChatsCircle, House, Megaphone, PlusCircle, Rocket, UsersThree } from "@phosphor-icons/react";
import clsx from "clsx";
import { AppIcon } from "@/components/ui/app-icon";
import { DemoTag } from "@/components/layout/prototype";
import { setPersona, usePersona } from "@/lib/client/preview";

// The signed-in sidebar from the reference designs. Front-end prototype: there are no accounts yet,
// so the visitor previews the workspace as a sample builder or investor.
const ITEMS = [
  ["/dashboard", "Dashboard", House],
  ["/projects/new", "List a project", PlusCircle],
  ["/saved", "Saved", BookmarkSimple],
  ["/network", "Network", UsersThree],
  ["/messages", "Messages", ChatsCircle],
] as const;

function SideNav({ items }: { items: readonly (readonly [string, string, React.ElementType])[] }) {
  const path = usePathname();
  const pill = "relative flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium whitespace-nowrap transition-colors";
  return (
    <nav aria-label="Workspace" className="min-w-0">
      <p className="px-3 font-mono text-xs tracking-wide text-accent-600 uppercase">Workspace</p>
      <ul className="mt-3 flex gap-1 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
        {items.map(([href, text, Icon]) => {
          const on = path === href || path.startsWith(`${href}/`);
          return (
            <li key={href}>
              <Link href={href} aria-current={on ? "page" : undefined} className={clsx(pill, on ? "text-accent-800" : "text-zinc-500 hover:text-zinc-900")}>
                {on && <motion.span layoutId="workspace-nav" transition={{ type: "spring", stiffness: 400, damping: 32 }} className="absolute inset-0 rounded-xl bg-accent-50 ring-1 ring-accent-100" />}
                <Icon size={18} weight={on ? "fill" : "regular"} className="relative" />
                <span className="relative">{text}</span>
              </Link>
            </li>
          );
        })}
        <li>
          <button type="button" data-demo="The ad builder is not connected yet in this front-end prototype." className={clsx(pill, "text-zinc-500 hover:text-zinc-900")}>
            <Megaphone size={18} /> Create an ad
          </button>
        </li>
      </ul>
    </nav>
  );
}

// Page frame for the workspace: sidebar on desktop, scrollable tab row on mobile.
export function Workspace({ children }: { children: React.ReactNode }) {
  const persona = usePersona();
  // Investors back projects; they do not list them.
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
      <div className="min-w-0">{persona ? children : <PreviewChooser />}</div>
    </div>
  );
}

const CHOICES = [
  { id: "builder", title: "Visit as a builder", body: "Tawsif Azam · KarkhanaSafe, Aethermind 2026 finalist", Icon: Rocket },
  { id: "investor", title: "Visit as an investor", body: "Alif Abdullah · Banana Company", Icon: Binoculars },
] as const;

// Shown instead of a workspace page until the visitor picks a side (there is no sign-in yet).
export function PreviewChooser() {
  return (
    <div className="mx-auto max-w-2xl py-6 text-center">
      <p className="font-mono text-xs text-accent-600">Workspace preview</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tighter text-zinc-950 md:text-[2.75rem] md:leading-[1.1]">See ProtoMeet from either side</h1>
      <p className="mx-auto mt-4 max-w-md text-zinc-600">Sign-in is not connected yet. Pick a side to open its workspace with sample data.</p>
      <DemoTag className="mt-4" />
      <div className="mt-8 grid gap-4 text-left sm:grid-cols-2">
        {CHOICES.map(({ id, title, body, Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => setPersona(id)}
            className="group flex flex-col gap-4 rounded-3xl border border-zinc-200 bg-white p-6 transition-[border-color,box-shadow,transform] duration-300 ease-out-expo hover:border-accent-500 hover:shadow-[0_0_0_4px_var(--color-accent-50)] active:scale-[0.98]"
          >
            <span className="grid size-12 place-items-center rounded-2xl bg-accent-50 text-accent-700 transition-colors group-hover:bg-accent-600 group-hover:text-white"><Icon size={22} /></span>
            <span>
              <span className="block font-semibold tracking-tight">{title}</span>
              <span className="mt-1 block text-sm text-zinc-500">{body}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-700">Open workspace <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" /></span>
          </button>
        ))}
      </div>
    </div>
  );
}
