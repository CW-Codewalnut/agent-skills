---
name: requirement-readiness
description: Assess whether a developer has enough clarity to start implementing a requirement and whether the work is credibly estimable. Reads the supplied ticket, notes, designs and contracts first, grounds them in the repository, then assesses seven checkpoints — requirements and behaviour, API contracts, designs and interaction, architecture boundaries, coding standards, test expectations, test data — classifies every gap as blocking, assumption, deferred or N/A, and returns Ready, Ready with agreed assumptions, or Not ready with the shortest path to Ready. Use whenever a developer is picking up a ticket and wants to know what is unclear before starting, asks "can I start this", "what should I clarify before I build this", "do I have enough to estimate this", "what am I missing in this ticket", "definition of development start", or wants help drafting acceptance criteria, edge cases, an API contract, a test approach, or a prototype for a story they are about to implement.
---

# Requirement Readiness

## Purpose and boundary

A developer picks up a requirement holding partial information. The decisions nobody made — what the API returns, what happens when it fails, which columns the export includes — then get made silently during implementation. That is where rework, unreliable estimates and late delivery pressure come from.

This skill runs at pickup and answers one question:

> **Do I have enough clarity to start implementing this and give a credible estimate? If something is missing, what should I ask, clarify, or prototype first?**

It is a **definition of development start**.

- **In scope:** one requirement, at the level of a developer about to build it. Assess whether implementation can begin and whether the work is credibly estimable; help close the gaps that stop it.
- **Not product discovery.** It consumes a PRD where one exists and never requires one. A missing product decision comes back as a question, never as an invented answer.
- **Not a definition of done.** Nothing here asks whether the code is written, reviewed or shipped.
- **Not a scoring exercise.** There is no number. There is a verdict and the shortest path to changing it.

Stay proportional and stack-agnostic. A two-line copy change needs only its applicable checkpoints in a few sentences. A cross-team payment integration needs all seven in detail. Applying the same depth to both is what gets readiness tools abandoned.

---

## Workflow

**1. Read the supplied material.** A ticket key or URL, pasted story text, a Slack request, meeting notes, acceptance criteria, a PRD excerpt, a Figma link, API documentation, a schema. Read all of it before forming a single question. Never ask for something the material already answers — that is the fastest way to make this feel like paperwork. If something was referenced but could not be opened, that is `Unverified` evidence, not absent evidence.

**2. Ground it in the repository.** Where repository access exists, this is what separates the skill from a questionnaire: it answers questions without asking a human, and it finds what the ticket did not know to mention. Time-box it — a targeted look, not an audit.

Look for the nearest equivalent implementation (this alone often settles checkpoints 3, 4 and 5), the surfaces the ticket names, any existing contract, the standards files, and the existing test patterns and fixtures. Cite paths — `src/orders/list.query.ts:88` is a finding; "the codebase has a pattern for this" is not.

While on the affected path, inspect for authorization, money, sensitive data, public contracts, migrations, asynchronous boundaries, material data volume, accessibility-sensitive interaction, compatibility, rollout and reversal concerns. Surface only those actually relevant, inside the checkpoint they belong to. Do not raise them as a separate list.

Grounding closes gaps as well as opening them, but it only ever proves current state. If there is no repository access, or the code does not exist yet, say so in the brief and mark which checkpoints were assessed from the supplied material alone.

**3. Classify the change** and determine which checkpoints apply.

| Change type | CP1 | CP2 | CP3 | CP4 | CP5 | CP6 | CP7 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| UI change, existing API | Full | Confirm the shape | Full | Light | Yes | Full | Light |
| Backend / API only | Full | Full | **N/A** | Full | Yes | Full | Full |
| Full-stack integration | Full | **Full — risk lives here** | Full | Full | Yes | Full | Full |
| Data / migration | Full | Light | **N/A** unless surfaced | Full | Yes | Full | **Full — risk lives here** |
| Bug fix | Correct behaviour and trigger | As affected | As affected | Light | Yes | **Full — the regression test is the deliverable** | Full — the reproduction case |
| Copy / config / flag | Light | N/A | Where it renders | N/A | Yes | Light | N/A |
| Spike | What question must it answer, timebox, closing artefact | N/A | N/A | N/A | Light | N/A | As needed |

State the classification in one line. It supplies the default depth and N/A choices; grounding can reactivate a checkpoint when the affected path reveals a relevant boundary or risk.

**4. Assess the seven checkpoints** against the decision rules below.

