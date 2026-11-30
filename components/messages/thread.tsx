"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Check, PaperPlaneRight, X } from "@phosphor-icons/react";
import clsx from "clsx";
import { Avatar } from "@/components/ui/avatar";
import { notConnected } from "@/components/layout/prototype";
import { usePersona } from "@/lib/client/preview";
import { CONVERSATIONS } from "@/lib/data/mock/workspace";

const NOT_SAVED = "needs sign-in and the database, which are not connected yet in this front-end prototype.";

// Front-end prototype: shows a sample conversation. Sending and answering requests need the back-end.
export function Thread({ id }: { id: string }) {
  const persona = usePersona();
  const [text, setText] = useState("");
  const c = persona ? CONVERSATIONS[persona].find((x) => x.id === id) : undefined;

  if (!c) {
    return (
      <div className="grid h-[70dvh] place-items-center rounded-[1.25rem] border border-dashed border-zinc-300 text-center">
        <div>
          <p className="font-medium">This sample conversation belongs to the other side of the preview</p>
          <Link href="/messages" className="mt-2 inline-block text-sm text-accent-700 hover:underline">Back to messages</Link>
        </div>
      </div>
    );
  }

  function send() {
    if (!text.trim()) return;
    notConnected(`Messaging ${NOT_SAVED} Your message was not sent.`);
  }

  return (
    <section className="flex h-[78dvh] min-h-[480px] flex-col overflow-hidden rounded-[1.25rem] border border-zinc-200/70 bg-white">
      <header className="flex items-center gap-3 border-b border-zinc-100 px-5 py-4">
        <Link href="/messages" aria-label="Back to messages" className="grid size-9 place-items-center rounded-full text-zinc-500 hover:bg-zinc-100 md:hidden"><ArrowLeft size={16} /></Link>
        <Avatar name={c.other.name} size={36} />
        <div className="min-w-0">
          <Link href={c.other.href} className="block truncate font-medium hover:underline">{c.other.name}</Link>
          <p className="text-xs text-zinc-500"><span className="capitalize">{c.other.role}</span> · {c.other.context}</p>
        </div>
      </header>

      <div data-lenis-prevent className="flex-1 space-y-2 overflow-y-auto overscroll-contain px-5 py-4">
        {c.messages.map((m, i) => (
          <div key={i} className={clsx("flex", m.mine ? "justify-end" : "justify-start")}>
            <div className={clsx("max-w-[78%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed", m.mine ? "rounded-br-md bg-accent-700 text-zinc-50" : "rounded-bl-md bg-zinc-100 text-zinc-900")}>
              <p className="break-words whitespace-pre-wrap">{m.body}</p>
              <p className={clsx("mt-1 text-[10px]", m.mine ? "text-zinc-400" : "text-zinc-500")}>{m.at}</p>
            </div>
          </div>
        ))}
      </div>

      {c.status === "request" && (
        <div className="flex flex-wrap items-center gap-2 border-t border-zinc-100 bg-accent-50/60 px-5 py-3 text-sm">
          <span className="flex-1">{c.other.name} sent you a message request. Reply or accept to keep talking.</span>
          <button type="button" data-demo={`Accepting a request ${NOT_SAVED}`} className="inline-flex h-8 items-center gap-1 rounded-full bg-accent-700 px-3 text-xs font-medium text-zinc-50 active:scale-95"><Check size={12} /> Accept</button>
          <button type="button" data-demo={`Declining a request ${NOT_SAVED}`} className="inline-flex h-8 items-center gap-1 rounded-full px-3 text-xs text-zinc-600 ring-1 ring-zinc-300 active:scale-95"><X size={12} /> Decline</button>
        </div>
      )}

      <form onSubmit={(e) => { e.preventDefault(); send(); }} className="flex items-end gap-2 border-t border-zinc-100 p-3">
        <label className="sr-only" htmlFor="chat-input">Message</label>
        <textarea
          id="chat-input"
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, 2000))}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } }}
          rows={1}
          placeholder={`Message ${c.other.name}`}
          className="max-h-40 min-h-11 flex-1 resize-none rounded-2xl border border-zinc-200 px-4 py-2.5 text-[15px] focus:border-accent-500 focus:outline-none"
        />
        <button type="submit" disabled={!text.trim()} aria-label="Send" className="grid size-11 shrink-0 place-items-center rounded-full bg-accent-700 text-zinc-50 transition active:scale-95 disabled:opacity-40"><PaperPlaneRight size={17} /></button>
      </form>
    </section>
  );
}
