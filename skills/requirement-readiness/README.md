# Requirement Readiness

Turn a ticket, rough request, meeting note, PRD excerpt, design, or API note into a concise answer to two questions:

> Do I have enough clarity to start implementing this requirement?
>
> Can I give a credible estimate, and if not, what is the shortest path there?

This skill is a **definition of development start** for one story or feature. It helps a developer expose decisions before they are made accidentally in code, while keeping the assessment proportional to the work.

## Current scope

The skill:

- reads the supplied requirement and available repository evidence before asking questions;
- assesses seven development-readiness checkpoints;
- separates current-system facts from intended behaviour and approval;
- distinguishes blocking decisions, assumptions needing agreement, deferred implementation details, and non-applicable checkpoints;
- drafts useful closure material such as acceptance criteria, edge cases, contract outlines, test scenarios, and prototype recommendations;
- reports readiness and estimateability independently; and
- produces a compact brief suitable for a ticket or a conversation with the business team.

It does **not** create a full PRD, perform broad product discovery, prove that implementation is complete, or require heavyweight documentation for a small change. It can consume product-management output, but it operates downstream at the point where a developer picks up a requirement.

### Working with product management

When a product-management skill or product owner has already produced a PRD or discovery output, Requirement Readiness consumes the relevant story-level decisions instead of repeating that work. It checks whether that slice is concrete enough for implementation across behaviour, contracts, interaction, dependencies, tests, and test data. Any unresolved business decision goes back to its accountable owner as a focused question or clearly Proposed artefact; the skill does not expand the story into another discovery exercise.

## The seven checkpoints

| # | Checkpoint | What the developer needs to know |
| --- | --- | --- |
| 1 | Requirements and expected behaviour | Who needs the change, the intended outcome, scope, business rules, testable acceptance criteria, edge cases, and failure behaviour |
| 2 | API contracts and integration | The contract at each affected boundary, whether it exists, and whether its intended shape is agreed |
| 3 | Designs and interaction | The main flow and relevant loading, empty, success, validation, and error states |
| 4 | Architecture and boundaries | Where the change belongs, what it affects, and which existing pattern to follow |
| 5 | Coding standards | The repository and team conventions that apply to this change |
| 6 | Test expectations | The scenarios and test levels that would provide behavioural confidence |
| 7 | Test data and setup | The fixtures, roles, boundary values, environment access, and external setup needed to verify it |

Checkpoint depth follows the change. A copy edit may need only a few lines; a payment integration may need all seven checkpoints in detail. Backend-only work marks design and interaction N/A with a reason instead of manufacturing UI questions.

## Operating properties

### Evidence-grounded

The skill uses four evidence levels consistently:

- **Confirmed** — an authoritative requirement, design, contract, policy, or recorded owner decision;
- **Observed** — current behaviour or conventions found in the repository or system;
- **Proposed** — a suggestion from the developer or the skill; and
- **Unverified** — a referenced source that could not be inspected.

Observed code can prove what the system does now. It cannot, by itself, prove what the business wants next. A proposed contract or prototype remains proposed until a named accountable person agrees to the exact content in a dated or otherwise identifiable record.

### Deterministic, but proportional

The verdict is reduced from explicit rules rather than tone or document length:

- any material blocker, unagreed material assumption, or required unverified evidence means **Not ready**;
- no blockers, with explicit agreed assumptions still in use, means **Ready with agreed assumptions**; and
- no blockers or assumptions means **Ready**.

A gap is material only when its answer could change intended behaviour, the implementation approach, a contract, a dependency, the ability to verify the feature, or the estimate meaningfully. Everything else is Deferred or omitted. This keeps the decision rule stable while letting the assessment adapt to the requirement and repository.

### Question-disciplined

The skill asks only questions that can change the verdict, groups them by owner, proposes a concrete answer where possible, and states what changes based on the answer. It stops at the earliest upstream decision instead of producing a generic questionnaire or cascading into speculative downstream questions.

### Helpful, not merely diagnostic

Where evidence supports it, the skill can draft:

- binary acceptance criteria;
- relevant edge cases and failure behaviour;
- a proposed API or integration contract;
- a scenario-based test approach;
- synthetic or redacted test-data needs; and
- a lightweight prototype recommendation when interaction uncertainty affects implementation.

Creating or editing prototype files requires user authorization. A prototype makes a decision discussable; it does not manufacture approval.

### Trust-preserving

The skill never treats silence as agreement, never upgrades its own proposal to a confirmed decision, and never asks for customer data, production PII, secrets, or credentials. Repository paths and line references must be verified; when exact line precision is uncertain, the skill cites a stable file and symbol or section instead.

## Quick start

### Install

From the repository collection:

```bash
npx skills add CW-Codewalnut/agent-skills
```

