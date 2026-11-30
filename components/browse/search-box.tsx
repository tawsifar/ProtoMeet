"use client";

import { MagnifyingGlass, Sparkle } from "@phosphor-icons/react";

// Front-end prototype: the search bar is shown as designed; instant matches and Smart search come later.
export function SearchBox() {
  return (
    <div className="relative">
      <div className="flex items-center gap-3 rounded-2xl border border-zinc-200/80 bg-white px-5 py-2 shadow-[0_20px_40px_-28px_rgba(24,24,27,0.35)] transition-[border-color,box-shadow] duration-300 focus-within:border-zinc-300 focus-within:shadow-[0_24px_48px_-26px_rgba(24,24,27,0.4)]">
        <MagnifyingGlass size={20} className="shrink-0 text-zinc-400" />
        <input
          aria-label="Search projects, sectors, hackathons or investors"
          placeholder='Try "dokan khatta" or "agritech prototype outside dhaka"'
          className="h-12 min-w-0 flex-1 bg-transparent text-[15px] text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
        />
        <button
          type="button"
          className="hidden items-center gap-1.5 rounded-full bg-accent-700 px-4 py-2 text-sm font-medium text-zinc-50 transition-[background-color,transform] duration-300 hover:bg-accent-800 active:scale-[0.97] sm:inline-flex"
        >
          <Sparkle size={14} weight="fill" className="text-accent-100" />
          Smart search
        </button>
      </div>
    </div>
  );
}
