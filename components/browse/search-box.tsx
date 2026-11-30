"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Buildings, MagnifyingGlass, Rocket, Sparkle, SquaresFour, Trophy, X } from "@phosphor-icons/react";
import clsx from "clsx";
import type { Investor, Project, Suggestion } from "@/lib/data";
import { suggest } from "@/lib/data/browse";

const GROUPS: { kind: Suggestion["kind"]; title: string; Icon: typeof Rocket }[] = [
  { kind: "project", title: "Projects", Icon: Rocket },
  { kind: "sector", title: "Sectors", Icon: SquaresFour },
  { kind: "hackathon", title: "Hackathons", Icon: Trophy },
  { kind: "investor", title: "Investors", Icon: Buildings },
];

function Highlight({ text, q }: { text: string; q: string }) {
  const i = text.toLowerCase().indexOf(q.toLowerCase());
  if (!q || i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark className="rounded bg-accent-100 px-0.5 text-accent-700">{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}

type Props = {
  initial: string;
  projects: Project[];
  investors: Investor[];
  onSearch: (q: string) => void; // Enter with no suggestion chosen: AI Smart Search
  onPick: (s: Suggestion) => void;
};

export function SearchBox({ initial, projects, investors, onSearch, onPick }: Props) {
  const id = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [value, setValue] = useState(initial);
  const [list, setList] = useState<Suggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  // Debounced instant matches (PRD §8.4 A layer 1: 150 ms, from 2 characters).
  useEffect(() => {
    const t = setTimeout(() => {
      setList(suggest(projects, investors, value));
      setActive(-1);
    }, 150);
    return () => clearTimeout(t);
  }, [value, projects, investors]);

  // "/" focuses search from anywhere on the page.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "/" && document.activeElement?.tagName !== "INPUT") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function pick(s: Suggestion) {
    setOpen(false);
    onPick(s);
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpen(true);
      setActive((a) => Math.min(a + 1, list.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, -1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (open && active >= 0) pick(list[active]);
      else {
        setOpen(false);
        onSearch(value.trim());
      }
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  }

  const show = open && list.length > 0;

  return (
    <div className="relative">
      <div
        className={clsx(
          "flex items-center gap-3 rounded-2xl border bg-white px-5 py-2 shadow-[0_20px_40px_-28px_rgba(24,24,27,0.35)] transition-[border-color,box-shadow] duration-300",
          show ? "border-zinc-300" : "border-zinc-200/80 focus-within:border-zinc-300 focus-within:shadow-[0_24px_48px_-26px_rgba(24,24,27,0.4)]",
        )}
      >
        <MagnifyingGlass size={20} className="shrink-0 text-zinc-400" />
        <input
          ref={inputRef}
          role="combobox"
          aria-expanded={show}
          aria-controls={`${id}-list`}
          aria-activedescendant={active >= 0 ? `${id}-opt-${active}` : undefined}
          aria-label="Search projects, sectors, hackathons or investors"
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 120)}
          onKeyDown={onKeyDown}
          placeholder='Try "dokan khatta" or "agritech prototype outside dhaka"'
          className="h-12 min-w-0 flex-1 bg-transparent text-[15px] text-zinc-900 placeholder:text-zinc-400 focus:outline-none"
        />
        {value && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setValue("");
              onSearch("");
              inputRef.current?.focus();
            }}
            className="grid size-8 place-items-center rounded-full text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-700 active:scale-90"
          >
            <X size={16} />
          </button>
        )}
        <button
          type="button"
          onClick={() => onSearch(value.trim())}
          className="hidden items-center gap-1.5 rounded-full bg-accent-700 px-4 py-2 text-sm font-medium text-zinc-50 transition-[background-color,transform] duration-300 hover:bg-accent-800 active:scale-[0.97] sm:inline-flex"
        >
          <Sparkle size={14} weight="fill" className="text-accent-100" />
          Smart search
        </button>
      </div>

      <AnimatePresence>
        {show && (
          <motion.div
            id={`${id}-list`}
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.99 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-3xl border border-zinc-200 bg-white p-2 shadow-[0_30px_60px_-24px_rgba(24,24,27,0.35)]"
          >
            {GROUPS.map(({ kind, title, Icon }) => {
              const items = list.map((s, i) => ({ s, i })).filter(({ s }) => s.kind === kind);
              if (!items.length) return null;
              return (
                <div key={kind} className="py-1">
                  <p className="px-3 pt-1 pb-1.5 text-[11px] font-medium tracking-wide text-zinc-400 uppercase">{title}</p>
                  {items.map(({ s, i }) => (
                    <div
                      key={`${s.kind}-${s.label}`}
                      id={`${id}-opt-${i}`}
                      role="option"
                      aria-selected={i === active}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => pick(s)}
                      onMouseEnter={() => setActive(i)}
                      className={clsx(
                        "flex cursor-pointer items-center gap-3 rounded-2xl px-3 py-2.5 text-sm transition-colors",
                        i === active ? "bg-zinc-100" : "",
                      )}
                    >
                      <Icon size={16} className="shrink-0 text-zinc-400" />
                      <span className="text-zinc-900"><Highlight text={s.label} q={value.trim()} /></span>
                      {s.kind === "investor" && <span className="truncate text-xs text-zinc-500">{s.sub}</span>}
                    </div>
                  ))}
                </div>
              );
            })}
            <p className="flex items-center justify-between border-t border-zinc-100 px-3 pt-2.5 pb-1 text-[11px] text-zinc-400">
              <span>
                <kbd className="font-mono">↑↓</kbd> to move · <kbd className="font-mono">Enter</kbd> to open
              </span>
              <span>No match? Press Enter for Smart search</span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
