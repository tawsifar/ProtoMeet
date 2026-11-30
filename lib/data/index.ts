// Pages import data only from here.
// Production reads come from Supabase (./db, server only). Pure browse helpers run anywhere (./browse).
// Sample AI outputs remain in ./mock until the AI features are built.
export { mockAi as ai } from "./mock/ai";
export * as app from "./mock/app";
export type * from "./types";
