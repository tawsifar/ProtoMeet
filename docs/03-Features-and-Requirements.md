# 03. Features and Requirements

This page lists every feature in ProtoMeet, what we built in the front-end mock-up, and what each feature will need from the back-end.

**Legend:** 🟢 **Built** means the screen and interaction exist in the front-end mock-up with sample data. 🔴 **Planned** means the back-end or AI work that will make it live.

---

## 1. Public pages

| Feature | 🟢 Front-end (Built) | 🔴 Planned |
|---|---|---|
| Home page | Hero, headline counters, hackathon row, district strip, animated demos of Readiness Gap, Deep Check and chat, featured projects | Counters and featured projects from live data |
| Browse | Search box, filters (sector, stage, division, district, traction), five sort orders, save and compare toggles, Sponsored slots (top, then every fifth card) | Smart search powered by AI, results from the database |
| Project page | Header with stage, district, readiness, users and hackathon result; five tabs (Overview, Traction, Hackathons, AI Insights, Team); Readiness Index breakdown; traction charts; actions (Contact, Connect, Message, Save, Compare, Report) | Scores, summaries and charts from real team data |
| Investor profile | Organisation, sectors, stages and ticket size | Live investor data |
| Compare | Two projects side by side with a similarity result | AI similarity calculation |
| Pricing | Free, Builder Pro and Investor Premium plans, promoted projects and investor posters | Real billing |
| Image credits, Terms, Privacy | Full credits for every photo, plain-language legal pages | Legal review before launch |

## 2. Accounts

| Feature | 🟢 Front-end (Built) | 🔴 Planned |
|---|---|---|
| Sign up | Choose role (builder or investor), details form, Google button | Email and Google sign-in, email confirmation |
| Log in, forgot and reset password | All three screens with validation | Secure sessions |
| Onboarding | Role-specific questions (district, university, skills, ticket size, sectors) | Saved to the profile |
| Profile photo | Upload control with in-browser compression to WebP | Image storage |

## 3. Builder workspace

| Feature | 🟢 Front-end (Built) | 🔴 Planned |
|---|---|---|
| List a project | Eight-step form: Basics, Links, Features, Hackathon history, Traction, Team, Contact, Review, with checks on every step | Saved to the database with server-side validation |
| Edit project | Same form, prefilled | Update with history |
| Images | Up to 5 images, set cover, remove, captions, in-browser compression and metadata removal | Image storage |
| Representatives | Invite by email, transfer ownership, remove, at least one representative rule | Enforced on the server |
| Dashboard | Project card, views and contacts, Readiness Gap, investors who may fit, connection requests | Live counts and AI results |
| Promote | Ad builder for promoted projects | Ad review and billing |

## 4. Investor workspace

| Feature | 🟢 Front-end (Built) | 🔴 Planned |
|---|---|---|
| Dashboard | Saved, contacts and searches; Recommended for you | Matching from the investor's thesis |
| Saved projects | Save and unsave, CSV export of the shortlist | Stored per account |
| "Looking for" poster | Poster ad builder | Admin approval and billing |

## 5. Connect and talk

| Feature | 🟢 Front-end (Built) | 🔴 Planned |
|---|---|---|
| Connection requests | Send with a note, accept, decline, sent and received lists | Stored, with notifications |
| Network | Connected, Requests and Sent tabs, search, one-tap Message | Contact details unlocked after acceptance |
| Contact dialog | Representatives with photo, email, phone, WhatsApp, LinkedIn, Facebook | Each reveal logged, 30 per day limit |
| Messages | Inbox, chat, message requests (one message until accepted) | Real-time delivery and history |
| Alerts | Unread badge that counts unread chats and drops by one as each chat is read; browser notification switch | Live unread counts |

## 6. AI experience (designed)

| Feature | 🟢 Front-end (Built) | 🔴 Planned |
|---|---|---|
| AI summary | Summary card on every project | Generated from team data |
| Readiness Index and Gap | Score out of 100 with six parts; ordered list of what to add next | Calculated from real data |
| Deep Check | Missing, Verify and Overclaim lists with evidence | AI analysis |
| Similarity Check | Three closest projects with what is the same and different | AI similarity |
| Investor fit | Ranked investors with reasons | AI matching |
| Credits | 5 free checks, paywall for more, unlimited on paid plans | Credit accounting |

See [08-AI-Integration-(Planned).md](08-AI-Integration-(Planned).md).

## 7. Payments (demo flow)

| Feature | 🟢 Front-end (Built) | 🔴 Planned |
|---|---|---|
| Checkout | Method picker (Pubali Bank pinned first, banks, cards, bKash, Nagad, Rocket, Upay), confirmation sheet, processing and success screens, clear demo labels | Licensed payment gateway |

## 8. Organizer and admin

| Feature | 🟢 Front-end (Built) | 🔴 Planned |
|---|---|---|
| Organizer dashboard | List of entries that name the organizer's event, verify or unverify | Stored verification |
| Moderation | Reports, hide or restore projects, approve or reject posters | Audit log |
| Users | Accounts by role and district | Role management |
| AI health | Calls, failures, fallback rate, latency per provider, provider test | Live AI metrics |
| SDG 8.3 dashboard | Headline indicators, connections per month, projects per district | Live impact data |

---

## Non-functional requirements

| Requirement | Target | Front-end status |
|---|---|---|
| Speed on mid-range phones | Light pages, lazy loading | **Done:** charts load on demand, AVIF and WebP images, icons imported piece by piece. JavaScript cut by 45% on project pages |
| Accessibility | Keyboard use, labels, contrast, reduced motion | **Done** in the front-end |
| Responsive | Phone, tablet, desktop | **Done** |
| Works offline for demos | Local fonts and images | **Done** |
| Security | Row-level security, validation, rate limits | **Planned** with the back-end |
| Privacy | Contact details only after connection, no messages to AI | **Designed** into the screens, enforced in Phase 2 |
