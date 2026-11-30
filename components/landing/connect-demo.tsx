"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Cursor, PaperPlaneRight, UserPlus } from "@phosphor-icons/react";
import clsx from "clsx";
import { Avatar } from "@/components/ui/avatar";

// Looping demo of the real flow: press Connect -> request accepted -> chat opens -> messages arrive.
const STEPS = ["idle", "press", "sent", "accepted", "chat1", "chat2", "chat3"] as const;
const DURATION = [1400, 500, 1200, 1100, 1300, 1300, 2600];

const MESSAGES = [
  { me: false, text: "Loved your bKash settlement flow. Free for a call this week?" },
  { me: true, text: "Absolutely! Thursday at 4pm works for our team." },
  { me: false, text: "Great. Bring your traction numbers, I'll bring a co-investor." },
];

export function ConnectDemo() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(reduce ? STEPS.length - 1 : 0);
  useEffect(() => {
    if (reduce) return;
    const t = setTimeout(() => setI((n) => (n + 1) % STEPS.length), DURATION[i]);
    return () => clearTimeout(t);
  }, [i, reduce]);
  const step = STEPS[i];
  const at = (s: (typeof STEPS)[number]) => i >= STEPS.indexOf(s);
  const shown = at("chat3") ? 3 : at("chat2") ? 2 : at("chat1") ? 1 : 0;

  return (
    <div aria-hidden className="relative mx-auto w-full max-w-md">
      {/* Person card with the Connect button */}
      <div className="relative rounded-[1.25rem] border border-zinc-200/70 bg-white p-5 shadow-[0_24px_48px_-28px_rgba(20,71,50,0.45)]">
        <div className="flex items-center gap-3">
          <Avatar name="Alif Abdullah" size={56} className="ring-2 ring-accent-100" />
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-zinc-950">Alif Abdullah</p>
            <p className="text-xs text-zinc-500">Investor · Banana Company</p>
          </div>
          <motion.span
            animate={{ scale: step === "press" ? 0.9 : 1 }}
            className={clsx(
              "relative inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium transition-colors duration-300",
              at("accepted") ? "bg-accent-50 text-accent-700 ring-1 ring-accent-200" : at("sent") ? "bg-zinc-100 text-zinc-600" : "bg-accent-700 text-white",
            )}
          >
            {at("accepted") ? <><Check size={14} weight="bold" /> Connected</> : at("sent") ? "Request sent" : <><UserPlus size={14} /> Connect</>}
          </motion.span>
        </div>
        {/* Animated cursor that clicks Connect */}
        <motion.span
          className="pointer-events-none absolute text-zinc-900 drop-shadow"
          initial={false}
          animate={i <= 1 ? { right: 36, top: 34, opacity: 1 } : { right: -10, top: 70, opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          <Cursor size={22} weight="fill" />
        </motion.span>
      </div>

      {/* Chat opens once the request is accepted */}
      <AnimatePresence>
        {at("accepted") && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="mt-4 rounded-[1.25rem] border border-zinc-200/70 bg-white p-4 shadow-[0_24px_48px_-28px_rgba(20,71,50,0.45)]"
          >
            <p className="mb-3 text-xs font-medium text-zinc-500">Messages · now</p>
            <div className="min-h-[148px] space-y-2">
              <AnimatePresence initial={false}>
                {MESSAGES.slice(0, shown).map((m) => (
                  <motion.p
                    key={m.text}
                    initial={{ opacity: 0, y: 8, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 320, damping: 26 }}
                    className={clsx("w-fit max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-snug", m.me ? "ml-auto rounded-br-md bg-accent-700 text-white" : "rounded-bl-md bg-zinc-100 text-zinc-800")}
                  >
                    {m.text}
                  </motion.p>
                ))}
              </AnimatePresence>
              {shown < 3 && (
                <span className="inline-flex gap-1 rounded-2xl bg-zinc-100 px-3 py-2.5">
                  {[0, 1, 2].map((d) => (
                    <motion.span key={d} className="size-1.5 rounded-full bg-zinc-400" animate={{ y: [0, -3, 0] }} transition={{ repeat: Infinity, duration: 0.8, delay: d * 0.15 }} />
                  ))}
                </span>
              )}
            </div>
            <div className="mt-3 flex items-center gap-2 rounded-full bg-zinc-50 py-1.5 pr-1.5 pl-4 ring-1 ring-zinc-200">
              <span className="flex-1 text-sm text-zinc-400">Write a message…</span>
              <span className="grid size-8 place-items-center rounded-full bg-accent-700 text-white"><PaperPlaneRight size={14} /></span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
