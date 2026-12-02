# 04. User Workflows

Every workflow below is fully clickable in the front-end mock-up with sample data. The 🔴 "Planned" notes show what the back-end will add.

---

## 1. Builder: from hackathon to first investor call

```
Sign up (Builder) → Onboarding → List a project (8 steps) → Project page goes live
   → Dashboard: Readiness Gap + Investors who may fit
   → Connection request arrives → Accept → Chat → Call
```

1. **Sign up.** Choose "Builder", enter name, email and password, or use Google.
2. **Onboarding.** Pick a district, add a university and skills.
3. **List a project** in eight steps:
   1. Basics: name, one-line pitch, description, problem, sectors, stage, district
   2. Links: live site, GitHub, demo video, pitch deck (at least one)
   3. Features: what is built, in progress or planned
   4. Hackathon history: event, year, placement, certificate link
   5. Traction: monthly users, active users, revenue, costs, proof links
   6. Team: members, roles needed, co-representatives to invite
   7. Contact: email, phone, WhatsApp, LinkedIn, Facebook, and what to show
   8. Review: one last look, accept the terms, publish
4. **Add images.** Up to five, set a cover.
5. **Improve.** The Readiness Gap lists what to add next, ordered by points.
6. **Get found.** Investors who may fit are listed on the dashboard.
7. **Connect and talk.** Accept requests, chat in the inbox, follow the unread badge.
8. **Optional:** promote the project for a week, or upgrade to Builder Pro to message investors directly.

🔴 **Planned:** saving, image storage and live AI scores (Phases 2 and 3).

---

## 2. Investor: from search to shortlist to conversation

```
Sign up (Investor) → Onboarding (sectors, stages, ticket)
   → Browse + filters → Project page → AI Insights
   → Compare two projects → Save → Connect or Message → Chat
```

1. **Sign up** as an investor and set sectors, stages and ticket size.
2. **Browse** with filters for sector, stage, division, district and traction, or type a plain sentence.
3. **Open a project.** Read the summary, Readiness Index, traction and hackathon results.
4. **Run AI checks.** Deep Check and Similarity Check (5 free, unlimited on Investor Premium).
5. **Compare** two projects side by side.
6. **Save** projects to a shortlist and export it as CSV.
7. **Contact** the team: see representatives with photos and their chosen channels.
8. **Connect or message.** After acceptance, both sides see contact details and can chat.

🔴 **Planned:** natural language search and real AI results (Phase 3).

---

## 3. Organizer: verify results (Future Plan)
Initially, we will handle project onboarding and verification ourselves through collaboration with hackathon organizers. Once ProtoMeet grows and manual verification becomes difficult to manage, we plan to introduce a dedicated organizer verification system. This is not part of our current development scope.
1. Open the organizer dashboard.
2. See every project that lists the organizer's event.
3. Verify or unverify each placement.
4. Verified wins show a badge on the project page.

---

## 4. Admin: keep the marketplace safe and measure impact

1. **Moderation:** review reports, hide or restore projects, approve or reject investor posters.
2. **Users:** see accounts by role and district.
3. **AI health:** calls, failures, fallback rate and latency per provider, with a provider test.
4. **SDG 8.3:** connections per month, projects outside Dhaka, projects per district.

---

## 5. Payment (demo flow)

```
Pricing → Choose plan or ad → Checkout → Pick method → Confirm → Processing → Success
```

The mock-up shows the full flow with Pubali Bank PLC pinned first, other banks, cards and mobile banking (bKash, Nagad, Rocket, Upay). Every screen says it is a demo and no money moves. 🔴 **Planned:** a licensed payment gateway in Phase 4.

---

## 6. Messaging and alerts

1. A message arrives. The chat icon in the navbar shows a badge with the number of unread conversations.
2. Opening one conversation marks it read and lowers the badge by one.
3. The badge stays until every conversation is read.
4. A stranger can send one message request. More messages unlock after the other person replies or accepts.

🔴 **Planned:** real-time delivery and browser notifications from the server (Phase 2).
