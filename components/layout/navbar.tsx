"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValue } from "motion/react";
import { ChatsCircle, List, MagnifyingGlass, SignOut, X } from "@phosphor-icons/react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";
import { DockItem } from "@/components/ui/dock";
import { Avatar } from "@/components/ui/avatar";
import { setPersona, usePersona } from "@/lib/client/preview";
import { PERSONAS } from "@/lib/data/mock/workspace";

const LINKS = [
  { href: "/browse", label: "Browse projects" },
  { href: "/#how", label: "How it works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/dashboard", label: "Preview workspace" },
];

// Front-end prototype: no accounts yet. "Preview workspace" shows the signed-in look with sample data,
// and Log in / Get started open screens whose sign-in is not connected yet.
export function Navbar() {
  const [open, setOpen] = useState(false);
  const persona = usePersona();
  const me = persona && PERSONAS[persona];
  const mouseX = useMotionValue(Infinity);

  return (
    <header className="sticky top-0 z-40 px-4 pt-4">
      <nav
        aria-label="Main"
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/60 bg-white/70 py-2 pr-2 pl-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_12px_32px_-18px_rgba(20,71,50,0.3)] backdrop-blur-xl"
      >
        <Logo />

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <DockItem mouseX={mouseX}>
                <Link
                  href={l.href}
                  className="inline-block rounded-full px-3.5 py-2 text-sm text-zinc-600 transition-colors duration-300 hover:bg-accent-50 hover:text-accent-800"
                >
                  {l.label}
                </Link>
              </DockItem>
            </li>
          ))}
        </ul>

        <div className="hidden min-w-[200px] items-center justify-end gap-1 md:flex">
          <DockItem mouseX={mouseX} max={1.35}>
            <Link href="/browse" aria-label="Search projects" className="grid size-10 place-items-center rounded-full text-zinc-700 transition-colors hover:bg-accent-50 hover:text-accent-800">
              <MagnifyingGlass size={19} />
            </Link>
          </DockItem>
          {me ? (
            <>
              {/* Sample unread count for the previewed side */}
              <DockItem mouseX={mouseX} max={1.35}>
                <Link href="/messages" aria-label={`Messages, ${me.unread} unread`} className="relative grid size-10 place-items-center rounded-full text-zinc-700 transition-colors hover:bg-zinc-100">
                  <ChatsCircle size={20} />
                  <span className="absolute top-1 right-1 grid min-w-4 place-items-center rounded-full bg-accent-600 px-1 text-[10px] leading-4 font-medium text-white">{me.unread}</span>
                </Link>
              </DockItem>
              <DockItem mouseX={mouseX}>
                <Link href="/dashboard" className="inline-flex h-10 items-center gap-1.5 rounded-full px-3.5 text-sm text-zinc-700 transition-colors hover:bg-zinc-100">
                  <Avatar name={me.name} size={26} />
                  <span className="max-w-28 truncate">{me.name.split(" ")[0]}</span>
                </Link>
              </DockItem>
              <DockItem mouseX={mouseX}>
                <button type="button" onClick={() => setPersona(null)} aria-label="Exit preview" title="Exit preview" className="grid size-10 place-items-center rounded-full text-zinc-700 transition-colors hover:bg-zinc-100">
                  <SignOut size={17} />
                </button>
              </DockItem>
            </>
          ) : (
            <>
              <DockItem mouseX={mouseX}><Button href="/login" variant="ghost">Log in</Button></DockItem>
              <DockItem mouseX={mouseX}><Button href="/signup">Get started</Button></DockItem>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="grid size-10 place-items-center rounded-full text-zinc-800 transition active:scale-95 md:hidden"
        >
          {open ? <X size={20} /> : <List size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="mx-auto mt-2 max-w-6xl rounded-3xl border border-zinc-200/70 bg-white/95 p-3 shadow-xl backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-zinc-700 hover:bg-zinc-100">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            {me ? (
              <div className="mt-2 flex items-center gap-3 border-t border-zinc-100 px-4 pt-3">
                <Avatar name={me.name} size={30} />
                <Link href="/messages" onClick={() => setOpen(false)} className="flex-1 text-sm text-zinc-700">{me.name} · {me.unread} unread messages</Link>
                <button type="button" onClick={() => setPersona(null)} className="text-sm text-zinc-500 underline-offset-4 hover:underline">Exit preview</button>
              </div>
            ) : (
              <div className="mt-2 grid grid-cols-2 gap-2 border-t border-zinc-100 pt-3">
                <Button href="/login" variant="secondary" className="w-full">Log in</Button>
                <Button href="/signup" className="w-full">Get started</Button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
