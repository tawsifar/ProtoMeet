"use client";

import { CaretDown } from "@phosphor-icons/react";
import clsx from "clsx";

// Shared form controls. Label above input, helper below (design rule).
const input =
  "w-full rounded-xl border border-zinc-200 bg-white px-3.5 text-[15px] text-zinc-900 transition-[border-color,box-shadow] duration-300 placeholder:text-zinc-400 hover:border-zinc-300 focus:border-accent-500 focus:shadow-[0_0_0_4px_var(--color-accent-50)] focus:outline-none";

type Base = { label: string; hint?: string; optional?: boolean; className?: string };

function Wrap({ label, hint, optional, className, children }: Base & { children: React.ReactNode }) {
  return (
    <label className={clsx("grid gap-2", className)}>
      <span className="text-sm font-medium text-zinc-800">
        {label} {optional && <span className="font-normal text-zinc-400">(optional)</span>}
      </span>
      {children}
      {hint && <span className="text-xs text-zinc-500">{hint}</span>}
    </label>
  );
}

export function TextInput({ value, onChange, placeholder, type = "text", maxLength, ...base }: Base & { value: string; onChange: (v: string) => void; placeholder?: string; type?: string; maxLength?: number }) {
  return (
    <Wrap {...base}>
      <input type={type} value={value} maxLength={maxLength} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={clsx(input, "h-11")} />
    </Wrap>
  );
}

export function TextArea({ value, onChange, placeholder, rows = 4, maxLength, ...base }: Base & { value: string; onChange: (v: string) => void; placeholder?: string; rows?: number; maxLength?: number }) {
  return (
    <Wrap {...base}>
      <textarea value={value} rows={rows} maxLength={maxLength} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className={clsx(input, "resize-none py-3")} />
      {maxLength && <span className="-mt-1 text-right font-mono text-xs text-zinc-400">{value.length}/{maxLength}</span>}
    </Wrap>
  );
}

export function SelectInput({ value, onChange, options, placeholder = "Choose", ...base }: Base & { value: string; onChange: (v: string) => void; options: readonly string[]; placeholder?: string }) {
  return (
    <Wrap {...base}>
      <span className="relative block">
        <select value={value} onChange={(e) => onChange(e.target.value)} className={clsx(input, "h-11 appearance-none pr-10")}>
          <option value="">{placeholder}</option>
          {options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <CaretDown size={14} className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-zinc-400" />
      </span>
    </Wrap>
  );
}

export function PillGroup<T extends string>({ label, options, value, onChange, hint }: { label: string; options: readonly T[]; value: T[]; onChange: (v: T[]) => void; hint?: string }) {
  return (
    <fieldset className="grid gap-2">
      <legend className="mb-2 text-sm font-medium text-zinc-800">{label}</legend>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => {
          const on = value.includes(o);
          return (
            <button
              key={o}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(on ? value.filter((x) => x !== o) : [...value, o])}
              className={clsx("rounded-full px-3 py-1.5 text-sm transition-[background-color,color,transform] duration-300 active:scale-95", on ? "bg-accent-700 text-zinc-50" : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200")}
            >
              {o}
            </button>
          );
        })}
      </div>
      {hint && <span className="text-xs text-zinc-500">{hint}</span>}
    </fieldset>
  );
}

export function Toggle({ label, hint, checked, onChange }: { label: string; hint?: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-4">
      <span>
        <span className="block text-sm font-medium text-zinc-800">{label}</span>
        {hint && <span className="mt-0.5 block text-xs text-zinc-500">{hint}</span>}
      </span>
      <input type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span aria-hidden className="relative mt-0.5 h-6 w-11 shrink-0 rounded-full bg-zinc-300 transition-colors duration-300 peer-checked:bg-accent-600 peer-focus-visible:outline-2 peer-focus-visible:outline-accent-600 after:absolute after:top-0.5 after:left-0.5 after:size-5 after:rounded-full after:bg-white after:shadow after:transition-transform after:duration-300 peer-checked:after:translate-x-5" />
    </label>
  );
}
