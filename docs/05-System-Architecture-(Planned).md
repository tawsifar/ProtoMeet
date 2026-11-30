# 05. System Architecture (Planned)

> [!CAUTION]
> **🔴 PLANNED. NOT BUILT YET.** We built only the front-end mock-up (Phase 1 below). The back-end, database, AI and payments described here are our plan for the next phases.

ProtoMeet is built in phases. **Phase 1, the front-end mock-up, is complete.** This page describes what we built and the architecture we plan for the back-end, AI and payments.

---

## Overview

```
                ┌─────────────────────────────────────────────┐
                │        Front-end (BUILT, Phase 1)           │
                │  Next.js 16 · React 19 · Tailwind CSS v4    │
                │  All screens, forms, flows · sample data    │
                └───────────────┬─────────────────────────────┘
                                │  server actions (planned)
                ┌───────────────▼─────────────────────────────┐
                │        Back-end (PLANNED, Phase 2)          │
                │  Supabase: Postgres · Auth · Storage · RLS  │
                └───────┬───────────────────────┬─────────────┘
                        │                       │
        ┌───────────────▼──────────┐   ┌────────▼─────────────────┐
        │  AI router (PLANNED, P3) │   │  Payments (PLANNED, P4)   │
        │  Gemini → Groq → Nemotron│   │  Licensed local gateway   │
        │  → offline engine        │   │  banks, cards, bKash ...  │
        └──────────────────────────┘   └───────────────────────────┘
```

---

## Phase 1: the front-end we built

| Part | Technology | Why |
|---|---|---|
| Framework | Next.js 16 App Router | Server components, streaming, file-based routes, easy deploys |
| UI | React 19 | Modern forms (`useActionState`), transitions |
| Styling | Tailwind CSS v4 with custom theme tokens | Fast, consistent design system |
| Motion | Motion (Framer Motion) | Smooth, accessible animations that respect reduced motion |
| Icons | Phosphor Icons, Icons8 Fluency | Clear, friendly icon set |
| Charts | Recharts | Traction and admin charts |
| Fonts | Geist, served locally | Renders without internet |
| Validation | Zod | Same rules on every form step |
| Sample data | TypeScript modules in `lib/data/mock` | 48 projects, teams, traction, hackathons, investors |

### Folder structure

```
app/                 Routes (one folder per page)
  page.tsx           Home
  browse/            Browse and search
  projects/[slug]/   Project page, edit, images, representatives
  projects/new/      List a project (8 steps)
  compare/           Compare two projects
  dashboard/         Role-based dashboard
  messages/          Inbox and chat
  network/, saved/   Connections and shortlist
  pricing/, checkout/  Plans and demo checkout
  admin/             Moderation, users, AI health, SDG 8.3
  login/, signup/, onboarding/, forgot-password/, reset-password/
components/          UI components grouped by feature
lib/data/mock/       Sample projects, details, investors, AI samples
lib/reference/       Districts, sectors, stages, plans, photo credits
public/images/       Project covers, illustrations, people photos
```

### Screens built (34 routes)

Home, Browse, Project page, Edit project, Project images, Representatives, List a project, Compare, Investor profile, Dashboard (builder, investor, organizer views), Messages, Conversation, Network, Saved, Create an ad, Pricing, Checkout, Processing, Success, Sign up, Log in, Onboarding, Forgot password, Reset password, Admin home, Moderation, Users, AI health, SDG 8.3, Provider test, Demo controls, Image credits, Terms, Privacy, and a custom 404.

### Front-end performance work (done)

- Charts load only on screens that show them (about 45% less JavaScript on project pages).
- Images served as AVIF or WebP at the exact size shown.
- Icons and animation code imported piece by piece.
- Fonts and images stored locally.

---

## Phase 2: planned back-end

| Part | Plan |
|---|---|
| Database | Supabase Postgres. See [06-Database-Design-(Planned).md](06-Database-Design-(Planned).md) |
| Security | Row-level security on every table, so each person reads only what they should |
| Accounts | Supabase Auth with email and Google sign-in, secure cookie sessions |
| Files | Supabase Storage with signed one-time upload links, 2 MB limit, JPEG, PNG, WebP only |
| Writes | Next.js server actions, each validated again with Zod on the server. See [07-API-Specification-(Planned).md](07-API-Specification-(Planned).md) |
| Rules in the database | Triggers for chat limits, at least one representative per project, role changes by admins only |
| Caching | Cached public pages refreshed every few minutes, tagged so updates show quickly |
| Hosting | Vercel, deployed from GitHub on every push to main |

## Phase 3: planned AI layer

One AI router with a provider chain and an offline fallback. See [08-AI-Integration-(Planned).md](08-AI-Integration-(Planned).md).

## Phase 4: planned payments

A licensed payment gateway for local banks, cards and mobile banking. ProtoMeet will only take payment for its own plans and ads. It will never handle investment money.

---

## Security principles for the next phases

1. **Never trust the browser.** Every write is validated on the server.
2. **Least privilege.** Row-level security on every table. The service key is used only on the server, after checks.
3. **Private by default.** Contact details unlock only after a connection. Every reveal is logged and limited.
4. **No secrets in the client.** Keys live in server environment variables.
5. **Safe uploads.** Images are already re-encoded in the browser to strip location data before any upload.
