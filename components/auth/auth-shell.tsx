import { CheckCircle } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";

const POINTS = [
  "Free to join, 5 free AI checks",
  "Search is unlimited for everyone",
  "No investment money ever passes through ProtoMeet",
];

export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 pt-10 pb-24 md:px-6 lg:grid-cols-[1fr_0.85fr] lg:gap-16 lg:pt-16">
      <div className="mx-auto w-full max-w-md lg:mx-0">{children}</div>
      <aside className="relative hidden gap-8 overflow-hidden rounded-[1.75rem] bg-accent-700 p-10 text-zinc-50 lg:flex lg:flex-col lg:justify-between">
        <div aria-hidden className="absolute -top-24 -right-24 size-72 rounded-full bg-accent-500/30 blur-3xl" />
        <p className="relative max-w-xs text-2xl leading-snug font-semibold tracking-tight">
          The project you built in 36 hours can keep going.
        </p>
        <div className="relative aspect-[4/3] w-full">
          <div aria-hidden className="absolute inset-[12%] rounded-full bg-accent-50/25 blur-3xl" />
          <Image src="/images/image-2.webp" alt="A hackathon prototype growing into a tree and then a busy shop, with the team celebrating" fill sizes="(min-width: 1024px) 440px, 0px" className="object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.25)]" />
        </div>
        <ul className="relative space-y-3">
          {POINTS.map((p) => (
            <li key={p} className="flex items-center gap-3 text-sm text-accent-50">
              <CheckCircle size={18} weight="fill" className="text-sun-500" /> {p}
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}

type FieldProps = {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  optional?: boolean;
  hint?: string;
  error?: string;
  autoComplete?: string;
  defaultValue?: string;
};

// Label above input, helper or error below (design rule). Errors are announced to screen readers.
export function Field({ label, name, type = "text", placeholder, optional, hint, error, autoComplete, defaultValue }: FieldProps) {
  const id = `f-${name}`;
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-sm font-medium text-zinc-800">
        {label} {optional && <span className="font-normal text-zinc-400">(optional)</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        required={!optional}
        autoComplete={autoComplete}
        defaultValue={defaultValue}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className={`h-11 rounded-xl border bg-white px-3.5 text-[15px] text-zinc-900 transition-[border-color,box-shadow] duration-300 placeholder:text-zinc-400 hover:border-zinc-300 focus:border-accent-500 focus:shadow-[0_0_0_4px_var(--color-accent-50)] focus:outline-none ${error ? "border-rose-400" : "border-zinc-200"}`}
      />
      {error ? (
        <span id={`${id}-err`} role="alert" className="text-xs text-rose-600">{error}</span>
      ) : (
        hint && <span className="text-xs text-zinc-500">{hint}</span>
      )}
    </div>
  );
}

export function FormError({ message }: { message?: string }) {
  if (!message) return null;
  return <p role="alert" className="mt-5 rounded-2xl bg-rose-50 p-3.5 text-sm text-rose-700">{message}</p>;
}
