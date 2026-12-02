# ProtoMeet

**Where prototypes meet potential backers.**

Most hackathon projects never become real products. Builders look for investors but can't find them, while investors look for promising projects but can't find the right ones.

ProtoMeet brings both sides together. Builders list their hackathon projects with traction that can be checked, and investors, mentors and incubators from all around Bangladesh find, compare and connect with them directly. When a prototype meets the right backer, it can grow into a real business, creating more entrepreneurs, more jobs and a stronger economy.

ProtoMeet primarily supports **UN SDG target 8.3** (entrepreneurship, job creation and the growth of small businesses) and also **target 9.3**, helping early-stage ventures across Bangladesh reach the investors and markets they need to grow nationally and worldwide.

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

## Assistive AI Tools & External Resources Used

- **Claude:** Assisted in generating visual assets of the video demo.
- **Claude Code:** Assisted throughout the overall development process.
- **GPT Image 2.5:** Assisted in generating the project logo.
- **CapCut & Claude:** Assisted with video editing.
- **Claude with the Obscura Search Skill:** Assisted in researching and generating the demo data currently used in the project.
- **Wikimedia Commons:** Source of images used in the demo project listings. Image attributions are provided in the website footer.

## License

[MIT](LICENSE). Photo credits are listed on the Image credits page of the site.