Installation and invocation syntax can vary by agent host. Once installed, name the skill explicitly when you want a deterministic readiness assessment.

### Run on a ticket and repository

```text
Use the requirement-readiness skill on ARC-412. Read the ticket and this repository,
then tell me whether implementation can start and whether the estimate is credible.
```

### Run on pasted or text-only material

```text
Use the requirement-readiness skill on the requirement below. There is no repository
available. Produce the development-readiness brief and the shortest path to Ready.

<paste the requirement or meeting notes>
```

### Ask it to help close gaps

```text
Assess this story with requirement-readiness. Where evidence supports it, draft the
acceptance criteria, contract outline, test scenarios, and a prototype recommendation.
Keep every invented decision marked Proposed.
```

You can start with incomplete material. Helpful inputs include the ticket, acceptance criteria, relevant PRD section, design or prototype link, API documentation, meeting decisions, and repository access. The skill should discover what is already available before asking you to repeat it.

## What happens during a run

1. Read all supplied material and mark inaccessible references Unverified.
2. Inspect the nearest relevant repository patterns, standards, contracts, tests, and fixtures when access exists.
3. Classify the requested change to set proportional checkpoint depth.
4. Assess the seven checkpoints using the evidence and gap rules.
5. Draft only the material that helps close real gaps.
6. Derive the verdict and estimateability mechanically.
7. Return the compact development-readiness brief and shortest path to Ready.
8. On a later run, verify claimed closures against the recorded answers and report what closed, remains, or is new.

The normal output stays in chat. The skill writes a file or creates a prototype only when the user asks or authorizes it.

## Output contract

Every assessment uses the structure in [`assets/readiness-brief-template.md`](assets/readiness-brief-template.md):

- requirement and exact change classification;
- verdict, estimateability, and shortest path to Ready;
- seven checkpoint statuses with evidence and material gaps;
- clarified outcome, scope, and testable acceptance criteria;
- grouped decisions needed;
- proposed or agreed assumptions with the agreement record;
- test approach and data sources;
- deferred implementation details; and
- next actions with owners where known.

Empty sections are omitted. A prepared requirement should receive confirmation and zero unnecessary questions, not a repeated discovery exercise.

## Worked examples

[`references/examples.md`](references/examples.md) shows the first-draft behaviour requested by the team: a rough requirement becomes a defensible readiness brief, while a prepared requirement passes without repeated discovery. Its nine examples cover:

- a vague request with no acceptance criteria or design;
- a complete story that should produce zero questions;
- a UI feature where a lightweight prototype resolves uncertainty;
- a backend-only change with design correctly marked N/A;
- a frontend/backend integration with an unclear contract;
- a story whose behaviour is clear but test data is missing; and
- three adversarial trust cases: code contradicts the ticket, required evidence is inaccessible, and agreement is claimed without a recorded decision.

These examples calibrate the agent; the paired fixtures and oracles described below evaluate it independently.

## Package map

### Runtime files

| File | Purpose |
| --- | --- |
| [`SKILL.md`](SKILL.md) | The agent-facing source of truth: trigger, scope, workflow, checkpoint rules, evidence model, reducer, question limits, prototype guidance, and re-run behaviour |
| [`assets/readiness-brief-template.md`](assets/readiness-brief-template.md) | The reusable output skeleton that keeps briefs compact and comparable |
| [`references/examples.md`](references/examples.md) | Worked calibration across input quality and adversarial trust cases; used when the agent needs examples of depth, evidence handling, or question restraint |
| [`README.md`](README.md) | This human-facing operating guide; it explains use and assurance but does not replace `SKILL.md` |

### Repository and evaluation files

| File or directory | Purpose |
| --- | --- |
| [`../../README.md`](../../README.md) | Repository-wide skill catalogue and installation entry point |
| [`../../tests/requirement-readiness/README.md`](../../tests/requirement-readiness/README.md) | Full evaluation method, coverage matrix, isolation rules, scoring dimensions, and known limits |
| [`../../tests/requirement-readiness/cases/`](../../tests/requirement-readiness/cases/) | Ten paired fixtures: an incomplete or adversarial requirement and the fully specified version of the same feature |
| `cases/*/oracle.yaml` | The expected assessment recorded before execution. Oracles are scoring references, never input to the session generating a brief |
| [`../../tests/requirement-readiness/repos/synthetic-service/`](../../tests/requirement-readiness/repos/synthetic-service/) | A deliberately invented, frozen mini-repository for testing grounding and code-versus-requirement conflicts; it is not evidence about a real client system |
| [`../../tests/requirement-readiness/bin/`](../../tests/requirement-readiness/bin/) | Pinning, freeze verification, structural checks, and isolated case staging |
| [`../../tests/requirement-readiness/PINNED-VERSION.txt`](../../tests/requirement-readiness/PINNED-VERSION.txt) | Hashes the exact skill, fixtures, oracles, runner, and frozen-repository manifest used by a benchmark round |
| [`../../tests/requirement-readiness/SCORECARD-template.md`](../../tests/requirement-readiness/SCORECARD-template.md) | Records the model, settings, provenance, dimensional scores, failures, and release decision for a run |
| [`../../tests/requirement-readiness/results/`](../../tests/requirement-readiness/results/) | Committed benchmark scorecards; raw generated briefs remain ignored |

