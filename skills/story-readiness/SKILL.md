---
name: story-readiness
description: Assess an epic or user story at refinement and certify whether it is ready for implementation. Scores five dimensions — Problem & Outcome, Acceptance Criteria, Measurability, Scope & Dependencies, Technical Clarity — applies the Basic/Outcome/Diagnostic measurement ladder as a hard gate, and rewrites the gaps into paste-ready story text. Use whenever the user wants to check if a story is ready, run refinement, groom a backlog item, certify a ticket for a sprint, score a user story or epic, check definition of ready, or asks anything like "is this story ready", "refine this ticket", "can a dev pick this up", "what's missing from this story".
---

# Story Readiness

Refinement is where the cost of a story is set. A vague story does not fail at refinement — it fails three days into implementation, as a Slack thread, a rewritten AC, and a dashboard nobody can read afterwards.

This skill runs **before** implementation. It takes an epic or user story, scores it across five dimensions, and returns a certification: **Ready**, **Ready with gaps**, or **Not ready** — plus the specific rewrites that close each gap.

It is a companion to the discovery/specification work, not a replacement. Discovery decides *what the system should measure*. This decides *whether one story is ready to be built and will be measurable once it is*.

## What this skill is not

- Not a code review. There is no diff at refinement. It reads the codebase to check the story against reality (Step 3), but what it scores is the story.
- Not a scoring ritual. A score that every story passes has no teeth; a score that no story passes gets ignored. Dimensions that do not apply are marked N/A and dropped from the weighting.
- Not a replacement for the product conversation. Where the story is missing a product decision, the output is a **question for the PO**, not an invented answer.

## Step 1: Gather the story

Accept any of:

- Story text pasted directly into the conversation
- A path to a markdown file containing the story
- A ticket key or URL (Jira, Linear, GitHub issue) — fetch it if a tool is available; otherwise ask the user to paste the text

Also read, when available: the acceptance criteria, linked designs, the epic the story belongs to, and the project's measurement contract (`measurements.yaml` or equivalent) so existing events can be referenced instead of re-invented.

**If given an epic rather than a story:** do not score it against story criteria — see *Epics* near the end of this file.

**If the story is a single sentence with no acceptance criteria:** stop scoring and say so. The verdict is Not ready, the score is not meaningful, and the useful output is the list of questions that need answers before a score exists.

## Step 2: Classify the story

Before scoring, decide what kind of change this is. Classification determines which dimensions apply and which measurement levels are required — this is what keeps the score honest.

| Story type | What it changes | Outcome level | Diagnostic level |
| --- | --- | --- | --- |
| **User-visible flow** | A user can now do something, or does it differently | Required | Required if it can fail for more than one reason |
| **Business outcome** | Money, provisioning, activation, entitlement | Required | Required |
| **Background / async work** | A job, cron, webhook, retry path | Required if it completes a user journey | Required |
| **Internal / platform** | Refactor, upgrade, infra, developer tooling | N/A | N/A |
| **Content / copy / config** | Text, flags, styling with no behaviour change | N/A | N/A |
| **Bug fix** | Restores intended behaviour | Required only if the outcome event was missing or wrong | Required if the bug was invisible in the data |
| **Measurement work** | The deliverable *is* instrumentation — an event, a pipeline, identity stitching | Inverted, see below | Inverted, see below |

**Measurement work inverts the Measurability dimension.** Asking a story that builds the
pipeline to declare which event it emits produces a restatement of itself. Score it instead on:
which previously unanswerable question this unlocks, who will open the resulting insight, and
what the acceptance signal is — a working funnel or dashboard, not a firing event. A measurement
story that ends at "the event arrives" has shipped cost without benefit; the insight is the
deliverable.

State the classification explicitly in the report. A reader who disagrees with the score usually disagrees with the classification, and it should be arguable in one line.

## Step 3: Ground the story in the codebase

This is the step that separates this skill from a refinement checklist. A checklist can only ask whether the story *says* something. An agent with the repository open can ask whether what it says is *true* — and can find the things the story forgot to mention because the author did not know they were there.

