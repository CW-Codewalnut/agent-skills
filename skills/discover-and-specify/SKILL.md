---
name: discover-and-specify
description: Transform vague requirements, fragmented evidence, and complex or unfamiliar business domains into reviewed, traceable, implementation-ready specifications. Use when the work involves discovering an application domain from documents, source code, schemas, APIs, processes, policies, or stakeholder knowledge; establishing shared terminology and bounded contexts; interviewing users iteratively; reconciling contradictions; deriving functional and non-functional requirements; defining testable acceptance criteria; or revising an existing specification as understanding changes. Also use for brownfield applications whose observed behavior, intended business rules, and stakeholder expectations may differ. Do not use for small developer-tooling tasks or an already-clear, self-contained change that only needs implementation.
---

# Discover and Specify

Convert uncertain application intent and scattered domain knowledge into an evidence-backed specification. Treat discovery as an iterative model-building process, not a questionnaire.

Do not implement the solution while discovery is active. Finish with an approved specification or an explicit record of what prevents approval.

## Load supporting guidance

- Read [domain-discovery-lenses.md](references/domain-discovery-lenses.md) when the domain is unfamiliar, spans multiple business areas or systems, or contains conflicting terminology or rules.
- Read [artifact-templates.md](references/artifact-templates.md) before creating or substantially restructuring specification artifacts.
- Read [measurement-tracing.md](references/measurement-tracing.md) when classifying product-usage or service-experience tracing, defining a measurement contract, or assessing whether outcomes can be evaluated.
- Read [readiness-scoring.md](references/readiness-scoring.md) before calculating, reporting, or using the Requirements Readiness Score as an exit criterion.

## Operating principles

1. Investigate facts available from authorized sources; ask the user for decisions, intent, priorities, and inaccessible knowledge.
2. Distinguish observed behavior from desired behavior. Existing code or process is evidence, not automatically the requirement.
3. Label every material statement as confirmed, assumed, hypothesized, conflicted, or unresolved until its status is known.
4. Model dependencies among unresolved decisions. Ask from the current decision frontier: the highest-impact questions whose prerequisites are already settled.
5. Prefer scenarios, examples, counterexamples, and state transitions over abstract agreement.
6. Trace requirements to business outcomes, domain rules, evidence, or explicit stakeholder decisions.
7. Give every production capability basic operational observability, but require deeper product-usage or service-experience tracing only when it supports a named outcome, risk, or decision.
8. Keep the specification alive throughout discovery; do not defer all writing until the final turn.
9. Bound exploration by scope, risk, and decision impact. Do not attempt to document an entire enterprise when only one capability is relevant.

## Interactive interviewing

When the host provides a structured-question capability that can present selectable answers, use it for suitable decision questions. Tool names and availability vary by host and mode. Never depend on a particular capability, switch modes solely to obtain it, or stop discovery because it is unavailable. Fall back to the same concise questions in normal chat.

- Maintain a lightweight dependency map for material unresolved decisions. This may be a short list or tree; do not create a separate artifact unless it improves reviewability.
- Recompute the decision frontier after material evidence or answers change. A question belongs to the frontier only when its factual and decision prerequisites are settled.
- Resolve factual prerequisites from authorized evidence where possible. Ask the user for decisions, intent, priorities, inaccessible facts, and authority-dependent knowledge.
- Ask one high-impact frontier decision by default and include a recommended answer with rationale. Batch up to three frontier questions when they are independent, share enough context to answer together, or the user asks to move faster.
- Provide two or three mutually exclusive choices when the decision space is known. Put the recommended choice first and explain its consequence or tradeoff briefly.
- Do not force selectable answers when the user must supply evidence, a factual value, a document, nuanced policy language, or an answer outside the known options; use open chat instead.
- Do not ask or batch questions whose answers depend on an unresolved prerequisite. Leave those questions for a later frontier.
- After asking frontier questions, wait for the user's answers before resolving decisions downstream of them.
- Treat structured answers exactly like chat answers: record provenance, test material implications, update affected artifacts, and recalculate readiness only when the evidence changes a scored dimension.

## Workflow

### 1. Establish the discovery frame

Restate the initial request in concrete language without silently filling gaps. Capture:

- problem or opportunity;
- desired business outcome and success signal;
- affected users, actors, and stakeholders;
- systems, processes, and business areas apparently involved;
- known constraints and deadlines;
- explicit in-scope and out-of-scope boundaries;
- available evidence sources and authoritative decision makers.