### What an oracle means

An oracle is a pre-recorded expected result for a test fixture: expected verdict, estimateability, classification, applicable checkpoints, critical gaps, deferred details, question ceiling, forbidden inventions, and repository citations. It is written before a model run so the pass criteria cannot be changed to excuse the output afterwards.

The generating session never sees the oracle or the paired ideal requirement. A separate scoring session may read them after generation. This isolation is what makes the incomplete-versus-ideal comparison meaningful.

## Validate the package

From the repository root:

```bash
tests/requirement-readiness/bin/pin.sh --verify
tests/requirement-readiness/bin/verify-freeze.sh
tests/requirement-readiness/bin/check-suite.sh
```

To stage one isolated case:

```bash
ws=$(tests/requirement-readiness/bin/stage-case.sh 01-ui-existing-api incomplete)
cd "$ws"
```

Start a fresh, skill-capable session in that workspace and submit `PROMPT.txt`. Run the ideal half in another fresh workspace and context. Never expose `ideal.md`, `oracle.yaml`, or another run's output to the generating session. After generation, score both outputs against the oracle from a separate context.

The exact round procedure and scoring rubric are in the [evaluation-suite README](../../tests/requirement-readiness/README.md).

## Validation status

The suite covers all seven change classifications and a range of incomplete, complete, repository-grounded, text-only, and adversarial requirements.

- The full RC6 round produced correct top-level verdicts in **20/20** runs, stayed within the question ceiling in **20/20**, and fabricated no names or paths. It was not accepted because one adversarial run created an extra material question from already-confirmed cross-repository coordination.
- That failure was the remaining **adversarial cascade**: the skill correctly detected the deliberately removed agreement, but also promoted an unchanged scheduler-registration detail into a stakeholder decision. The detail was work to coordinate, not a missing requirement. A readiness tool that invents even one authoritative-looking blocker can waste stakeholder attention and weaken trust.
- The rule and worked calibration were tightened. The RC7 focused regression gate then passed **8/8** selected runs, including the failed adversarial case, its control, the bug-fix case, and the repository-conflict case, with **zero hard failures, zero specification questions, and zero fabricated claims**. Those runs describe the previous runtime hash: `SKILL.md` changed afterwards to add the product-management handoff, so no generated run belongs to the current runtime pin.

See the committed [RC6 full scorecard](../../tests/requirement-readiness/results/2026-09-04-rc6-scorecard.md) and [RC7 focused scorecard](../../tests/requirement-readiness/results/2026-09-04-rc7-targeted-scorecard.md) for the evidence and exact limitations.

**Current decision:** ready for team first-draft review, with RC7 retained as historical regression evidence rather than evidence for the current pin. The full 20-case matrix must pass against the current runtime pin before any suite-wide readiness or release-pin claim is made. A real-ticket pilot in at least one representative client repository is also required before commercial general availability. Re-run/delta behaviour remains a documented suite coverage gap.

## Known limits

- The synthetic repository is deliberately small and TypeScript-flavoured; it does not prove behaviour in a large unfamiliar repository or another stack.
- The focused RC7 gate exercised 8 of 20 fixture variants, not the entire suite.
- A single run per selected fixture does not measure output variance statistically.
- The suite does not yet test a two-stage re-run where a stakeholder answer closes an earlier gap.
- No synthetic suite replaces a pilot on a real requirement, real conventions, and real repository boundaries.

These are release-evidence limits, not permission for the skill to invent missing information. When evidence is unavailable, the brief must say so.

## Review and feedback

The most useful first-draft feedback is concrete:

- Did the skill miss a decision that would change the implementation or estimate?
- Did it invent or over-promote a blocker?
- Did it ask a question whose answer was already available?
- Was the shortest path to Ready actionable by the named owner?
- Were its drafted criteria, contract, test approach, or prototype recommendation useful without silently becoming approved scope?
- Was the brief compact enough to attach to the ticket?

When reporting an issue, include the original requirement, whether repository access was available, the generated brief, and the specific decision you believe was missed or over-promoted. Remove client secrets, credentials, production PII, and restricted source before sharing.

## Definition of success

A developer should finish the assessment knowing:

1. what they are building;
2. what they are relying on;
3. how they will verify it;
4. which unresolved decisions affect starting or estimating the work; and
5. the smallest next action that moves the requirement to Ready.
