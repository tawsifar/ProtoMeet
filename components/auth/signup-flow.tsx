"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Binoculars, Info, Rocket } from "@phosphor-icons/react";
import clsx from "clsx";
import { Field } from "@/components/auth/auth-shell";
import { setPersona } from "@/lib/client/preview";

type Role = "builder" | "investor";
type Errors = Partial<Record<"name" | "email" | "password", string>>;

const ROLES: { id: Role; title: string; body: string; Icon: typeof Rocket }[] = [
  { id: "builder", title: "I'm building", body: "Looking for investment, mentors or first customers.", Icon: Rocket },
  { id: "investor", title: "I'm investing", body: "Looking for early projects with evidence behind them.", Icon: Binoculars },
];

const slide = {
  initial: (d: number) => ({ opacity: 0, x: d * 40 }),
  animate: { opacity: 1, x: 0 },
  exit: (d: number) => ({ opacity: 0, x: d * -40 }),
};

function check(form: FormData): Errors {
  const e: Errors = {};
  if (!String(form.get("name") ?? "").trim()) e.name = "Enter your name.";
  if (!/^\S+@\S+\.\S+$/.test(String(form.get("email") ?? ""))) e.email = "Enter a valid email address.";
  if (String(form.get("password") ?? "").length < 8) e.password = "Use at least 8 characters.";
  return e;
}