If the boundary is unclear, recommend the narrowest useful discovery slice and ask the user to confirm it.

### 2. Select artifact depth

Use a single `SPEC.md` when the domain is narrow and the supporting model remains easy to review inline.

Use a specification package when multiple contexts, stakeholder groups, workflows, systems, or conflicting sources are involved:

```text
specification/
├── SPEC.md
├── DOMAIN.md
├── GLOSSARY.md
├── SCENARIOS.md
├── DECISIONS.md
└── DISCOVERY-LEDGER.md
```

Create the smallest set of files that preserves clarity. `SPEC.md` is always the authoritative entry point. Follow [artifact-templates.md](references/artifact-templates.md).

### 3. Harvest evidence

Inspect relevant authorized sources before interviewing the user about discoverable facts. Depending on scope, examine:

- documentation, tickets, diagrams, and meeting notes;
- source code, configuration, tests, and data schemas;
- APIs, messages, reports, screens, and operational procedures;
- policies, regulations, support cases, and known incidents.

For each consequential finding, record the source, interpretation, confidence, and any conflict. Avoid exhaustive collection: stop reading a source category when new material no longer changes the domain model or open questions.

### 4. Build the domain model

Apply the relevant lenses from [domain-discovery-lenses.md](references/domain-discovery-lenses.md). Incrementally capture:

- ubiquitous language and disputed terms;
- actors, responsibilities, incentives, and authority;
- business capabilities and value-producing workflows;
- entities, value objects, identifiers, ownership, and lifecycle;
- commands, events, states, transitions, rules, and invariants;
- bounded contexts and cross-context translations;
- upstream and downstream systems, data movement, and failure ownership.

Do not force a software design onto the domain model. Model business meaning first.

### 5. Run the focused discovery loop

Repeat until the readiness threshold and convergence gates pass:

1. Summarize the current understanding and material uncertainty.
2. Update dependencies among material open decisions and recompute the current frontier.
3. Rank frontier decisions and discoverable factual gaps by impact on scope, architecture, business correctness, safety, or acceptance testing.
4. Resolve the highest-impact discoverable factual gap through authorized evidence.
5. For a frontier decision, ask one concise question with concrete options and a recommendation. Use the host's structured-question capability when available and suitable; otherwise ask in chat. Batch independent frontier questions only under the interactive-interviewing rules.
6. Wait for the user's answer before resolving downstream decisions.
7. Test the answer with an example, counterexample, edge case, or failure scenario when useful.
8. Update the domain model, ledger, decisions, scenarios, and specification.
9. Identify contradictions introduced or resolved by the new information.
10. Recalculate readiness when the update materially changes a scored dimension, and use the largest evidence-backed score gap to help select the next discovery target.

Do not repeatedly ask the user to confirm low-risk details. Make a labeled, reversible assumption and continue when its impact is low.

### 6. Maintain the discovery ledger

Classify material uncertainty using these statuses:

| Status | Meaning | Required treatment |
|---|---|---|
| Confirmed | Supported by an authoritative source or decision | Cite the source or decision owner |
| Assumption | Temporarily accepted to maintain progress | Record impact and validation path |
| Hypothesis | Candidate explanation awaiting investigation | Define how to prove or reject it |
| Conflict | Credible sources disagree | Identify authority and resolution decision |
| Open question | Information or decision is still missing | Record owner and blocking impact |
| Risk | Uncertainty could cause material harm | Record likelihood, impact, and mitigation |
| Out of scope | Deliberately excluded | Record the boundary rationale |

Never disguise an assumption as a confirmed requirement.

### 7. Derive the requirements

Convert domain findings into normative, testable statements. Each important requirement should connect through this chain:

```text
business outcome or domain rule
  -> affected capability and scenario
  -> functional or non-functional requirement
  -> acceptance criterion
  -> verification approach
```

Use stable requirement IDs such as `FR-001`, `NFR-001`, and `BR-001`. State actor, trigger, expected behavior, relevant conditions, and observable result. Include failure behavior and recovery where material.

Use measurable targets for performance, reliability, security, compliance, accessibility, operability, data quality, and auditability. If a target is unknown, record a decision question or explicit assumption rather than inventing precision.

### 8. Classify measurement and tracing

