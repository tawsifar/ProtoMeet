# 08. AI Integration (Planned)

> [!CAUTION]
> **🔴 PLANNED. NOT BUILT YET.** No AI is connected yet. The front-end mock-up shows sample AI results. This is how we will add real AI in Phase 3.

We designed the full AI experience first, so every AI result already has a place on screen in the front-end mock-up, shown with sample results. This page is the plan to power those screens with real AI in Phase 3.

---

## Principles

1. **Never invent facts.** The AI only works from data the team entered. If something is missing, it says "Not provided".
2. **Show the evidence.** Every flag shows the field or number behind it.
3. **Private messages never go to AI.** Only public project data is sent.
4. **Never break the page.** If every AI provider fails, a local engine still answers.
5. **Fair access.** Search and the AI summary are free for everyone. Deeper checks use credits.

---

## The six AI features

| Feature | Where it appears (built) | What the AI will do |
|---|---|---|
| **Smart search** | Browse search box | Turn "bKash projects outside Dhaka" into filters: sector, district, stage, keywords |
| **AI summary** | Project page Overview | Write a short neutral brief from the project's own fields |
| **Readiness Index and Gap** | Project page, builder dashboard | Score six parts (Traction 25, Team and execution 20, Business model 20, Market clarity 15, Evidence quality 10, Momentum 10) and list what to add next, ordered by points |
| **Deep Check** | Project page, AI Insights tab | Flag what is missing, what needs verifying, and what looks overclaimed, with evidence |
| **Similarity Check** | AI Insights tab, Compare | Find the three closest projects and explain what is the same and what is different |
| **Investor fit** | Builder dashboard | Rank investors who may fit, with a one-line reason each |

---

## How it will work

```
Front-end screen
   → server action (checks login and credits)
   → AI router
        1. Gemini (primary)
        2. Gemini (backup key)
        3. Groq (fast open model)
        4. NVIDIA Nemotron via OpenRouter
        5. Offline engine (rules and templates, always answers)
   → validated JSON result
   → cache + call log
   → screen
```

### Router rules
- **Timeouts:** each provider gets a short time limit, then the next one takes over.
- **Strict output:** every answer must match a Zod schema. Invalid answers count as failures and move to the next provider.
- **Caching:** results are cached by a hash of the input, so the same project is not analysed twice.
- **Call log:** every call records provider, model, time taken, status and fallback depth. The admin AI health screen (already built) reads this log.
- **Admin switches:** admins can turn providers on or off and run a live provider test (screen already built).

### Rule-based parts
Some parts will not need an LLM at all, which keeps them fast and cheap:
- **Readiness Index** is calculated from the data with clear rules. The AI only words the explanation.
- **Similarity** uses text similarity (TF-IDF and embeddings) for the ranking. The AI only explains the result.
- **The offline engine** uses templates, so every feature still works when providers are down.

---

## Credits

| Plan | AI checks |
|---|---|
| Free | 5 checks (search and summary always free) |
| Builder Pro | Unlimited |
| Investor Premium | Unlimited |

The credit meter and paywall screens are already built in the front-end.

---

## Prompt safety

- Inputs are wrapped as data, never as instructions.
- Outputs are checked against a schema before they are shown.
- Phrases like "100% accurate" or growth with no proof are flagged as overclaims, never repeated as facts.

---

## Rollout

| Step | Work |
|---|---|
| 1 | Router with one provider and the offline engine, used by the summary |
| 2 | Readiness Index and Gap with rules, AI wording |
| 3 | Deep Check and smart search |
| 4 | Similarity with embeddings, then investor fit |
| 5 | Full provider chain, admin health screen on live data |