**5. Draft the material that closes useful gaps.** Assessment alone moves nothing. As applicable, produce proposed acceptance criteria in binary form, proposed edge cases drawn from the business rules and the code, a drafted contract for an unbuilt boundary, a test scenario list mapped to levels, and the questions for whoever must answer them.

Question discipline — questions cost someone else's attention:

- One grouped round, grouped by who answers. Ask the smallest set that can change the verdict. If more than five material decisions remain, recommend a conversation or split rather than a questionnaire.
- Ask closed questions carrying a proposed answer. "The export applies the active filters and covers all matching orders, not just the current page — confirm?" can be answered with *yes* while walking to a meeting. "How should the export handle filters?" cannot.
- Every question states what changes based on the answer. If nothing changes, delete it.

**6. Derive the verdict** from the rules below. Nothing is judged twice.

**7. Produce the compact brief** using `assets/readiness-brief-template.md`. Output it in chat by default; write it to a file only when the user asks. Omit empty sections rather than filling them with "none".

**8. On a re-run, verify and report the delta** — see *Re-runs*.

---

## Decision rules

All determinism lives here. Every invocation needs these.

### Materiality

> A gap is **material** if its answer could change intended behaviour, the implementation approach, an interface contract, a dependency, the ability to verify the feature, or the estimate meaningfully. If the developer would follow substantially the same approach either way, it is **Deferred**.

Toast wording is Deferred. Whether an export covers the current page or all matching rows is material — it changes the query, the contract, the timeout behaviour and the estimate.

### Evidence

| Level | Meaning |
| --- | --- |
| **Confirmed** | Supported by an authoritative requirement, design, contract, policy, or recorded owner decision |
| **Observed** | Found in the current repository or system |
| **Proposed** | Suggested by the skill or the developer |
| **Unverified** | Referenced but unavailable |

Four rules:

1. **Observed evidence proves current state, not intended business behaviour.** It can establish facts about existing architecture, conventions, contracts, tests, fixtures and environments. It cannot by itself establish intended behaviour, desired interaction, a future contract, acceptance criteria or approval. A checkpoint can be Clear on Observed evidence only when no material intended-state decision remains; checkpoint 1 always requires Confirmed evidence.
2. **Proposed and Unverified evidence can never support Clear.** A drafted contract is a suggestion. A Figma link that would not open is not a design. Unverified evidence is Needs confirmation when it can be obtained or safely replaced; it is Blocked when no safe substitute exists and the missing evidence could change the approach. Use Not assessed only when a named upstream blocker makes the checkpoint premature.
3. **Agreement must record who agreed, what exactly was agreed, and when or where.** All three. "The PO approved it" satisfies the first and fails the second, which is how an approval survives that nobody can restate. Silence is not agreement, and the skill never marks its own proposal, contract or prototype as agreed.
4. **Never reconcile Confirmed and Observed evidence silently.** First determine whether the requirement explicitly intends to change the observed behaviour. If it does, the difference is implementation scope. Otherwise record the conflict and apply the materiality test: Blocked when no defensible resolution exists, Needs confirmation when a proposed resolution needs agreement, or Deferred when it cannot meaningfully affect the work.

### Gap classification

| Label | Meaning |
| --- | --- |
| **Blocking** | Material, and must be answered before implementation starts |
| **Assumption** | A proposed answer exists; needs explicit agreement from a named person |
| **Deferred** | Not material — the developer resolves it while implementing. Recorded so it is a choice, not an oversight |
| **N/A** | Does not apply |

### Checkpoint status

| Status | Meaning |
| --- | --- |
| **Clear** | Established, on Confirmed evidence — or Observed evidence where the checkpoint is about current system behaviour |
| **Needs confirmation** | A defensible proposed answer exists, or Unverified evidence can be obtained or safely replaced without changing the approach. Not yet fact |
| **Blocked** | A material decision, dependency or required source is missing, and no defensible assumption or safe substitute exists |
| **N/A** | Does not apply |
| **Not assessed** | Only when a named upstream blocker prevents meaningful assessment. Name the blocker |

Every N/A carries a reason, and normally follows from the change classification rather than from a per-story judgement.

### Verdict

| Condition | Verdict |
| --- | --- |
| Any material blocker | **Not ready** |
| Any material assumption awaiting agreement | **Not ready** |
| Any material required evidence still Unverified | **Not ready** |
| No blockers, with explicit agreed assumptions | **Ready with agreed assumptions** |
| No blockers or assumptions | **Ready** |

