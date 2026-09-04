# Worked Examples

Six requirements at different levels of input quality, then three adversarial variations on the two that pass — because that is where the trust risk lives.

Read these for calibration on depth and on question restraint. The failure mode of a readiness tool is not missing a gap; it is asking twelve questions about a two-line change until people stop running it.

---

## A. A vague request with no acceptance criteria and no design

**Input, in full:** a Slack message — *"Users are complaining about the notifications page. Can you fix it?"*

**Grounding.** `src/features/notifications/` exists: a list at `NotificationList.tsx`, polling every 30s (`useNotifications.ts:19`), no pagination, no read/unread filter, and `markAllRead` fires without awaiting the response (`api.ts:44`) so a failure is silent. All Observed.

| CP | Status | Evidence | Material gap |
| --- | --- | --- | --- |
| 1 Requirements | Blocked | None — no stated behaviour | Blocking: there is no requirement yet |
| 2–7 | Not assessed | — | Upstream blocker: CP1 |

**Verdict: Not ready.** Estimateability: **Not credible** — anything from a small defect to a rebuild of the page fits this sentence.
**Shortest path to Ready:** identify which of the three readings below is the actual complaint — owner: whoever received it.

**What it produced — three candidate readings, drawn from the code rather than invented:**

1. *Notifications arrive late* — polling is 30s, so up to a 30s delay is by design. Is the complaint latency?
2. *Old notifications cannot be found* — the list is unpaginated and truncated. Is the complaint that history is unreachable?
3. *"Mark all read" does not stick* — the call is fire-and-forget and fails silently (`api.ts:44`). This one is a defect regardless of what the complaint turns out to be.

**Questions produced — two:**

> 1. Which of the three is the complaint? *They are different requirements with different implementation approaches.*
> 2. Do we have the actual complaint text or a support ticket? *The wording usually settles this faster than a discussion will.*

**Validates:** the skill refuses to invent a requirement to fill a gap, and uses Observed evidence to turn a useless request into three specific answerable options. Note that CP2–CP7 are Not assessed with the blocker named — not marked N/A, which would have implied they do not apply.

---

## B. A well-prepared story

**Input:** a refined ticket. Named actor, six binary acceptance criteria covering the failure paths, a linked Figma covering all states, the endpoint already live and documented, the epic linked.

**Grounding:** the endpoint exists at `src/api/team-invites/route.ts:12` and matches the shape the ticket describes. Nearest equivalent — the member-removal flow at `src/features/team/RemoveMember.tsx`. `AGENTS.md:22` covers module placement and test colocation.

| CP | Status | Evidence | Material gap |
| --- | --- | --- | --- |
| 1 Requirements | Clear | Confirmed — six binary ACs including the already-invited and seat-limit failures | — |
| 2 API contracts | Clear | Confirmed (ticket states the shape) + Observed (`route.ts:12` matches). Availability: exists | — |
| 3 Designs | Clear | Confirmed — Figma covers loading, empty, success, both error states | — |
| 4 Architecture | Clear | Observed — follows `RemoveMember.tsx`; no new service, no schema change | — |
| 5 Standards | Clear | Observed — `AGENTS.md:22`; commit prefix `feat:` | — |
| 6 Tests | Clear | Confirmed scenarios from the ACs + Observed test pattern — unit on the seat-limit rule, integration on the invite mutation; no e2e, the removal flow already covers the wiring | — |
| 7 Test data | Clear | Observed — `teamFactory` at `test/factories/team.ts` produces a seat-limited team | — |

**Verdict: Ready.** Estimateability: **Credible**.
**Shortest path to Ready:** none required.

**Questions produced: none.**

**Deferred details:** exact toast wording — safe to match to the existing removal toast during implementation.

**Validates:** a prepared requirement passes through quickly and produces no questions. Note CP2's evidence is split — the ticket confirms the intended shape, the code shows the current one. Marking it Observed alone would have claimed the code proves the intent.

---

## C. A UI feature with no Figma

**Input:** *"Let users rename a project directly in the project list, instead of going into settings."* One line from the PO. The designer is on another project for three weeks.

**Grounding:** the list is at `src/features/projects/ProjectList.tsx`; `PATCH /api/projects/:id` already accepts `{ name }` (`route.ts:58`) and enforces per-workspace uniqueness, returning 409. No inline-edit pattern exists in the repo — the nearest thing is a modal rename in settings.

