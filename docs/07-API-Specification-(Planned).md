# 07. API Specification (Planned)

> [!CAUTION]
> **🔴 PLANNED. NOT BUILT YET.** No API or server exists yet. The front-end mock-up uses sample data. This is the API we will build in Phase 2.

In the front-end mock-up, every button and form already calls a typed function that returns sample results. In Phase 2, these functions become **Next.js server actions** backed by the database. This page lists the planned API, grouped by feature.

## Conventions

- **Transport:** Next.js server actions (POST under the hood) called from the front-end. One route handler for the sign-in callback.
- **Validation:** every input checked with Zod on the server, even if the browser already checked it.
- **Auth:** the session cookie identifies the user. Actions that need a login return `{ ok: false, error: "login" }`.
- **Result shape:**

```ts
type Result<T = undefined> =
  | { ok: true; data?: T }
  | { ok: false; error: "login" | "limit" | "invalid" | "failed"; message?: string };
```

- **Errors are plain sentences** that can be shown to the user as they are.

---

## 1. Accounts

| Action | Input | Returns | Notes |
|---|---|---|---|
| `signUp` | name, email, password (8+), role, github?, org? | form state or redirect to onboarding | Sends a confirmation email |
| `signIn` | email, password, next? | redirect to `next` | Same error for wrong email or password |
| `signInWithGoogle` | next? | redirect to Google | |
| `signOut` | none | redirect home | |
| `requestPasswordReset` | email | always "check your inbox" | Never reveals whether an account exists |
| `updatePassword` | password, confirm | redirect to dashboard | |
| `completeOnboarding` | role, district, university?, skills?, ticket?, location?, keywords? | redirect | Builders must choose a district |
| `GET /auth/callback` | code, next | redirect | Completes email and Google sign-in |

## 2. Profile photo

| Action | Input | Returns |
|---|---|---|
| `startAvatarUpload` | none | `{ path, token }` signed upload |
| `setAvatar` | path | `{ url }` |

## 3. Projects

| Action | Input | Returns | Notes |
|---|---|---|---|
| `saveProject` | full form (8 steps), slug? | `{ ok, slug }` | Creates or updates. Re-validates every step |
| `startImageUpload` | projectId | `{ path, token }` | Max 5 images, members only |
| `addProjectImage` | projectId, path, caption | Result | Checks the file exists |
| `removeProjectImage` | projectId, imageId | Result | Clears the cover if needed |
| `setCoverImage` | projectId, imageId | Result | |
| `reportProject` | projectId, reason, details | Result | |
| `toggleSaved` | projectId | Result | Save or unsave |

## 4. Representatives

| Action | Input | Returns | Notes |
|---|---|---|---|
| `inviteRep` | projectId, email | Result | Owner only |
| `acceptInvite` | memberId | Result | Invitee only |
| `removeRep` | memberId | Result | Never removes the last representative |
| `transferOwnership` | memberId | Result | Owner only |

## 5. Contact, connections and messages

| Action | Input | Returns | Notes |
|---|---|---|---|
| `revealContacts` | projectId | `Contact[]` (name, role, photo, email, phone?, whatsapp?, linkedin?, facebook?) | Login required, 30 per day, every reveal logged |
| `logContactChannel` | projectId, channel | Result | Logs phone or WhatsApp taps |
| `requestConnection` | projectId or userId, note? | Result | Note up to 300 characters |
| `respondConnection` | connectionId, accept | Result | |
| `startChat` | otherUserId, message | `{ conversationId }` | Builders need a connection or Builder Pro to message investors |
| Send message | conversationId, body | message | 1 to 2,000 characters, request and rate limits apply |
| Unread count | none | number | Number of unread conversations, for the navbar badge |

## 6. AI

| Action | Input | Returns |
|---|---|---|
| Smart search | query text | filters |
| Summary | projectId | short text |
| Readiness and gap | projectId | score parts and ordered gap list |
| Deep Check | projectId | missing, verify and overclaim flags with evidence |
| Similarity | projectId | three similar projects |
| Compare | projectA, projectB | similarity score, same, different |
| Investor fit | projectId | ranked investors with reasons |

All AI actions use one credit each for free accounts (summary and search are free). See [08-AI-Integration-(Planned).md](08-AI-Integration-(Planned).md).

## 7. Payments

| Action | Input | Returns | Notes |
|---|---|---|---|
| `completeDemoPayment` | itemId, method, reference, projectId? or headline? | Result | In the mock-up every payment is a demo. Phase 4 replaces it with a gateway callback |

## 8. Organizer and admin

| Action | Input | Returns | Who |
|---|---|---|---|
| `setEntryVerified` | entryId, verified | Result | Organizer of that event |
| `resolveReport` | reportId | Result | Admin |
| `setProjectHidden` | projectId, hidden | Result | Admin |
| `reviewAd` | adId, approve | Result | Admin |
| `setPlan` | userId, plan | Result | Admin |
| `resetCredits` | userId | Result | Admin |
| `runProviderTest` | provider | latency and status | Admin |
