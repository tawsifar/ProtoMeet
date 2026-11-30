"use client";

import { useSyncExternalStore } from "react";
import { PROJECTS } from "@/lib/data/mock/projects";

// Front-end prototype: the shortlist lives in browser memory and resets on reload (no database yet).
// Starts with a few sample projects so the workspace preview has something to show.
const EMPTY: string[] = [];
let ids = PROJECTS.filter((p) => ["dokankhata", "porashona-pod", "krishiradar", "karkhanasafe"].includes(p.slug)).map((p) => p.id);
const listeners = new Set<() => void>();

export function useSaved() {
  return useSyncExternalStore(
    (l) => (listeners.add(l), () => listeners.delete(l)),
    () => ids,
    () => EMPTY,
  );
}

export async function toggleSave(projectId: string) {
  ids = ids.includes(projectId) ? ids.filter((x) => x !== projectId) : [...ids, projectId];
  listeners.forEach((l) => l());
}