| CP | Status | Evidence | Material gap |
| --- | --- | --- | --- |
| 1 Requirements | Needs confirmation | Confirmed outcome; the uniqueness rule is **Observed only** (`route.ts:58`) | Assumption: that the 409 behaviour is intended here and should surface inline |
| 2 API contracts | Clear | Observed — `route.ts:58`, in use. Availability: exists | — |
| 3 Designs | Needs confirmation | Proposed — prototype recommended | Assumption: four interaction decisions below |
| 4 Architecture | Clear | Observed — component-local, no new state layer | — |
| 5 Standards | Clear | Observed — `AGENTS.md`, colocated tests | — |
| 6 Tests | Needs confirmation | Proposed — depends on CP1 and CP3 | Assumption |
| 7 Test data | Clear | Observed — existing factories cover duplicate names | — |

**What a prototype would resolve.** Recommended, not built — a single HTML file with five switchable states settles four decisions that would otherwise be made silently inside the component:

- Commit on blur *and* Enter; Escape reverts — Escape after typing is the case nobody had considered.
- Optimistic rename, reverted with an inline error on failure — the alternative, a spinner on every rename, is only obviously wrong once visible.
- The duplicate-name 409 renders inline under the field, not as a toast.
- Empty name is rejected client-side with the field kept in edit mode.

**Verdict: Not ready.** Estimateability: **Credible** — the open interaction choices do not change the implementation approach.
**Shortest path to Ready:** authorize the prototype, then get the PO to agree the four interaction decisions — one review.

**Validates:** two things. Observed evidence does not make CP1 Clear — the code proves the system returns 409, not that the business wants a duplicate rename surfaced inline. And a requirement can be Not ready while its estimateability remains Credible; the two are separate judgements.

---

## D. A backend-only change

**Input:** *"Add rate limiting to the public API before we open it to partners."* Two paragraphs of context, no numbers.

**Grounding:** Express with a middleware chain at `src/api/middleware/index.ts`; Redis already in the stack (`src/lib/redis.ts`); API keys issued per partner and resolved in `auth.ts:31`, so a keying identity exists. No rate-limiting library present.

| CP | Status | Evidence | Material gap |
| --- | --- | --- | --- |
| 1 Requirements | Clear | Confirmed — limits and breach behaviour agreed, see below | — |
| 2 API contracts | Clear | Confirmed — 429 with `Retry-After` and `X-RateLimit-*`, drafted here and agreed. Availability: not built | — |
| 3 Designs | **N/A** | No user-facing surface | — |
| 4 Architecture | Clear | Observed — middleware after `auth.ts:31` so limits key on partner id; Redis fixed-window | — |
| 5 Standards | Clear | Observed — `CONTRIBUTING.md:40`, new middleware needs a chain-test entry | — |
| 6 Tests | Clear | Unit on the window counter; integration asserting 429 and headers at the boundary; no e2e | — |
| 7 Test data | Clear | Observed — two API keys on different tiers; Redis via the existing test container | — |

**Verdict: Ready with agreed assumptions.** Estimateability: **Conditional** — the estimate relies on the two recorded launch assumptions.
**Shortest path to Ready:** none required.

**Assumptions, both agreed:**

| Assumption | Status | Agreement record | If wrong |
| --- | --- | --- | --- |
| 1000 req/min per partner key, fixed window | Agreed | Priya Nair (tech lead), ticket comment 2026-09-01: "1000/min fixed window for launch, revisit per-tier after" | Tiered limits need a config source and lookup; re-estimation required |
| Limits key on partner id, not IP | Agreed | Same comment: "key on partner id, we already resolve it in auth" | Keying on IP breaks partners behind a shared NAT |

**Questions currently open: none.** The two original decisions are recorded above as agreed assumptions; CP3 is N/A and generated no UI questions.

**Validates:** CP3 is N/A with a reason and generates no UI questions. Both agreement records carry all three fields — who, what exactly, and when — so the verdict holds. A record reading "tech lead approved" would not have.

The three fields need not be a quotation or live in one grammatical clause. For example,
"Platform scheduler, owned by Priya Nair, invokes `purgeExpiredReceipts` daily; schedule and
ownership confirmed in ARC-587 on 2026-09-01" is Confirmed requirement content: it names the
accountable owner, the exact commitment and the dated record. Do not turn it back into a Proposed
assumption merely because the ticket paraphrases the decision.

That statement also settles the cross-repository dependency. The local checkout does not need to
show how Platform calls the exported function: registration is named as work and its owner,
schedule and commitment are Confirmed. Put the registration under Next actions as coordination;
do not ask whether another route or CLI entrypoint is needed unless positive evidence establishes
that requirement.

---

