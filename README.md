# ProtoMeet

**Where prototypes meet potential backers.**

ProtoMeet is a marketplace that gives hackathon projects a second life. Builders list what they made at a hackathon, with numbers that can be checked. Investors, mentors and incubators find those projects, compare them and connect with the teams, across Bangladesh and not only in Dhaka.

## Status

This repository holds the **interactive front-end mock-up**. There is no back-end yet: no database, no API, no sign-in and no AI. Every screen runs in the browser on synthetic demo data, and nothing you do is saved.

What you can try:

- Home, Browse projects with search, filters and sorting, project pages, investor profiles and Compare
- Get started: choose a role, then the account details form with field checks
- List a project: the 8-step form with checks on every step
- A workspace preview, visited as a builder or as an investor: dashboard, saved projects, network and messages
- Pricing, Terms, Privacy and Image credits

Anything that needs the back-end, such as signing in, publishing, sending messages or connection requests, uploads, real AI and payments, shows a "not connected yet" notice instead. A banner on every page marks the site as a prototype. The planned back-end, database, API and AI features are described in [`docs/`](docs/), in the files marked **(Planned)**.

## Built with

The front-end mock-up was created with **Claude Code**.

| Area | Tools |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Motion, Lenis (smooth scroll) |
| Icons and fonts | Phosphor Icons, Icons8 Fluency icons, Geist |
| Charts | Recharts |
| Utilities | clsx |

## Run locally

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000. No environment variables are needed.

## Documentation

| | |
|---|---|
| [01 Project Overview](docs/01-Project-Overview.md) | [07 API Specification (Planned)](docs/07-API-Specification-(Planned).md) |
| [02 Problem and Solution](docs/02-Problem-and-Solution.md) | [08 AI Integration (Planned)](docs/08-AI-Integration-(Planned).md) |
| [03 Features and Requirements](docs/03-Features-and-Requirements.md) | [09 Market Research](docs/09-Market-Research.md) |
| [04 User Workflows](docs/04-User-Workflows.md) | [10 Business Model](docs/10-Business-Model.md) |
| [05 System Architecture (Planned)](docs/05-System-Architecture-(Planned).md) | [11 SDG Impact](docs/11-SDG-Impact.md) |
| [06 Database Design (Planned)](docs/06-Database-Design-(Planned).md) | |

## License

[MIT](LICENSE). Photo credits are listed on the Image credits page of the site.