Time-box this. It is a targeted look, not an audit. Six checks:

| Check | How | What it produces |
| --- | --- | --- |
| **Do the named surfaces exist?** | Search for the routes, modules, tables or components the story references | A story built on an endpoint that does not exist yet has an unnamed dependency |
| **What async boundaries does this path cross?** | Look for queue enqueues, cron registrations, webhook handlers, retry wrappers, background workers in the affected path | If the path crosses one and the story is silent, hard gate 3 fires — with a file path as evidence rather than a suspicion |
| **Is there already an event for this?** | Search the measurement contract and existing emit sites | Reuse an existing event rather than minting a near-duplicate. Two events meaning the same thing is worse than none |
| **Does a measurement contract exist at all?** | Look for `measurements.yaml`, a telemetry wrapper, any existing emit site | If none exists, the measurement gates are suspended and become a named dependency — see Step 5 |
| **Is the failure path currently silent?** | Look for swallowed exceptions, fire-and-forget calls, and empty catch blocks on the path being changed | Determines whether Basic is genuinely free here or is work this story owns |
| **Does an equivalent already exist?** | Find the nearest existing implementation of the same shape | The story can point at it, which removes most of the technical ambiguity for free |
| **Does the change touch authorization, money, or migrations?** | Check what the affected code guards or writes | Raises the non-functional requirements the story should have flagged |

Rules:

- **Cite file paths.** A grounding finding without a path is an opinion. `src/jobs/invoice-relay.ts:42` is a finding.
- **Grounding moves the score in both directions.** It can fire a gate the story text alone would have passed — a queue the author did not mention. It can equally *satisfy* a requirement the story failed to claim — if the path is already covered by existing instrumentation, mark Basic satisfied and say where.
- **Do not design the implementation.** The output is "this path goes through a queue", not "here is how to propagate context through it". Refinement stops at knowing the work exists.
- **Degrade honestly.** If there is no repository, or the story targets code that does not exist yet, mark grounding as *not performed* in the report and say which findings are therefore unverified. Never silently skip it — an ungrounded assessment is a weaker claim and the reader should know.

## Step 4: Score the five dimensions

Each dimension is scored 0–100 with justification quoted from the story text. Never score a dimension without citing the words that earned or lost the points.

### 1. Problem & Outcome — 20%

| Criteria | Weight | What to look for |
| --- | --- | --- |
| Who it is for | 25% | Is the user or actor named specifically — not "the user" but which user, in which state? Does the story distinguish first-time from returning, trial from paid, admin from member where that changes the behaviour? |
| What changes for them | 35% | Is the user-visible change stated as an outcome rather than an implementation? "User can retry a failed payment" not "add a retry button to the payments component". Would a reader know they were done without reading the code? |
| Why now | 20% | Is there a stated reason this is worth building — a problem, a complaint, a number that should move? Stories with no why produce features nobody uses and cannot be de-scoped intelligently under pressure. |
| Out of scope | 20% | Does the story say what it deliberately does not cover? Unstated non-goals are the most common source of scope drift during implementation. |

### 2. Acceptance Criteria — 25%

| Criteria | Weight | What to look for |
| --- | --- | --- |
| Testable and binary | 30% | Can each criterion be answered yes or no by someone who did not write it? Reject "works well", "is fast", "handles errors gracefully" — these are not criteria, they are hopes. Numbers where numbers are meant. |
| Failure paths covered | 30% | Do the criteria cover what happens when it goes wrong — invalid input, the service is down, the payment declines, the user abandons halfway, the request arrives twice? Happy-path-only criteria mean the failure behaviour gets invented by whoever implements it, at 5pm. |
| Complete against the outcome | 25% | Do the criteria together add up to the outcome in dimension 1? A gap here is where "but that wasn't in the ticket" comes from. |
| Edge and boundary cases | 15% | Empty states, zero, one, many, maximum, concurrent access, permissions. Named explicitly where relevant to this story — not a generic checklist. |

### 3. Measurability — 25%

This is the dimension this skill exists for, and it carries a hard gate (Step 5). Score it against the ladder in 3a below.