For each material capability or end-to-end journey, select `Basic`, `Outcome`, or `Diagnostic` tracing using [measurement-tracing.md](references/measurement-tracing.md). Do not instrument every screen, endpoint, or control by default.

- `Basic` covers operational failures, errors, latency, and mandatory security or audit evidence.
- `Outcome` adds the minimum evidence needed to assess adoption, completion, abandonment, time to outcome, and other named success or service-experience decisions.
- `Diagnostic` adds step-level or segmented evidence only for high-risk, costly, novel, uncertain, or demonstrably problematic journeys.

Record the tier, rationale, decision enabled, accountable owner, and review point. For Outcome and Diagnostic items, connect expected behavior to events or state transitions, measures and guardrails, baselines or targets, governance constraints, and verification. If nobody can name a decision enabled by a proposed metric, omit it. Prefer journey state transitions over exhaustive click tracking and collect no more personal data than the decision requires.

### 9. Score readiness and check convergence

Calculate the Requirements Readiness Score using [readiness-scoring.md](references/readiness-scoring.md). Report the total score, dimension scores, evidence, critical blockers, and change from the previous assessment. Never increase a score merely because a section contains text; score demonstrated clarity, confirmation, testability, and traceability.

Treat the score as a progress and prioritization signal, not as a substitute for judgment. A high average cannot compensate for an unresolved critical rule, safety concern, regulatory obligation, security boundary, ownership gap, or core acceptance path.

Declare the specification ready for approval only when all non-approval gates pass:

- The Requirements Readiness Score is at least `85/100`.
- The objective, success measures, scope, and exclusions are explicit.
- Every material capability or journey has a justified measurement tier, and every Outcome or Diagnostic item has a decision owner, minimally sufficient evidence, governance, and verification.
- Critical terminology has one agreed meaning per bounded context.
- Major actors, responsibilities, and decision authorities are known.
- Core workflows cover happy, alternate, failure, and recovery paths.
- Material business rules, invariants, state transitions, and data ownership are documented.
- External dependencies and operational ownership are identified.
- Functional and non-functional requirements are testable and traceable.
- No unresolved conflict or open question has unaccepted high impact.
- Remaining assumptions have owners, impacts, and validation plans.
- The designated authority is known and the approval checkpoint is prepared.

Use this three-stage state model:

```text
Draft / Not ready
  when readiness score < 85, a critical blocker exists,
  or any applicable non-approval convergence gate fails

Ready for Approval / Ready
  when readiness score >= 85, no critical blocker exists,
  and every applicable non-approval convergence gate passes,
  but designated-authority approval is pending

Approved / Ready
  only after the designated authority explicitly approves the recorded version
```

`Ready` means the discovery package is ready for its approval checkpoint; it does not authorize implementation. Only `State: Approved` authorizes handoff to planning or implementation. Report the readiness gate and approval gate separately when approval is pending.

If a gate does not apply, mark it not applicable with a reason and normalize the score across applicable dimensions as defined in the scoring reference. If approval must proceed with unresolved risk, record the explicit risk acceptance and approver; do not set `State: Approved` or authorize implementation unless the authority approves the recorded version.

### 10. Present the approval checkpoint

Provide a compact handoff containing:

- what is being specified and why;
- the artifact paths;
- key decisions and scope boundaries;
- unresolved assumptions, risks, and questions;
- readiness score, score trend, largest gaps, and convergence-gate result;
- an explicit request to approve or revise the specification.

Do not silently treat a score, readiness state, or lack of feedback as approval. At the approval checkpoint, use `State: Ready for Approval` and `Exit status: Ready`. After explicit approval, set `State: Approved`, preserve `Exit status: Ready`, record the approved version and decision, and hand off to planning or implementation without embedding implementation tasks into the discovery workflow.

## Change handling

When requirements change, update the domain rule, decision, scenario, and acceptance criteria together. Preserve superseded decisions with their rationale when auditability matters. Report which requirement IDs changed and what downstream plans or implementations may be affected.

## Guardrails

- Do not confuse stakeholder preference with verified business policy.
- Do not copy contradictions from source material into the final spec without surfacing them.
- Do not produce diagrams or taxonomies that have no bearing on a requirement or decision.
- Do not let implementation constraints redefine business intent without an explicit tradeoff decision.
- Do not claim completeness based on document length, number of questions, or elapsed time.
- Do not expose confidential source content beyond what the specification needs.
