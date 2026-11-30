"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { Avatar } from "@/components/ui/avatar";
import { DemoTag } from "@/components/layout/prototype";
import { PreviewChooser } from "@/components/layout/workspace";
import { usePersona } from "@/lib/client/preview";
import { CONVERSATIONS } from "@/lib/data/mock/workspace";

// Front-end prototype: messages need sign-in and the database, so the inbox shows sample conversations
// for the previewed side. Until a side is picked, the chooser is shown instead.
export function MessagesGate({ children }: { children: React.ReactNode }) {
  const persona = usePersona();
  return persona ? children : <div className="mx-auto max-w-[1180px] px-4 pt-8 pb-16 md:px-6"><PreviewChooser /></div>;
}

export function Inbox() {
  const persona = usePersona();
  const activeId = usePathname().split("/")[2];
  if (!persona) return null;
  const items = CONVERSATIONS[persona];

  return (
    <aside className={clsx("rounded-[1.25rem] border border-zinc-200/70 bg-white md:block", activeId ? "hidden" : "block")}>
      <div className="px-5 pt-5">
        <h1 className="text-xl font-semibold tracking-tight">Messages</h1>
        <DemoTag className="mt-2" />
      </div>
      <ul data-lenis-prevent className="mt-3 max-h-[70dvh] overflow-y-auto overscroll-contain px-2 pb-2">
        {items.map((c) => {
          const last = c.messages.at(-1)!;
          return (
            <li key={c.id}>
              <Link href={`/messages/${c.id}`} aria-current={c.id === activeId ? "page" : undefined} className={clsx("flex items-center gap-3 rounded-2xl px-3 py-3 transition-colors", c.id === activeId ? "bg-zinc-100" : "hover:bg-zinc-50")}>
                <Avatar name={c.other.name} size={40} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className={clsx("truncate text-sm", c.unread ? "font-semibold" : "font-medium")}>{c.other.name}</span>
                    {c.status === "request" && <span className="shrink-0 rounded-full bg-accent-50 px-2 py-0.5 text-[10px] font-medium text-accent-700">Request</span>}
                  </span>
                  <span className={clsx("block truncate text-xs", c.unread ? "text-zinc-900" : "text-zinc-500")}>{last.mine && "You: "}{last.body}</span>
                </span>
                <span className="flex shrink-0 flex-col items-end gap-1">
                  <span className="text-[11px] text-zinc-400">{c.lastAt}</span>
                  {c.unread && <span aria-label="Unread" className="size-2 rounded-full bg-accent-600" />}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