| Criteria | Weight | What to look for |
| --- | --- | --- |
| Required levels declared | 40% | Does the story state its Basic, Outcome and Diagnostic requirements at the levels its classification demands? |
| Event is fully specified | 25% | For any new outcome: a name in `object.action_past` form, who it is about (person id), what it is about (entity id), and the properties it carries — with types. |
| Diagnostic fields named | 20% | The specific failure fields to be copied onto the outcome event — `failure_reason`, `error_code`, `attempt`. Not "log the error". |
| Someone will look at it | 15% | Which question does this measurement answer, and who opens the dashboard? A new event with no named consumer is cost with no benefit and should be cut at refinement, not at the quarterly review. |

### 3a. The measurement ladder

Three levels, each answering a different question. Only the levels the classification requires are scored; the rest are N/A.

**Basic — is the system up and did this path fail?**

Required for every story that ships code. Usually free, because errors and latency are auto-instrumented — but not always, and the story must confirm it. Look for: does this add a path where a failure would be silent? Background jobs that swallow exceptions, fire-and-forget calls, retries that hide the original error, and anything behind a feature flag are the paths that go dark. If the story adds one, it must say how the failure becomes visible.

**Outcome — did the user actually get what they came for?**

Required per the classification table. The story must name the event and its shape:

- **Name** — `object.action_past`: `invoice.paid`, `onboarding.step_completed`. Never a rename of an existing event; if the meaning changed, it is a new event with an alias and an overlap period.
- **Person** — the id the event is about, stable across devices and sessions. This is who the funnel counts.
- **Entity** — the id the event concerns: `order_id`, `subscription_id`. Distinct from person. Conflating them produces one "person" per order and every funnel built on it is wrong in a way that still looks plausible.
- **Properties** — declared with types, as an allowlist. Anything undeclared is stripped.
- **Emission side** — outcomes that carry business meaning are emitted from the backend. A client-side key is public and writable, so client events cannot back a number anyone will act on.

If the event already exists in the project's contract, reference it. If it does not, the story is responsible for adding it, and the contract entry belongs in the story.

**Diagnostic — which users hit the problem, and why?**

Required when the outcome can fail for more than one reason. Diagnostic is not a third tool — it is fields on events already being sent. Two requirements:

- The trace id and the entity id must survive the boundaries this story crosses — queues, cron, webhooks, retries. If the story introduces such a boundary, propagating context through it is part of the story, and the AC must say so.
- The failure fields must be **copied onto the outcome event**, not merely linked. Traces expire in weeks; outcome data is queried for years. A story that answers "why did it fail" only via a trace link has built an answer with an expiry date.

### 4. Scope & Dependencies — 15%

| Criteria | Weight | What to look for |
| --- | --- | --- |
| One deliverable | 30% | Does the story deliver one coherent thing? "And" in the title is the usual tell. Would splitting it produce two stories that each ship independently? |
| Sized to fit | 25% | Can this realistically finish inside one sprint by one developer? If not, it is an epic wearing a story's title. |
| Dependencies named | 25% | Other teams, third-party APIs, designs not yet delivered, migrations that must land first, feature flags that must exist. Named with their current status, not assumed. |
| Blocked state is explicit | 20% | If something is unresolved, the story says what and who owns it. An unstated dependency is discovered by the developer on day two. |

### 5. Technical Clarity & Risk — 15%

| Criteria | Weight | What to look for |
| --- | --- | --- |
| Surfaces identified | 30% | Which systems, services, tables or modules does this touch? Enough that a developer knows where to start, without prescribing the implementation. |
| Contracts stated | 25% | Where the story crosses an interface — API shape, event payload, schema change — is that shape specified or explicitly left to the implementer? Either is fine; silence is not. |
| Non-functional needs flagged | 25% | Performance, security, authorization, backwards compatibility, data volume — where relevant to this story. A story that changes an authorization path and does not mention it is not ready. |
| Rollout and reversal | 20% | For risky changes: is there a flag, a migration path, a way to turn it off without a deploy? Skip for low-risk stories rather than demanding ceremony. |

