# Specification Artifact Templates

Adapt these templates to the discovery boundary. Omit irrelevant sections and state why a material gate is not applicable.

## Contents

1. Single-file specification
2. Complex-domain package
3. Discovery ledger
4. Requirement and acceptance format
5. Traceability
6. Measurement and service experience
7. Readiness assessment
8. Approval record

## 1. Single-file specification

```markdown
# Specification: <name>

## Status
- State: Draft | Ready for Approval | Approved | Superseded
- Owner:
- Approver:
- Last updated:
- Requirements readiness: <score>/100
- Exit status: Not ready | Ready

## Executive summary
<Problem, intended outcome, and proposed capability in a few paragraphs.>

## Outcomes and success measures
| ID | Outcome | Measure | Target |
|---|---|---|---|

## Measurement and service experience
### Tracing classification
| Capability/journey | Tier | Rationale | Decision enabled | Owner | Review point |
|---|---|---|---|---|---|

### Measurement contract
| Trace ID | Requirement/journey | Expected behavior or outcome | Evidence/event | Measure and guardrail | Baseline/target | Owner | Decision |
|---|---|---|---|---|---|---|---|

### Telemetry governance and verification
<Data minimization, privacy, consent, access, retention, deletion, quality, and instrumentation acceptance.>

## Scope
### In scope
### Out of scope

## Stakeholders and actors
| Actor | Goal | Responsibility | Authority |
|---|---|---|---|

## Domain model
### Key terms
### Concepts and relationships
### Rules and invariants
### States and transitions

## Scenarios
### Primary flow
### Alternate flows
### Failure and recovery flows

## Functional requirements
### FR-001: <short name>
- Rationale/source:
- Statement:
- Preconditions:
- Result:
- Acceptance criteria:
- Verification:

## Non-functional requirements
### NFR-001: <quality attribute>
- Rationale/source:
- Measurable target:
- Operating conditions:
- Verification:

## Data and integrations
## Security, privacy, and compliance
## Operational model
## Dependencies and constraints
## Assumptions, risks, and open questions
## Traceability
## Requirements readiness
## Approval
```

## 2. Complex-domain package

Use `SPEC.md` as the authoritative index and requirements contract.

### `SPEC.md`

Include status, executive summary, outcomes, scope, requirement catalogue, non-functional requirements, measurement and service-experience classification, dependencies, traceability, readiness assessment, unresolved high-impact items, and approval. Link to supporting files by relative path.

### `DOMAIN.md`

Include business capabilities, bounded contexts, concept relationships, ownership, commands, events, rules, invariants, and lifecycle models. Clearly separate current-state observations from desired-state decisions.

### `GLOSSARY.md`

```markdown
| Term | Definition | Context | Examples | Counterexamples | Status/owner |
|---|---|---|---|---|---|
```

### `SCENARIOS.md`

```markdown
## SCN-001: <scenario name>
- Outcome:
- Actors:
- Trigger:
- Preconditions:
- Main flow:
- Alternate flows:
- Failure and recovery:
- Postconditions:
- Related rules and requirements:
```

### `DECISIONS.md`

```markdown
## DEC-001: <decision>
- Date:
- Status: Proposed | Accepted | Superseded
- Owner/approver:
- Context:
- Options considered:
- Decision and rationale:
- Consequences:
- Supersedes/superseded by:
```

### `DISCOVERY-LEDGER.md`

Use the ledger format below. Keep resolved items for provenance when they affected a decision or requirement.

## 3. Discovery ledger

```markdown
| ID | Status | Statement | Source/owner | Confidence | Impact | Next action | Related IDs |
|---|---|---|---|---|---|---|---|
| D-001 | Assumption | ... | ... | Medium | High | Validate with ... | FR-003 |
```

Allowed statuses: Confirmed, Assumption, Hypothesis, Conflict, Open question, Risk, and Out of scope.

## 4. Requirement and acceptance format

Prefer requirements with one observable obligation:

