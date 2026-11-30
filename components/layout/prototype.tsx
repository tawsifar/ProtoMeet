"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Info } from "@phosphor-icons/react";

// Front-end prototype markers. No database, API or sign-in is connected yet, so the site says so
// everywhere: a banner on every page, a "demo data" tag on data screens, and a notice for any
// control marked data-demo="…" (the notice text) or calling notConnected().

const NOTICE_EVENT = "protomeet:not-connected";
const DEFAULT_NOTICE = "Not connected in this prototype yet. It arrives with the back-end.";

export function notConnected(message = DEFAULT_NOTICE) {
  window.dispatchEvent(new CustomEvent(NOTICE_EVENT, { detail: message }));
}

export function PrototypeBanner() {
  return (
    <p className="bg-accent-800 px-4 py-2 text-center text-xs text-accent-50">
      <b className="font-semibold">Front-end prototype</b> · demo data only · the database is not connected yet, so nothing you do is saved
    </p>
  );
}

export function DemoTag({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-800 ring-1 ring-amber-200 ${className}`}>
      <Info size={12} weight="bold" /> Demo data · database not connected yet
    </span>
  );
}

export function PrototypeNotice() {
  const [message, setMessage] = useState("");
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const show = (m: string) => {
      setMessage(m);
      clearTimeout(timer);
      timer = setTimeout(() => setMessage(""), 3600);
    };
    const onNotice = (e: Event) => show((e as CustomEvent<string>).detail);
    const onClick = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.("[data-demo]");
      if (!el) return;
      e.preventDefault();
      show(el.getAttribute("data-demo") || DEFAULT_NOTICE);
    };
    window.addEventListener(NOTICE_EVENT, onNotice);
    document.addEventListener("click", onClick);
    return () => {
      clearTimeout(timer);
      window.removeEventListener(NOTICE_EVENT, onNotice);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          role="status"
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ type: "spring", stiffness: 320, damping: 22 }}
          className="fixed bottom-6 left-1/2 z-[60] flex w-[min(92vw,30rem)] -translate-x-1/2 items-start gap-2.5 rounded-2xl bg-zinc-900 px-5 py-3.5 text-sm leading-snug text-zinc-50 shadow-2xl"
        >
          <Info size={18} weight="fill" className="mt-px shrink-0 text-amber-400" /> {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
