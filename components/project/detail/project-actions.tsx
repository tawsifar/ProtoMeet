"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, BookmarkSimple, ChatCircleText, ChatsCircle, Flag, Scales, UserPlus } from "@phosphor-icons/react";
import clsx from "clsx";
import { toggleSave, useSaved } from "@/lib/client/saved";
import { Dialog } from "@/components/ui/dialog";
import { notConnected } from "@/components/layout/prototype";

type Props = {
  slug: string;
  name: string;
  projectId?: string; // project pages
  userId?: string; // investor profiles: connect with this user
  others: { slug: string; name: string }[];
  mode?: "project" | "investor"; // investor profiles only offer Connect
};

const REASONS = ["Information looks false", "Not a hackathon project", "Copied from another team", "Offensive content", "Something else"];

const btn =
  "inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-medium transition-[background-color,box-shadow,transform,color] duration-300 ease-out-expo active:scale-[0.97]";

// Front-end prototype: Save and Compare work in the browser. Contact, Connect, Message and Report
// open their forms, but nothing is sent until sign-in and the database are connected.
export function ProjectActions({ slug, name, projectId, others, mode = "project" }: Props) {
  const isProject = mode === "project";
  const saved = useSaved();
  const isSaved = !!projectId && saved.includes(projectId);
  const [open, setOpen] = useState<"" | "connect" | "message" | "compare" | "report">("");
  const [message, setMessage] = useState("");
  const [note, setNote] = useState("");
  const [reason, setReason] = useState("");

  function notSent(what: string) {
    setOpen("");
    notConnected(`${what} needs sign-in and the database, which are not connected yet. Nothing was sent.`);
  }

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        {isProject && <button type="button" data-demo="Contact details unlock after sign-in, which is not connected yet." className={clsx(btn, "bg-accent-700 text-zinc-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_10px_24px_-12px_rgba(24,24,27,0.55)] hover:bg-accent-800")}>
          <ChatCircleText size={17} /> Contact
        </button>}
        <button type="button" onClick={() => setOpen("connect")} className={clsx(btn, "bg-white ring-1 ring-zinc-200 hover:ring-zinc-300")}>
          <UserPlus size={17} /> Connect
        </button>
        <button type="button" onClick={() => setOpen("message")} className={clsx(btn, "bg-white ring-1 ring-zinc-200 hover:ring-zinc-300")}>
          <ChatsCircle size={17} /> Message
        </button>
        {isProject && <motion.button
          type="button"
          whileTap={{ scale: 0.85 }}
          onClick={() => projectId && toggleSave(projectId)}
          aria-pressed={isSaved}
          className={clsx(btn, "px-4", isSaved ? "bg-accent-700 text-zinc-50" : "bg-white ring-1 ring-zinc-200 hover:ring-zinc-300")}
        >
          <BookmarkSimple size={17} weight={isSaved ? "fill" : "regular"} /> {isSaved ? "Saved" : "Save"}
        </motion.button>}
        {isProject && <button type="button" onClick={() => setOpen("compare")} className={clsx(btn, "bg-white ring-1 ring-zinc-200 hover:ring-zinc-300")}>
          <Scales size={17} /> Compare
        </button>}
        {isProject && <button type="button" onClick={() => setOpen("report")} className={clsx(btn, "px-3 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900")}>
          <Flag size={17} /> Report
        </button>}
      </div>

      <Dialog open={open === "connect"} onClose={() => setOpen("")} title="Send a connection request">
        <form onSubmit={(e) => { e.preventDefault(); notSent("A connection request"); }}>
          <label className="grid gap-2">
            <span className="text-sm font-medium text-zinc-800">Note <span className="font-normal text-zinc-400">(optional)</span></span>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value.slice(0, 300))}
              rows={4}
              placeholder={`Hi, I came across ${name} and would like to learn more.`}
              className="resize-none rounded-xl border border-zinc-200 p-3 text-sm transition-[border-color,box-shadow] focus:border-accent-500 focus:shadow-[0_0_0_4px_var(--color-accent-50)] focus:outline-none"
            />
            <span className="text-right font-mono text-xs text-zinc-400">{note.length}/300</span>
          </label>
          <p className="text-xs text-zinc-500">When accepted, you both see each other&apos;s contact details under Network.</p>
          <SubmitButton>Send request</SubmitButton>
        </form>
      </Dialog>

      <Dialog open={open === "message"} onClose={() => setOpen("")} title={`Message ${name}`}>
        <form onSubmit={(e) => { e.preventDefault(); notSent("Messaging"); }}>
          <label className="grid gap-2">
            <span className="text-sm font-medium text-zinc-800">Your message</span>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value.slice(0, 2000))}
              rows={5}
              placeholder={`Hi, I came across ${name} on ProtoMeet and would like to talk.`}
              className="resize-none rounded-xl border border-zinc-200 p-3 text-sm transition-[border-color,box-shadow] focus:border-accent-500 focus:shadow-[0_0_0_4px_var(--color-accent-50)] focus:outline-none"
            />
          </label>
          <p className="mt-2 text-xs text-zinc-500">If you are not connected yet, this goes as a message request: one message until they accept or reply.</p>
          <SubmitButton disabled={!message.trim()}>Send message</SubmitButton>
        </form>
      </Dialog>

      <Dialog open={open === "compare"} onClose={() => setOpen("")} title={`Compare ${name} with…`}>
        <p className="mb-3 text-sm text-zinc-500">Shows a similarity score with what is the same and what is different. Uses 1 AI credit.</p>
        <ul data-lenis-prevent className="max-h-80 divide-y divide-zinc-100 overflow-y-auto">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/compare?a=${slug}&b=${o.slug}`} className="group flex items-center justify-between rounded-xl px-2 py-3 text-sm transition-colors hover:bg-zinc-50">
                {o.name}
                <ArrowRight size={14} className="text-zinc-400 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </Dialog>

      <Dialog open={open === "report"} onClose={() => setOpen("")} title={isProject ? "Report this project" : "Report this profile"}>
        <form onSubmit={(e) => { e.preventDefault(); notSent("Reporting"); }}>
          <fieldset className="space-y-1">
            <legend className="mb-2 text-sm text-zinc-500">Why are you reporting it?</legend>
            {REASONS.map((r) => (
              <label key={r} className="flex cursor-pointer items-center gap-3 rounded-xl px-2 py-2.5 text-sm hover:bg-zinc-50">
                <input type="radio" name="reason" value={r} checked={reason === r} onChange={() => setReason(r)} className="accent-accent-600" />
                {r}
              </label>
            ))}
          </fieldset>
          <SubmitButton disabled={!reason}>Send report</SubmitButton>
        </form>
      </Dialog>
    </>
  );
}

function SubmitButton({ children, disabled }: { children: React.ReactNode; disabled?: boolean }) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className="mt-5 h-11 w-full rounded-full bg-accent-700 text-sm font-medium text-zinc-50 transition-[background-color,transform,opacity] duration-300 hover:bg-accent-800 active:scale-[0.98] disabled:opacity-40"
    >
      {children}
    </button>
  );
}