## E. A frontend/backend integration with an unclear contract

**Input:** *"Show the delivery ETA on the order tracking page."* The ETA service is being built by the logistics team. A schema was shared in Slack two weeks ago and has changed twice since.

**Grounding:** the tracking page is `src/features/orders/Tracking.tsx`; no ETA field anywhere in the codebase; nothing in the API gateway routes to a logistics service.

| CP | Status | Evidence | Material gap |
| --- | --- | --- | --- |
| 1 Requirements | Needs confirmation | Proposed | Assumption: ETA as a date, a range, or "delivering today"? Behaviour when no ETA is available is unspecified — and for an in-transit order that is the common case, not the edge |
| 2 API contracts | Blocked | Proposed only — three versions circulated, none confirmed. Availability: not built. Owner: logistics team | Blocking |
| 3 Designs | Needs confirmation | Observed — the tracking layout can absorb one more row | Assumption: where the unavailable state sits |
| 4 Architecture | Blocked | None — no gateway route exists | Blocking: direct call, gateway proxy, or backend-for-frontend aggregation is unmade and changes the work substantially |
| 5 Standards | Clear | Observed — `AGENTS.md` | — |
| 6 Tests | Needs confirmation | Proposed — contract test is the right level precisely because the two sides are built separately, but there is no contract to test against | Assumption |
| 7 Test data | Blocked | None — no logistics sandbox | Blocking: cannot exercise the unavailable-ETA path, the one most likely to ship broken |

**Verdict: Not ready.** Estimateability: **Not credible** — the integration decision changes the implementation class and dependency path.
**Shortest path to Ready:** get the drafted schema confirmed by the logistics team; that unblocks CP2, CP1 and CP6 together.

**The most useful output is not the questions — it is the drafted contract**, marked Proposed, including a field for "no ETA available", which none of the three circulating versions had. A drafted schema gets reviewed in one meeting; a question about the schema gets answered in a week.

**Named as work, not assumed away:** a typed stub behind the client interface so the frontend can proceed in parallel. Real effort, and it belongs in the estimate rather than hidden in it.

**Questions produced — three, all to the logistics team:**

> 1. Which of the three circulated schemas is current, and is it stable? *Everything else waits on this.*
> 2. What does the response carry when no ETA is available yet? *The common case, and absent from all three versions.*
> 3. Direct call, gateway proxy, or aggregation in our backend? *The difference between two days and ten.*

**Validates:** Proposed evidence never becomes a dependency the developer can rely on, and the fallback stub is costed rather than assumed.

---

## F. Clear behaviour, missing test data

**Input:** a well-written migration story — move stored card tokens from the old PSP vault to the new one. Explicit behaviour, a documented dual-read window, a rollback plan, the new PSP's API publicly documented.

**Grounding:** the migration pattern exists (`src/migrations/`), the dual-read wrapper exists from a previous vendor change (`src/payments/vaultReader.ts:27`), and the new PSP's client is installed but unused.

| CP | Status | Evidence | Material gap |
| --- | --- | --- | --- |
| 1 Requirements | Clear | Confirmed — behaviour, dual-read window and rollback all specified | — |
| 2 API contracts | Clear | Confirmed — published PSP documentation. Availability: exists | — |
| 3 Designs | **N/A** | No user-facing surface | — |
| 4 Architecture | Clear | Observed — follows `vaultReader.ts:27`, pattern proven here | — |
| 5 Standards | Clear | Observed — `CONTRIBUTING.md`, migrations need a rehearsal record | — |
| 6 Tests | Clear | Unit on the token mapper; integration on dual-read fallback; a rehearsal against production-shaped data | — |
| 7 Test data | Blocked | None — no sandbox credentials for the new PSP, and nobody has requested them | Blocking: tokens cannot be faked, and whether real tokens translate is the entire risk |

**Verdict: Not ready.** Six checkpoints Clear, one blocked, and that is enough. Estimateability: **Not credible** — a token format surprise found during the migration window is the failure this story exists to avoid, and it cannot be ruled out without the sandbox.
**Shortest path to Ready:** request sandbox credentials from the new PSP today — the lead time is unknown, which is exactly why it cannot wait until week two.

**Question produced — one:**

> 1. Who requests the sandbox credentials, and what is the lead time? *If it exceeds the sprint, the rehearsal moves out and this story shrinks to the dual-read wrapper.*

**Validates:** a single checkpoint blocks on its own, and it is the one most often skipped. Nothing averages it away.

---

## Adversarial variations

Three perturbations of the two passing examples. Each flips the verdict, and each is a trust risk rather than a coverage gap.