Immediately after the verdict, state the **shortest path to Ready**: the first concrete action that would change it. This is what distinguishes "needs one confirmation from the PO" from "the upstream service does not exist" without inventing more verdicts, and it is the line developers act on.

### Estimateability

Report estimateability independently from the readiness verdict:

- **Credible:** no unresolved gap could materially change the estimate.
- **Conditional:** the estimate relies on explicit, agreed and bounded assumptions.
- **Not credible:** an unresolved gap could materially change the work.

A requirement may be Not ready but Credible when it needs a confirmation that does not change the implementation approach. It may not be Ready but Not credible: an unresolved estimate-changing gap is material and prevents Ready. Do not produce a number unless the user explicitly requests one and supplies team-specific context.

---

## The seven checkpoints

### 1. Requirements and expected behaviour

**Establishes:** who needs this, what they are trying to achieve, the expected behaviour, and what is in scope.

**Clear when** Confirmed evidence gives the actor and trigger, the outcome in user terms, explicit non-goals, the business rules the code must pick values for, and binary acceptance criteria that cover the failure paths. Observed evidence can inform this checkpoint but cannot make it Clear — the code cannot tell you what the business intends.

**Typical material gaps** — ambiguity that is an unmade decision wearing a requirement's clothes:

| The ticket says | Ask |
| --- | --- |
| "handle errors properly" | Which failures — validation, timeout, permission, upstream 5xx? What does the user see for each? Retryable? Recorded where? |
| "make it work like the existing screen" | Which screen (path)? Which behaviours are copied, and which are deliberately different here? |

Translate vague language into the decisions that could change behaviour, implementation, verification or estimate. Do not generate a generic edge-case questionnaire. Relevant material cases may include empty and maximum states, duplicate submission, partial permission, or dependency failure.

Where criteria are missing or vague, **draft them** in binary form, mark them Proposed, and ask only the material questions needed to confirm them.

**N/A:** never.

### 2. API contracts and integration expectations

**Establishes:** which contract the developer implements against at every boundary this feature crosses, and whether it is agreed.

For each boundary record two things plainly:

- **Availability:** exists / not built / unknown
- **Evidence:** Confirmed / Observed / Proposed / Unverified

**Clear when** the operation, request and response shapes, required versus optional fields, error responses, auth, pagination and limits, and idempotency where a write can arrive twice are all settled — on Confirmed evidence, or on Observed evidence where the contract already exists and is in use.

**Typical material gaps:** a schema circulated in Slack and never confirmed; a documentation link that will not open; no stated behaviour for the common empty or unavailable case; nobody named as owning the other side; no fallback when the other side slips. If the backend does not exist, **draft the contract** and mark it Proposed. A typed stub behind the interface, so both sides can proceed in parallel, is real work and belongs in the estimate rather than hidden in it.

Proposed evidence never becomes a dependency the developer can rely on. Building two days against a schema the other team was never asked about is the most common way an estimate quietly becomes wrong.

**N/A:** when the change crosses no interface — copy, styling, or config with no contract implication.

### 3. Designs, mockups and interaction behaviour

**Establishes:** what the user sees and how the interface behaves.

**Clear when** the main flow and the states that exist in this feature are settled — initial, loading, empty, populated, success, validation error, request failure, permission denied, partial result — along with the micro-interactions that change implementation: what the control does the instant it is clicked, where feedback appears, whether input survives a failure, what persists across refresh, whether an unavailable action is disabled or errors on click.

A formal Figma file is not required. A Confirmed Figma frame, an agreed mockup or prototype, or an existing screen explicitly selected by a Confirmed requirement with the differences listed can be sufficient. Say which is being relied on. An existing screen by itself is only Observed current state. A design link that could not be opened is Unverified, and the checkpoint is Needs confirmation at best.

**Prototype rule.** When interaction uncertainty materially affects implementation and no design exists, recommend a prototype:

- Use it only when the uncertainty is material — undecided copy is Deferred, not a design gap.
- Use the cheapest suitable medium: an HTML mockup, Figma frame, state table or another artefact that represents the decision faithfully.
- Cover the main interaction end to end and the states relevant to this feature. Leave out real data volumes, auth and breakpoints unless the decision depends on them.
- Mark invented behaviour as Proposed, visibly. Anything unannotated reads as decided, and a stakeholder who nods at an unannotated guess has approved something nobody proposed.
- Record what was agreed, what the review changed, and what is still open.
- **Creating a prototype is not approval.** Until a named person has agreed, the checkpoint is Needs confirmation.
- Create prototype files or modify external designs only when the user asks or authorizes it. Recommending one is always in scope; writing one is not.