// Two steps: choose a role, then the account details form. Front-end prototype: the form checks its
// fields in the browser, but accounts are not created until sign-in and the database are connected.
export function SignupFlow() {
  const router = useRouter();
  const initial = useSearchParams().get("role");
  const [role, setRole] = useState<Role | null>(initial === "builder" || initial === "investor" ? initial : null);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Errors>({});
  const [checked, setChecked] = useState(false);

  function preview() {
    setPersona(role);
    router.push("/dashboard");
  }

  return (
    <div>
      <p className="font-mono text-xs text-accent-600">Step {step + 1} of 2</p>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-zinc-200">
        <motion.div className="h-full rounded-full bg-accent-500" animate={{ width: step === 0 ? "50%" : "100%" }} transition={{ type: "spring", stiffness: 120, damping: 20 }} />
      </div>

      <AnimatePresence mode="wait" custom={step === 0 ? -1 : 1}>
        {step === 0 ? (
          <motion.div key="role" custom={-1} variants={slide} initial="initial" animate="animate" exit="exit" transition={{ type: "spring", stiffness: 200, damping: 26 }}>
            <h1 className="mt-8 text-3xl font-bold tracking-tighter text-zinc-950 md:text-4xl">How will you use ProtoMeet?</h1>
            <p className="mt-3 text-zinc-600">You can change this later in settings.</p>
            <div role="radiogroup" className="mt-8 grid gap-3">
              {ROLES.map(({ id, title, body, Icon }) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={role === id}
                  onClick={() => setRole(id)}
                  className={clsx(
                    "group flex items-center gap-4 rounded-3xl border bg-white p-5 text-left transition-[border-color,box-shadow,transform] duration-300 ease-out-expo active:scale-[0.98]",
                    role === id ? "border-accent-500 shadow-[0_0_0_4px_var(--color-accent-50)]" : "border-zinc-200 hover:border-zinc-300",
                  )}
                >
                  <span className={clsx("grid size-12 shrink-0 place-items-center rounded-2xl transition-colors duration-300", role === id ? "bg-accent-600 text-white" : "bg-zinc-100 text-zinc-700")}>
                    <Icon size={22} />
                  </span>
                  <span className="flex-1">
                    <span className="block font-semibold tracking-tight">{title}</span>
                    <span className="block text-sm text-zinc-500">{body}</span>
                  </span>
                  <span className={clsx("grid size-5 place-items-center rounded-full border-2 transition-colors", role === id ? "border-accent-600" : "border-zinc-300")}>
                    {role === id && <motion.span layoutId="role-dot" className="size-2.5 rounded-full bg-accent-600" />}
                  </span>
                </button>
              ))}
            </div>
            <PrimaryButton disabled={!role} onClick={() => setStep(1)}>Continue</PrimaryButton>
          </motion.div>
        ) : (
          <motion.div key="details" custom={1} variants={slide} initial="initial" animate="animate" exit="exit" transition={{ type: "spring", stiffness: 200, damping: 26 }}>
            {checked ? (
              <div className="mt-8 rounded-3xl border border-amber-200 bg-amber-50 p-6">
                <span className="grid size-12 place-items-center rounded-2xl bg-white text-amber-700 ring-1 ring-amber-200"><Info size={22} /></span>
                <h1 className="mt-5 text-2xl font-semibold tracking-tight">Your details look good</h1>
                <p className="mt-2 text-sm leading-relaxed text-amber-900">
                  This is a front-end prototype: sign-in and the database are not connected yet, so no account was created and nothing was saved.
                  You can still look around the {role} workspace with sample data.
                </p>
                <PrimaryButton onClick={preview}>Preview the {role} workspace</PrimaryButton>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  const found = check(new FormData(e.currentTarget));
                  setErrors(found);
                  if (!Object.keys(found).length) setChecked(true);
                }}
              >
                <button type="button" onClick={() => setStep(0)} className="mt-8 inline-flex items-center gap-1.5 text-sm text-zinc-500 transition-colors hover:text-zinc-900">
                  <ArrowLeft size={14} /> Back
                </button>
                <h1 className="mt-4 text-3xl font-bold tracking-tighter text-zinc-950 md:text-4xl">
                  {role === "builder" ? "Create your builder account" : "Create your investor account"}
                </h1>
                <GoogleButton />
                <OrDivider />
                <div className="grid gap-5">
                  <Field label="Full name" name="name" autoComplete="name" placeholder="Tahsin Ahmed" error={errors.name} />
                  <Field label="Email" name="email" type="email" autoComplete="email" placeholder="you@example.com" error={errors.email} />
                  <Field label="Password" name="password" type="password" autoComplete="new-password" placeholder="At least 8 characters" error={errors.password} />
                  {role === "builder" ? (
                    <Field label="GitHub username" name="github" optional placeholder="tahsin-dev" hint="Used to show repo activity on your projects." />
                  ) : (
                    <Field label="Organisation" name="org" optional placeholder="Angel network, fund or company" />
                  )}
                </div>
                <PrimaryButton type="submit">Create account</PrimaryButton>
                <p className="mt-4 text-xs text-zinc-500">By creating an account you agree to the <Link href="/terms" className="underline underline-offset-2">Terms</Link> and <Link href="/privacy" className="underline underline-offset-2">Privacy</Link> policy.</p>
              </form>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <p className="mt-8 text-sm text-zinc-500">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-zinc-900 underline-offset-4 hover:underline">Log in</Link>
      </p>
    </div>
  );
}

export function PrimaryButton({ children, disabled, onClick, type = "button", demo }: { children: React.ReactNode; disabled?: boolean; onClick?: () => void; type?: "button" | "submit"; demo?: string }) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      data-demo={demo}
      className="group mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-accent-700 text-[15px] font-medium text-zinc-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_10px_24px_-12px_rgba(24,24,27,0.55)] transition-[background-color,transform,opacity] duration-300 ease-out-expo hover:bg-accent-800 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40"
    >
      {children}
      <ArrowRight size={16} weight="bold" className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1" />
    </button>
  );
}

// Follows Google's sign-in button branding: white button, standard four-colour G, "Continue with Google".
export function GoogleButton() {
  return (
    <button
      type="button"
      data-demo="Google sign-in is not connected yet in this front-end prototype."
      className="mt-8 inline-flex h-12 w-full items-center justify-center gap-3 rounded-full border border-zinc-300 bg-white text-[15px] font-medium text-zinc-800 transition-[background-color,box-shadow,transform] duration-300 ease-out-expo hover:bg-zinc-50 hover:shadow-[0_8px_20px_-14px_rgba(24,24,27,0.35)] active:scale-[0.98]"
    >
      <svg viewBox="0 0 48 48" className="size-5" aria-hidden>
        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
      </svg>
      Continue with Google
    </button>
  );
}

export function OrDivider() {
  return (
    <div className="my-6 flex items-center gap-4 text-xs text-zinc-400">
      <span className="h-px flex-1 bg-zinc-200" /> or with email <span className="h-px flex-1 bg-zinc-200" />
    </div>
  );
}