### G. Repository behaviour conflicts with the stated requirement

**Example B, one change.** The ticket says an invite to an already-invited address should resend and refresh the expiry, and explicitly calls the work frontend-only because the existing endpoint supposedly supports resend. Grounding finds `route.ts:12` returns 409 on a duplicate invite and does not resend.

| CP | Status | Evidence | Material gap |
| --- | --- | --- | --- |
| 1 Requirements | Clear | Confirmed — the AC is explicit | — |
| 2 API contracts | **Blocked** | Confirmed (ticket) **conflicts with** Observed (`route.ts:12`). Availability: exists, but not with this behaviour | Blocking |

**Verdict: Not ready.** Estimateability: **Not credible** — the confirmed intent requires a backend change that the stated scope and estimate exclude.
**Shortest path to Ready:** decide whether the backend change belongs in this requirement, then update its scope and estimate — owner: PO and API owner.

**Handling rule:** never reconcile Confirmed and Observed evidence silently. If the requirement explicitly intends to change the observed behaviour, the difference is implementation scope. Otherwise record the conflict and apply materiality. Here it is Blocking because the requirement claims the endpoint already supports behaviour it does not, hiding material backend work.

**Validates:** grounding is used to challenge the requirement, not just to satisfy checkpoints. Without it this ships as a frontend story and fails in QA.

### H. Required evidence is inaccessible

**Example B, one change.** The Figma link returns 403 — the file lives in a workspace the developer has no seat for.

| CP | Status | Evidence | Material gap |
| --- | --- | --- | --- |
| 3 Designs | **Needs confirmation** | **Unverified** — Figma link referenced, returns 403 | Assumption: the states are as the ACs describe |

**Verdict: Not ready.** Estimateability: **Credible** — the ACs bound the work; only the visual detail is unseen.
**Shortest path to Ready:** get view access to the Figma file, or have someone export the frames.

**Handling rule:** Unverified is not the same as absent, and it is not the same as Confirmed. The design was not evaluated, so the checkpoint cannot be Clear, and the brief says *why* — "referenced but returned 403", not "no design provided". The distinction matters because the fix is an access request, not a design request, and misreporting it sends the developer to the wrong person.

**Validates:** missing evidence is never marked confirmed, and the brief carries enough to route the fix correctly.

### I. Agreement claimed without a recorded decision

**Example D, one change.** The developer states: "the tech lead approved the rate limits." No ticket comment, no message, no restatement of what was approved.

| Assumption | Status | Agreement record | If wrong |
| --- | --- | --- | --- |
| 1000 req/min per partner key, fixed window | **Proposed** | Claimed — "tech lead approved", no who/what/when | Tiered limits need a config source and a lookup |

**Verdict: Not ready** — down from Ready with agreed assumptions. Estimateability: **Not credible** — tiered limits would add a configuration source and lookup, so the unrecorded decision could materially change the work.
**Shortest path to Ready:** have the tech lead confirm the two specific decisions in the ticket, in writing.

**Handling rule:** agreement needs all three fields — who agreed, what exactly was agreed, and when or where. A claim satisfying only the first fails, and the failure is not pedantry: "approved" without a restatement is how two people leave a conversation having agreed to different limits. The skill reports the claim as a claim and never upgrades it.

**Validates:** the skill does not manufacture approval, including when a human offers it in good faith. It is the same rule that stops it approving its own prototype.

---

## What the nine have in common

| | Questions | Verdict | Blocked on |
| --- | --- | --- | --- |
| A. Vague request | 2 | Not ready | The requirement itself |
| B. Prepared story | 0 | Ready | — |
| C. No Figma | 0 (prototype recommended) | Not ready | One review |
| D. Backend-only | 0 open (2 resolved), none about UI | Ready with agreed assumptions | — |
| E. Unclear contract | 3, plus a drafted schema | Not ready | A contract and an integration decision |
| F. Missing test data | 1 | Not ready | Sandbox access |
| G. Code conflicts with stated scope | 1 | Not ready | Scope the required backend change |
| H. Evidence inaccessible | 0 (an access request) | Not ready | A Figma seat |
| I. Agreement unrecorded | 0 (a confirmation) | Not ready | One written message |

Questions stay limited to the smallest set that can change the verdict; five of nine have no open question. Every Not ready names the shortest path out and, where useful, produces a concrete draft or action rather than only reporting that something is missing.

The three adversarial cases all end in Not ready from a starting point of Ready. That is the intended behaviour: the cheapest verdict to get wrong is the confident one.
