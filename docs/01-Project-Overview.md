# 01. Project Overview

> **ProtoMeet: where prototypes meet potential backers.**

> [!IMPORTANT]
> **We built only the front-end mock-up.** Every file with **(Planned)** in its name describes work we have not built yet: the back-end, database, API and AI.

ProtoMeet is a marketplace that gives hackathon projects a second life. Builders list what they made at a hackathon, with numbers that can be checked. Investors, mentors and incubators find those projects through search, filters and AI checks, then connect and talk directly.

**Submitted to:** Aethermind 2026 National Innovation Challenge
**Category:** 2.4 Financial Inclusion
**SDG target:** 8.3 (access to finance for small and growing enterprises)

---

## What we built for this submission

We built the **complete front-end mock-up** of ProtoMeet. Every screen, form and user journey is designed, coded and clickable, running on realistic sample data.

| Area | Status |
|---|---|
| All screens for builders, investors, organizers and admins | 🟢 **Built** (front-end) |
| Realistic sample data: 48 projects, 16 sectors, all 64 districts in filters | 🟢 **Built** (front-end) |
| Responsive design, from phone to desktop | 🟢 **Built** (front-end) |
| Image credits for every photo | 🟢 **Built** (front-end) |
| Database, accounts, file storage | 🔴 **Planned** (Phase 2) |
| AI checks and smart search | 🔴 **Planned** (Phase 3) |
| Real payments | 🔴 **Planned** (Phase 4) |

The prototype shows exactly how ProtoMeet will look and feel. The next phases connect it to a real back-end, AI and payments. See [05-System-Architecture-(Planned).md](05-System-Architecture-(Planned).md) for the plan.

---

## The idea in one minute

Every year, thousands of young teams across Bangladesh build something real in 36 hours. Then the event ends, and most projects die. Not because the ideas are bad, but because:

1. The people who could fund them never see them.
2. Teams outside Dhaka rarely meet investors.
3. Investors cannot tell which early project is real, because there is no evidence to read.

ProtoMeet fixes all three. One public page per project. Search that reaches every district. AI that reads every project the way an investor would and flags what does not add up.

---

## Who it is for

| Role | What they will do on ProtoMeet |
|---|---|
| **Builders** | List a project in about ten minutes, see what to improve, find investors who may fit, chat with them |
| **Investors** | Search for free, run AI checks, compare two projects, save a shortlist, connect with teams |
| **Organizers** | Verify hackathon results so winning teams get a trusted badge |
| **Admins** | Moderate, review sponsored content, watch AI health, measure SDG impact |

---

## Our promise

- **Search is free for everyone.** Teams never pay to be found.
- **No money, no advice.** ProtoMeet will never hold or move investment money and never tell anyone whether to invest.
- **Evidence over claims.** Numbers without proof are labelled self-reported. AI never invents facts.

---

## How to run the prototype

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000. Fonts and images are stored with the project, so it works even without internet.

---

## Documentation map

| File | What it covers |
|---|---|
| [01-Project-Overview.md](01-Project-Overview.md) | This page |
| [02-Problem-and-Solution.md](02-Problem-and-Solution.md) | The problem in depth and how ProtoMeet solves it |
| [03-Features-and-Requirements.md](03-Features-and-Requirements.md) | Every feature, with front-end status and requirements |
| [04-User-Workflows.md](04-User-Workflows.md) | Step-by-step journeys for each role |
| [05-System-Architecture-(Planned).md](05-System-Architecture-(Planned).md) | Built front-end and planned back-end architecture |
| [06-Database-Design-(Planned).md](06-Database-Design-(Planned).md) | Planned data model |
| [07-API-Specification-(Planned).md](07-API-Specification-(Planned).md) | Planned API the front-end will call |
| [08-AI-Integration-(Planned).md](08-AI-Integration-(Planned).md) | Planned AI features and provider strategy |
| [09-Market-Research.md](09-Market-Research.md) | Market size, competitors and positioning |
| [10-Business-Model.md](10-Business-Model.md) | How ProtoMeet will earn |
| [11-SDG-Impact.md](11-SDG-Impact.md) | How we will measure progress on SDG 8.3 |
