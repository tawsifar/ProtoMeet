# ProtoMeet

**Where prototypes meet potential backers.**

ProtoMeet is a marketplace that gives hackathon projects a second life. Builders list what they made at a hackathon, with numbers that can be checked. Investors, mentors and incubators find those projects, compare them and connect with the teams, across Bangladesh and not only in Dhaka.

## Status

This repository holds the **interactive front-end mock-up**. It shows the designed screens with synthetic sample data:

- Home page, Browse projects, Pricing, Terms, Privacy and Image credits
- Log in and Get started screens (not connected to accounts yet)
- A workspace preview, visited as a builder or as an investor

Search, filters, sign-in and the workspace actions are shown as designed but are not functional yet. The planned back-end, database, API and AI features are described in [`docs/`](docs/), in the files marked **(Planned)**.

## Built with

The front-end mock-up was created with **Claude Code**.

| Area | Tools |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Motion, Lenis (smooth scroll) |
| Icons and fonts | Phosphor Icons, Icons8 Fluency icons, Geist |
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
