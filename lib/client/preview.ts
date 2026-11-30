"use client";

import { useSyncExternalStore } from "react";

// Which side of the workspace the visitor is previewing. Front-end only; clears on reload.
export type Persona = "builder" | "investor" | null;

let persona: Persona = null;
const listeners = new Set<() => void>();

export function setPersona(next: Persona) {
  persona = next;
  listeners.forEach((l) => l());
}

export function usePersona() {
  return useSyncExternalStore(
    (l) => (listeners.add(l), () => listeners.delete(l)),
    () => persona,
    () => null,
  );
}