### Scoring guidelines

| Range | Label | Meaning |
| --- | --- | --- |
| 90–100 | Excellent | A developer could start today with no questions. |
| 75–89 | Good | Minor gaps; safe to start, worth a five-minute clarification first. |
| 50–74 | Needs work | Real ambiguity. Starting now means rework or a mid-sprint rewrite. |
| 25–49 | Poor | Substantially underspecified. Refinement did not happen. |
| 0–24 | Critical | A title and a hope. |

Rules:

- **Score the story as written**, not the conversation around it. If the answer lives in someone's head or in a Slack thread, it is not in the story, and the next developer will not have it.
- **Be proportional.** A copy change does not need a rollout plan. Judge against what this story's classification demands.
- **Do not double-penalize.** A missing outcome event costs points in Measurability, not again in Acceptance Criteria.
- **Quote the evidence.** Every score cites the story's own words, or names precisely what is absent.

## Step 5: Certify

Compute the overall score as the weighted average of applicable dimensions, redistributing the weight of any N/A dimension proportionally across the rest.

Then apply the gates. Gates override the score — a story can average 85 and still be Not ready.

**Before applying the gates, check whether the project can satisfy them.** If grounding
found no measurement contract, no telemetry wrapper and no existing events, then the
infrastructure this story would instrument against does not exist. Gates 1 and 2 are
suspended: report the missing measurement as a **named dependency** — establishing the
contract — rather than as a failure of this story. A gate that fails every story in an
uninstrumented repo teaches the team to skip the gate. Say explicitly in the report that
the levels were assessed as recommendations, and that the dependency is discovery and
specification work that precedes any story.

**Hard gates — any one of these forces Not ready:**

1. A measurement level required by the classification is entirely absent.
2. An outcome event is named but has no person id, or uses the entity id as the person id.
3. The story's path crosses an async boundary (queue, cron, webhook, retry) — stated in the story or found in Step 3 — and the story says nothing about carrying context across it.
4. Any single dimension scores below 50.
5. The story has no acceptance criteria at all.

**Verdicts:**

| Verdict | Condition |
| --- | --- |
| **Ready for implementation** | Score ≥ 80, no hard gate triggered, no dimension below 70 |
| **Ready with gaps** | Score 65–79, no hard gate triggered — safe to start, gaps listed and owned |
| **Not ready** | Score < 65, or any hard gate triggered |

For **Ready**, emit a certification line the user can paste into the ticket:

```
Readiness: 87/100 — Ready for implementation
Measurement: Basic ✓ · Outcome ✓ invoice.paid · Diagnostic ✓ failure_reason, attempt
Certified at refinement · gaps: none
```

## Step 6: Apply — write the fixes, do not just report them

A score alone moves nothing. For every gap, produce the text that closes it, ready to paste into the ticket. This is what "apply" means at refinement — story text, not code.

Produce, as applicable:

- **Rewritten acceptance criteria** in testable form, covering the failure paths the original missed. Give the full replacement list, not a diff of it.
- **A measurement block** for the story, in this shape:

```
## Measurement

Basic:      Errors on the retry path surface to the error tracker with order_id attached.
Outcome:    invoice.payment_retried — person: user_id · entity: order_id
            properties: order_id (string), attempt (integer), amount_cents (integer)
Diagnostic: failure_reason (string), error_code (string) copied onto the outcome event.
Answers:    "What share of failed payments recover on retry?" — owner: Billing PM
```

- **A contract entry stub** for any new event, matching the project's existing `measurements.yaml` format if one exists — otherwise the vendor-neutral shape above.
- **Questions for the product owner**, phrased as questions with the reason they matter. Never invent a product decision to fill a gap; name it and hand it back.
- **A split proposal** if the story failed the one-deliverable criterion — the two or three stories it should become, each with its own outcome.

Mark clearly which of these are drop-in replacements and which need a human decision first.

## Step 7: Write the report

