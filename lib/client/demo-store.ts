"use client";

import { useSyncExternalStore } from "react";

// Phase A client-memory state (PRD §19): AI credits, plan, unlocked results, saved projects.
// Resets on page reload; Phase B moves this server-side.
type Role = "builder" | "investor" | "organizer";
export type Provider = "gemini" | "gemini_fallback" | "openrouter" | "groq";
type State = { credits: number; premium: boolean; role: Role; unlocked: string[]; saved: string[]; offline: boolean; providers: Record<Provider, boolean> };

export const FREE_AI_CREDITS = 5;
let state: State = { credits: FREE_AI_CREDITS, premium: false, role: "builder", unlocked: [], saved: [], offline: false, providers: { gemini: true, gemini_fallback: true, openrouter: true, groq: true } };
const INITIAL = state;
const listeners = new Set<() => void>();

function set(next: State) {
  state = next;
  listeners.forEach((l) => l());
}

export const demoStore = {
  subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
  // Re-opening an unlocked result is free; Premium is unlimited. Returns false when the paywall should open.
  spend(key: string) {
    if (state.unlocked.includes(key)) return true;
    if (!state.premium && state.credits <= 0) return false;
    set({ ...state, credits: state.premium ? state.credits : state.credits - 1, unlocked: [...state.unlocked, key] });
    return true;
  },
  setRole(role: Role) {
    set({ ...state, role });
  },
  // Admin demo controls (PRD §12).
  reset() {
    set(INITIAL);
  },
  setOffline(offline: boolean) {
    set({ ...state, offline });
  },
  toggleProvider(p: Provider) {
    set({ ...state, providers: { ...state.providers, [p]: !state.providers[p] } });
  },
  activatePremium() {
    set({ ...state, premium: true });
  },
  toggleSave(slug: string) {
    set({ ...state, saved: state.saved.includes(slug) ? state.saved.filter((s) => s !== slug) : [...state.saved, slug] });
  },
};

export function useDemo() {
  return useSyncExternalStore(demoStore.subscribe, () => state, () => INITIAL);
}
