# 06. Database Design (Planned)

> [!CAUTION]
> **🔴 PLANNED. NOT BUILT YET.** No database exists yet. The front-end mock-up runs on sample data. This is the design we will build in Phase 2.

The front-end mock-up runs on sample data in TypeScript modules. This page is the **planned database design** for Phase 2, on Supabase Postgres. The sample data was shaped to match it, so moving from mock data to the database is a direct swap.

---

## Entity overview

```
profiles ─┬─< project_members >─ projects ─┬─< project_features
          │        └─ project_contacts      ├─< hackathon_entries
          │                                 ├─< monthly_metrics
          ├─ investor_profiles              ├─< project_financials
          ├─ organizer_profiles             ├── funding
          ├─ entitlements                   ├─< team_members
          ├─< saved_projects >──────────────┤─< roles_needed
          ├─< connections (from, to)        ├─< project_images
          ├─< conversations (a, b) ─< messages
          ├─< payments                      └─< reports
          └─< ad_campaigns
```

`─<` means one-to-many.

---

## Core tables

### profiles
One row per account.

| Column | Type | Notes |
|---|---|---|
| id | uuid, PK | Same as the auth user id |
| name | text | |
| role | enum `user_role` | builder, investor, organizer, admin |
| district | text | One of the 64 districts |
| outside_dhaka | boolean | Generated from district |
| university, skills, github_username | text | Builder details |
| avatar_url | text | Profile photo |

### projects

| Column | Type | Notes |
|---|---|---|
| id | uuid, PK | |
| slug | text, unique | Used in URLs |
| name, pitch, description, problem, target_users | text | |
| sectors, tags | text[] | Up to 5 sectors |
| stage | enum `project_stage` | Idea, Prototype, Demo only, Live, Earning revenue, Paused, Archived |
| district | text | |
| outside_dhaka | boolean | Generated |
| live_url, repo_url, video_url, deck_url, cover_url | text | |
| readiness | int | 0 to 100, from the AI layer |
| revenue_visibility | enum `visibility` | public, investors, hidden |
| status | enum `project_status` | draft, published, archived, hidden |
| created_by | uuid, FK profiles | |

### project_members and project_contacts
Who represents a project, and how to reach them.

| Table | Key columns |
|---|---|
| project_members | project_id, user_id or invited_email, member_role (owner, representative), status (invited, active) |
| project_contacts | member_id, email, phone, whatsapp, linkedin, facebook, show_phone, show_whatsapp |

### Project details
| Table | Purpose |
|---|---|
| project_features | Title, description, status (built, in progress, planned), position |
| hackathon_entries | Event, organizer, year, location, placement, certificate, verified_by, verified_at |
| monthly_metrics | Month, total users, monthly active users, proof link |
| project_financials | Month, revenue, costs, proof link |
| funding | Raised so far, sources, seeking, visibility |
| team_members | Name, role, position |
| roles_needed | Open roles and skills |
| project_images | Storage path, public URL, caption, position (max 5) |

### People and roles
| Table | Purpose |
|---|---|
| investor_profiles | Organisation, sectors, stages, ticket size, location preference, keywords, discoverable |
| organizer_profiles | Organisation and events they run |
| entitlements | Plan (free, builder_pro, investor_premium) and AI credits remaining |

### Network and messages
| Table | Purpose |
|---|---|
| connections | from_user, to_user, note (max 300 chars), status (pending, accepted, declined). Unique per pair |
| conversations | user_a < user_b, requester, status (request, active, declined), last message preview, read times for both sides |
| messages | conversation, sender, body (1 to 2,000 chars), created_at |
| saved_projects | user, project |
| contact_reveals | viewer, project, channel. Used for the 30 per day limit |

### Money and promotion
| Table | Purpose |
|---|---|
| payments | User, item, amount, method, reference, status, is_demo |
| ad_campaigns | Type (promoted_project, investor_poster), project, headline, status (pending, active, rejected, ended), start, end, impressions, clicks |

### Trust and operations
| Table | Purpose |
|---|---|
| reports | Reporter, project, reason, status (open, resolved), resolved_by |
| ai_results, ai_calls, ai_usage | AI cache, call log for health and cost, credits used |
| audit_log | Admin actions |
| rate_limits | Per-user limits |
| events | Product analytics for SDG metrics |

---

## Planned rules in the database

| Rule | How |
|---|---|
| Each person reads only what they should | Row-level security policies on every table |
| A project always keeps at least one active representative | Trigger on project_members |
| Only owners change representatives | Trigger on project_members |
| Only admins change admin or organizer roles | Trigger on profiles |
| A message request allows one message until accepted | Trigger on messages |
| At most 20 messages per minute per person | Trigger on messages |
| Unread counts per person | A database function returning the number of unread conversations |
| outside_dhaka is always correct | Generated column from district |

---

## Indexes (planned)

- `projects (status, published_at)` for Browse
- `projects (slug)` unique
- `project_members (user_id, status)` for dashboards
- `connections (to_user, status)` and `(from_user, status)` for the network
- `conversations (user_a)`, `(user_b)`, `(last_message_at)` for the inbox
- `messages (conversation_id, created_at)` for chat history
- `contact_reveals (viewer_id, created_at)` for the daily limit