```markdown
### FR-<number>: <name>
- Source: <outcome, rule, scenario, evidence, or decision IDs>
- Statement: When <trigger/condition>, the <system/actor> shall <observable behavior>.
- Business result: <why this matters>
- Acceptance criteria:
  - Given <context>, when <event>, then <observable result>.
- Failure behavior: <rejection, retry, compensation, or recovery>
- Verification: <test, inspection, analysis, demonstration, or monitoring>
```

Use `NFR` IDs for measurable quality requirements and `BR` IDs for domain rules. Avoid combining several independently testable obligations under one ID.

## 5. Traceability

```markdown
| Requirement | Outcome/rule | Scenario | Decision/evidence | Acceptance/verification | Status |
|---|---|---|---|---|---|
```

Every high-priority requirement must trace upward to a justified need and downward to an acceptance and verification method. Orphan requirements require removal or explicit justification.

## 6. Measurement and service experience

Use [measurement-tracing.md](measurement-tracing.md) to classify every material capability or journey as `Basic`, `Outcome`, or `Diagnostic`. Basic is the minimum operational-observability tier, not an absence of monitoring.

```markdown
## Measurement and service experience

### Tracing classification
| Capability/journey | Tier | Rationale | Decision enabled | Owner | Review point |
|---|---|---|---|---|---|

### Measurement contract
| Trace ID | Requirement/journey | Expected behavior or outcome | Evidence/event | Measure and guardrail | Baseline/target | Owner | Decision |
|---|---|---|---|---|---|---|---|

### Telemetry governance and verification
- Data minimization and purpose:
- Privacy, consent, access, retention, and deletion:
- Missing, duplicate, late, retry, test, and partial data treatment:
- Instrumentation acceptance and data-quality verification:
```

For a material Basic item, preserve the classification and rationale but omit the detailed measurement row when no product or service decision needs it. For Outcome and Diagnostic items, connect stable `MT-*` IDs to outcomes, scenarios, requirements, acceptance criteria, and verification. Keep vendor-specific event payloads or dashboard layouts in linked implementation artifacts when needed.

## 7. Readiness assessment

Follow [readiness-scoring.md](readiness-scoring.md) and include:

```markdown
## Requirements readiness

- Score: <number>/100
- Previous score: <number>/100
- Change: <signed number>
- Assessment date:
- Exit threshold: 85/100
- Critical blockers: <None or ledger IDs>
- Readiness gate result: Pass | Fail
- Approval gate result: Pass | Fail
- Implementation authorization: Authorized | Not authorized

| Dimension | Weight | Rating | Points | Evidence and gaps |
|---|---:|---:|---:|---|
| Objective and outcomes | 10 | 0.00–1.00 | ... | ... |
| Scope and boundaries | 10 | 0.00–1.00 | ... | ... |
| Stakeholders and authority | 10 | 0.00–1.00 | ... | ... |
| Domain language and model | 15 | 0.00–1.00 | ... | ... |
| Scenarios, rules, and exceptions | 15 | 0.00–1.00 | ... | ... |
| Functional requirements | 15 | 0.00–1.00 | ... | ... |
| Non-functional requirements | 10 | 0.00–1.00 | ... | ... |
| Acceptance and verification | 10 | 0.00–1.00 | ... | ... |
| Dependencies, assumptions, and risks | 5 | 0.00–1.00 | ... | ... |

### Score history

| Date/iteration | Score | Change | Main reason | Blocking IDs |
|---|---:|---:|---|---|
```

Do not report only the total. Keep the dimension evidence and blocker IDs reviewable.

## 8. Approval record

```markdown
## Approval

- Decision: Pending | Approved | Approved with accepted risks | Revision required
- Approver:
- Date:
- Accepted assumptions and risks:
- Remaining non-blocking questions:
- Notes:
```

Approval applies to the recorded version. Subsequent material changes return the specification to `Draft / Not ready` until the gates are recalculated.

Use `Draft / Not ready` until the score threshold, blocker check, and all non-approval gates pass. Then use `Ready for Approval / Ready` while approval is pending. Use `Approved / Ready` only after explicit designated-authority approval; `Ready` alone never authorizes implementation.