Read the template at `assets/readiness-template.md` (relative to this skill's directory), fill it in, and write it to `readiness.md` in the working directory — or alongside the story file if one was provided.

## Step 8: Summarize in chat

Keep it short; the detail is in the report.

- The verdict, prominently, with the overall score
- The five dimension scores as a single line
- Any hard gate that triggered, and why — this is the part people act on
- The two or three changes that would move the verdict
- Where the full report was written

Do not restate the story back to the user. They wrote it.

---

## Epics

An epic is not a big story and does not get scored like one. Its child stories carry the acceptance criteria; the epic carries the outcome and the shape of the decomposition. Four questions:

| Question | Ready looks like |
| --- | --- |
| **Is the outcome named as a number?** | One metric that should move, with its current value and the direction expected. "Reduce checkout abandonment from 38%" — not "improve checkout" |
| **Is the decomposition complete?** | Every part of the epic's outcome is covered by a child story. List explicitly anything the epic implies that no story covers — this is the most valuable thing the assessment produces at epic level |
| **Does the measurement plan span the stories?** | The epic's question is usually a funnel, and each step is emitted by a different story. Name which story emits which step. A funnel discovered to be missing its third step after all the stories shipped is the failure this check exists to prevent |
| **Is the sequence stated?** | Which story must land first, and which are independent. Unsequenced epics get picked up in the order the board displays them |

**An epic is ready to start when its outcome is named, its decomposition is complete, and its first story is Ready** — not when every child story is ready. Requiring all of them front-loads refinement into a waterfall and is the reason readiness gates get abandoned.

Score the epic on those four questions, then assess each child story separately and report them as a table of verdicts.

## Re-certification

Certification is a gate, so it has to survive being run twice. A story scored Not ready gets fixed and comes back.

On a re-run, when a previous `readiness.md` exists for the same story:

- Read it first. Report the delta — previous verdict and score against the new one, and which specific gaps closed.
- **Verify each closed gap against the story text**, not against the claim that it was fixed. Acceptance criteria rewritten to be testable count; acceptance criteria rewritten to *sound* testable do not.
- Say which gaps remain open and which are new — a rewrite can introduce scope the original did not have.
- Re-run grounding. The codebase moves between refinement sessions.

A story that has been certified Ready and is then materially edited is no longer certified. Say so plainly rather than carrying the old badge forward.

## Calibration

Scores must be reproducible enough that two runs on the same story land in the same band, or the gate loses credibility. Anchor against this example.

**Story as written:**

> **Retry failed payments**
> As a user I want to retry a failed payment so that my subscription is not cancelled.
> AC: user can click retry; payment is retried; user sees the result.

**Assessment:** Business outcome · **Not ready** · 41/100

| Dimension | Score | Why |
| --- | --- | --- |
| Problem & Outcome | 55 | Actor and change are stated. No why, no numbers, no out-of-scope — is this one retry or unlimited, and does it cover dunning emails? |
| Acceptance Criteria | 30 | "Sees the result" is not binary. No failure paths: card declined again, retry while the first is still in flight, subscription already cancelled |
| Measurability | 25 | **Gate 1 fired.** A business outcome with no event named at all |
| Scope & Dependencies | 50 | Payment provider behaviour on repeat charges is unstated; no mention of whether dunning is in scope |
| Technical Clarity | 45 | **Gate 3 fired.** Grounding found the retry path enqueues to `src/jobs/payment-retry.ts:18`; the story does not mention the async boundary or carrying context across it |

**Applied fix — the measurement block written back into the story:**

```
## Measurement

Basic:      Retry job failures surface with order_id attached; the worker currently
            swallows provider errors (src/jobs/payment-retry.ts:31) — this story owns that.
Outcome:    invoice.payment_retried — person: user_id · entity: order_id
            properties: order_id (string), attempt (integer), amount_cents (integer),
                        succeeded (boolean)
Diagnostic: failure_reason (string), error_code (string) copied onto the outcome event.
Answers:    "What share of failed payments recover on retry, and why do the rest fail?"
            owner: Billing PM
```

The rewrite does not answer whether dunning is in scope. That goes back as a question, because it is a product decision and inventing it is how a refinement tool starts producing confident nonsense.
