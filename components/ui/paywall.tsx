"use client";

import Link from "next/link";
import { ArrowRight, Lightning } from "@phosphor-icons/react";
import clsx from "clsx";
import { FREE_AI_CREDITS, useDemo } from "@/lib/client/demo-store";
import { Dialog } from "@/components/ui/dialog";

export function Paywall({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Dialog open={open} onClose={onClose} title={`You've used your ${FREE_AI_CREDITS} free AI checks`}>
      <p className="text-sm leading-relaxed text-zinc-600">
        Go Premium for unlimited AI. Search, Project Briefs and results you already opened stay free.
      </p>
      <Link
        href="/pricing"
        className="group mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-accent-700 text-sm font-medium text-zinc-50 transition-[background-color,transform] duration-300 hover:bg-accent-800 active:scale-[0.98]"
      >
        See Premium plans <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    </Dialog>
  );
}

export function CreditChip() {
  const { credits, premium } = useDemo();
  return (
    <span className={clsx("inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-xs", premium || credits ? "bg-accent-50 text-accent-700" : "bg-rose-50 text-rose-700")}>
      <Lightning size={13} weight="fill" />
      {premium ? "Premium · unlimited AI" : `${credits} of ${FREE_AI_CREDITS} free AI checks left`}
    </span>
  );
}