**N/A:** no user-facing surface. State the reason and generate no UI questions.

### 4. Architecture and implementation boundaries

**Establishes:** where the change belongs and which existing patterns to follow.

**Clear when** the affected modules or services are named, the nearest equivalent pattern is cited by path, what the change must not touch is stated, and any data or state change — schema, migration, cache invalidation, index, background job — is identified. Observed evidence is sufficient here; this checkpoint is about the current system.

**Typical material gaps:** a decision that changes the approach or the estimate — a new external dependency, a cross-service boundary, an authorization change, a migration, or a pattern the repository does not yet have.

**Keep it proportional.** For most requirements this is two lines: the module, and the pattern to copy. Producing an architecture document for a form field is how this checkpoint gets skipped forever after.

**N/A:** when the change is confined to content or configuration with no structural implication.

### 5. Coding standards and team conventions

**Establishes:** the rules that apply to *this* requirement, before the first line is written — for a human developer or an agent.

**Clear when** the applicable rules are drawn from `AGENTS.md`, `CLAUDE.md`, `CONTRIBUTING.md`, linter and formatter config, test runner config, commit conventions, the PR template, `CODEOWNERS`, or the conventions visible in the nearest equivalent code — each cited by file. Observed evidence is sufficient.

Output the four or five rules that bear on this change: which directory the module goes in, how errors surface in this stack, whether tests sit beside the source, the commit prefix. Not a style guide.

**Typical gap:** no relevant standards exist. Say so and apply the materiality test. If the remaining choices are non-material, mark them Deferred, propose minimal working defaults, and make clear they are not team policy; the checkpoint can be Clear on the Observed absence of standards. If a missing convention could change the approach or verification, it needs confirmation. Presenting an invented convention as existing team policy is worse than having none.

**N/A:** never, though it is often two lines.

### 6. Test expectations and acceptance evidence

**Establishes:** how the team will know the feature behaves correctly. The tests are not written yet — that is implementation.

**Clear when** each acceptance criterion and named edge case from checkpoint 1 maps to a scenario, and each scenario is assigned the cheapest level that would actually fail if the behaviour broke: **unit** for a decision or transformation, **integration** where behaviour emerges from parts meeting, **contract** where two sides agree on a shape and are built separately, **end-to-end** for the few journeys whose value is in the wiring being real, **manual** where the judgement is genuinely human — stated explicitly rather than pretended automated. What deliberately will not be tested, and who verifies, are also settled.

**Typical material gaps:** scenarios that exist only for the happy path; an untestable acceptance criterion; and tests that mirror the implementation — mock a collaborator, call the function, assert the mock received what you just passed it. Those pass forever, raise coverage, and will not fail when the feature breaks, because they assert that the code does what the code does. If a test would still pass after the feature is replaced with a stub, it is testing the wrong thing.

**N/A:** when the work is an investigation whose closing artefact is evidence rather than executable behaviour. Otherwise even a copy change gets a one-line verification approach.

### 7. Test data and setup

**Establishes:** what data and setup are needed to implement and verify this, and where each comes from.

**Clear when** every scenario from checkpoint 6 has a feasible data source identified as **exists** (cite the fixture, factory, seed or environment), **generable** (say how), or **depends on someone** (name them). A dependency on someone is Clear only when the provision or access path is confirmed and does not block the start; otherwise it is Needs confirmation or Blocked. Cover representative records, boundary values, the empty state, invalid inputs, roles and permission combinations, feature flag states, third-party sandbox credentials, and access to a suitable environment.

**Typical material gaps:** a test plan with no data to run it against. This is the checkpoint most often skipped and the one that most often turns "done" into "done except I could not verify the failure case". Where a scenario's data depends on another team, it stays visible even when every other checkpoint is Clear.

**N/A:** when the change requires no data to verify — copy or config validated by inspection.

---

## Re-runs

- **Verify closures against the recorded answer, not the claim that something was resolved.** "The PO confirmed the filters question" closes nothing until the answer itself is recorded, with who, what and when.
- Report closed, remaining and new material gaps.
- A materially changed requirement loses its previous verdict. Say so plainly rather than carrying it forward.

---

`references/examples.md` holds six worked assessments across different input qualities, plus three adversarial variations covering the trust risks: repository behaviour conflicting with the stated requirement, required evidence being inaccessible, and agreement claimed without a recorded decision. Read it when calibrating depth and question restraint.
