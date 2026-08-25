# Requirements Readiness Scoring

Use the Requirements Readiness Score to measure discovery progress, expose weak areas, and support the exit decision. Do not use it to override critical blockers or approval.

## Contents

1. Dimensions and weights
2. Rating scale
3. Calculation
4. Critical blockers
5. Exit rule
6. Scoring procedure
7. Interpretation and reporting

## 1. Dimensions and weights

| Dimension | Weight | Evidence of readiness |
|---|---:|---|
| Objective and outcomes | 10 | Problem, intended value, success measures, measurement tiers, decision ownership, and tradeoffs are explicit |
| Scope and boundaries | 10 | Inclusions, exclusions, interfaces, and change boundary are agreed |
| Stakeholders and authority | 10 | Actors, responsibilities, owners, approvers, and exception authority are known |
| Domain language and model | 15 | Critical terms, contexts, concepts, lifecycles, and ownership are coherent |
| Scenarios, rules, and exceptions | 15 | Primary, alternate, failure, recovery paths, rules, and invariants are covered |
| Functional requirements | 15 | Obligations are complete, atomic, prioritized, traceable, and unambiguous |
| Non-functional requirements | 10 | Material quality attributes have operating conditions and measurable targets |
| Acceptance and verification | 10 | Critical requirements have observable acceptance criteria and verification methods |
| Dependencies, assumptions, and risks | 5 | Dependencies are understood and uncertainty is owned with treatment plans |

Total weight: `100`.

## 2. Rating scale

Use only these ratings unless a more precise value is strongly supported:

| Rating | Meaning |
|---:|---|
| 0.00 | Missing or materially unknown |
| 0.25 | Mentioned, but vague, unsupported, or internally inconsistent |
| 0.50 | Partially defined; important gaps or assumptions remain |
| 0.75 | Substantially defined and supported; minor gaps remain |
| 1.00 | Confirmed, coherent, testable where applicable, and traceable |

Rate the quality of evidence and decisions, not document volume. A polished paragraph with an unresolved owner or rule does not earn full credit.

## 3. Calculation

For each applicable dimension:

```text
dimension points = dimension weight * rating
```

When every dimension applies:

```text
readiness score = sum(dimension points)
```

If a dimension is genuinely not applicable, record the reason and normalize:

```text
readiness score =
  sum(applicable dimension points)
  / sum(applicable dimension weights)
  * 100
```

Round the reported total to the nearest whole number. Preserve the unrounded value when comparing iterations to avoid misleading changes caused by rounding.

## 4. Critical blockers

Flag a blocker when unresolved uncertainty could materially invalidate scope, business correctness, legality, safety, security, data integrity, architectural feasibility, operational ownership, or a core acceptance path.

Examples include:

- disputed or unknown authority for a critical business rule;
- unresolved regulatory, privacy, safety, or security obligation;
- missing owner for a core process, dataset, failure, or exception;
- unknown source of truth for critical data;
- incompatible external contract or unverified feasibility dependency;
- a critical requirement without testable acceptance criteria;
- an important outcome or material-risk journey with no accepted way to evaluate usage or service experience;
- an unaccepted high-impact assumption or conflict.

Link each blocker to a discovery-ledger ID. Do not subtract arbitrary penalty points: keep the score diagnostic and let the blocker fail the exit gate explicitly.

## 5. Exit and state rules

Use three distinct states:

```text
Draft / Not ready
  if score < 85, any critical blocker exists,
  or an applicable non-approval convergence gate fails

Ready for Approval / Ready
  if score >= 85, critical blocker count = 0,
  and all applicable non-approval convergence gates pass,
  while designated-authority approval is pending

Approved / Ready
  only when the designated authority explicitly approves the recorded version
```

A score below `85` cannot pass through risk acceptance. A score at or above `85` with a blocker or failed non-approval gate remains `Draft / Not ready`. `Ready` means ready for approval, not authorized for implementation. Only `Approved / Ready` authorizes the implementation handoff. The authority may approve with explicitly accepted risks, but the approval record must identify those risks and the approved version.

## 6. Scoring procedure

1. Score after the initial discovery frame to establish a baseline.
2. Re-score only after material evidence, decisions, or requirements change.
3. Cite artifact sections, evidence sources, decision IDs, requirement IDs, or ledger IDs for each rating.
4. Explain every rating increase or decrease since the previous assessment.
5. Use the lowest-scoring high-weight dimension and critical blockers to prioritize subsequent discovery.
6. Ask for review when a rating depends on stakeholder judgment rather than discoverable evidence.
7. Re-score after material scope changes; do not carry forward ratings blindly.

Do not optimize the conversation to inflate the score. Optimize it to reduce consequential uncertainty.

## 7. Interpretation and reporting

| Score | Interpretation | Normal action |
|---:|---|---|
| 0–39 | Early discovery | Establish outcomes, scope, actors, and evidence sources |
| 40–59 | Requirements emerging | Resolve domain and workflow gaps |
| 60–74 | Reviewable | Complete rules, exceptions, NFRs, and traceability |
| 75–84 | Planning candidate | Close remaining readiness gaps; do not exit discovery |
| 85–100 | Threshold met | If non-approval gates pass, set `Ready for Approval / Ready`; obtain explicit approval before implementation |

Always report:

- current total and previous total;
- per-dimension rating, points, and evidence;
- critical blocker IDs;
- largest readiness gaps;
- recommended next discovery action;
- readiness-gate result, approval-gate result, and final implementation-authorization result.
