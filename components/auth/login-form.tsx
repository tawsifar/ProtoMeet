"use client";

import Link from "next/link";
import { Field } from "@/components/auth/auth-shell";
import { GoogleButton, OrDivider, PrimaryButton } from "@/components/auth/signup-flow";

// Front-end prototype: the login screen is shown as designed; accounts are not connected yet.
export function LoginForm() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tighter text-zinc-950 md:text-4xl">Welcome back</h1>
      <p className="mt-3 text-zinc-600">Log in to contact teams, save projects and run AI checks.</p>
      <GoogleButton />
      <OrDivider />
      <div className="grid gap-5">
        <Field label="Email" name="email" type="email" autoComplete="email" placeholder="you@example.com" />
        <Field label="Password" name="password" type="password" autoComplete="current-password" placeholder="Your password" />
      </div>
      <div className="mt-3 text-right">
        <button type="button" data-demo="Password reset needs sign-in, which is not connected yet in this front-end prototype." className="text-sm text-zinc-500 underline-offset-4 hover:text-zinc-900 hover:underline">Forgot password?</button>
      </div>
      <PrimaryButton demo="Sign-in is not connected yet in this front-end prototype. Use Preview workspace to look around with sample data.">Log in</PrimaryButton>
      <p className="mt-8 text-sm text-zinc-500">
        New to ProtoMeet?{" "}
        <Link href="/signup" className="font-medium text-zinc-900 underline-offset-4 hover:underline">Create an account</Link>
      </p>
      <p className="mt-3 text-sm text-zinc-500">
        Sign-in is not connected yet.{" "}
        <Link href="/dashboard" className="font-medium text-accent-700 underline-offset-4 hover:underline">Preview the workspace</Link> with sample data instead.
      </p>
    </div>
  );
}
