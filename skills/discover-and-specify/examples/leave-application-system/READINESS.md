# Requirements Readiness: Employee Leave Application System

> Example readiness artifact for the `discover-and-specify` skill.

- Specification: [`SPEC.md`](SPEC.md)
- Current score: 98/100
- Previous score: 98/100
- Change: +0
- Assessment date: 2026-08-25
- Exit threshold: 85/100
- Critical blockers: None
- Largest readiness gaps: formal HR approval; product-specific verification of accepted technical controls
- Recommended next discovery action: obtain the HR policy owner’s explicit dated approval of this final version and its accepted residual implementation risks
- Readiness gate result: Pass
- Approval gate result: Fail
- Implementation authorization: Not authorized

## Assessment process

1. Rate each applicable dimension using `0.00`, `0.25`, `0.50`, `0.75`, or `1.00` based on confirmed, testable, and traceable evidence rather than document volume.
2. Calculate each dimension as `weight × rating` and sum the points. Normalize only when a dimension is genuinely not applicable.
3. Round the reported total to the nearest whole number while preserving the unrounded value for iteration comparisons.
4. Track critical blockers separately; do not hide them by subtracting arbitrary score penalties.
5. Recalculate only after material evidence, decisions, requirements, or scope changes.
6. Use the largest high-weight gap and critical blockers to prioritize the next discovery questions.

The specification is implementation-ready only when the score is at least 85, no critical blocker remains, every applicable convergence gate passes, and the designated authority explicitly approves the specification.

## Current assessment

| Dimension | Weight | Rating | Points | Evidence and gaps |
|---|---:|---:|---:|---|
| Objective and outcomes | 10 | 1.00 | 10.0 | Every material journey has a justified Basic, Outcome, or Diagnostic tier; adoption, visibility, decision-time, routing, privacy-control, and integration measures have named decisions, owners, evidence, governance, and verification |
| Scope and boundaries | 10 | 1.00 | 10.0 | Employee category, leave types, calculations, evidence, lifecycle, amendments, investigations, approval sequence, product-agnostic integration boundary, and first-release exclusions are agreed |
| Stakeholders and authority | 10 | 1.00 | 10.0 | Policy, decision, delegation, assignment, measurement, privacy review, storage/key operation, service, technical, and approval ownership are confirmed |
| Domain language and model | 15 | 1.00 | 15.0 | Authoritative terms, half-day balances, immutable adjustments, calendar, lifecycle, amendments, authority, evidence states, overlap, cancellation, and source contracts are coherent |
| Scenarios, rules, and exceptions | 15 | 1.00 | 15.0 | Core, exception, delegation, assignment, amendment, correction, investigation, evidence recovery, conflict, cancellation, and retention behavior are defined; only operational maintenance details remain |
| Functional requirements | 15 | 1.00 | 15.0 | FR-001 through FR-024 atomically cover core, exception, recovery, amendment, adjustment, investigation, integration, reassignment, and erasure behavior |
| Non-functional requirements | 10 | 0.75 | 7.5 | Security, retention/closure, availability, responsiveness, recovery, accessibility, and notification targets are measurable; technical key erasure, backups, scale, maintenance, and delivery details remain |
| Acceptance and verification | 10 | 1.00 | 10.0 | Requirements and NFRs include positive, negative, boundary, security, state, timing, idempotency, reconciliation, monitoring, and recovery verification |
| Dependencies, assumptions, and risks | 5 | 1.00 | 5.0 | India, HR ownership, HRIS sources, versioned API contract, publication responsibility, integration-failure ownership, retention, and backup-cleanup boundary are identified; residual technical risks have owners and next actions |

Unrounded total: 97.50.

## Convergence gates

| Gate | Result | Evidence |
|---|---|---|
| Score is at least 85/100 | Pass | 98/100 |
| Objective, measures, scope, and exclusions are explicit and agreed | Pass | Targets, baseline, formulas, cadence, selective tracing tiers, decision ownership, telemetry governance, exclusions, scope, and first-release boundaries are confirmed |
| Measurement depth is justified and decision-linked | Pass | Material journeys are classified as Basic, Outcome, or Diagnostic; deeper tracing is limited to MT-001 through MT-005, with owners, decisions, minimal evidence, privacy controls, and verification |
| Critical terminology has an agreed meaning | Pass | DEC-018 makes this specification the authoritative structured baseline and D-002/D-016 are confirmed |
| Actors, responsibilities, and authorities are known | Pass | HR, managers, employees, IT, balance administrators, evidence investigators, privacy owner, and fallback assignees have defined authority |
| Core happy, alternate, failure, and recovery workflows are covered | Pass | Submission, decision, exception, delegation, assignment, amendment, evidence correction/investigation, year-end, balance correction, conflict, cancellation, and retention paths are covered |
| Material rules, invariants, transitions, and ownership are documented | Pass | Policy, calculation, lifecycle, amendment, authority, adjustment, evidence, deletion, integration, and ownership rules are documented and traceable |
| Dependencies and operational ownership are identified | Pass | HR owns policy/source data and corrections; IT owns the product-agnostic API integration and failures; retention and backup responsibilities are bounded |
| Requirements and NFRs are testable and traceable | Pass | FR-001 through FR-024 and measurable NFRs include positive, negative, boundary, authorization, state, idempotency, audit, recovery, and monitoring verification |
| No unaccepted high-impact uncertainty remains | Pass | D-006 has an accepted, owned, testable control treatment; remaining product-specific configuration is implementation verification rather than requirements uncertainty |
| Designated authority approved the specification | Fail | HR policy owner is the confirmed mandatory pre-implementation approver but has not yet approved the final version |

## Score history

| Date/iteration | Score | Change | Main reason | Blocking IDs |
|---|---:|---:|---|---|
| 2026-08-24 / Baseline | 31 | N/A | Initial discovery frame from one-line request | D-002, D-003, D-006, D-008 |
| 2026-08-24 / Iteration 2 | 34 | +3 | HR confirmed as the authoritative leave-policy owner | D-002, D-003, D-006, D-008 |
| 2026-08-24 / Iteration 3 | 40 | +6 | Leave types, eligibility, notice, carry-forward, and medical-evidence rules confirmed in principle | D-002, D-003, D-006, D-008, D-014, D-015, D-016 |
| 2026-08-24 / Iteration 4 | 40 | +0 | Casual-only notice and carry-forward plus sick-leave expiry confirmed; major scoring dimensions still have important gaps | D-002, D-003, D-006, D-008, D-015, D-016 |
| 2026-08-24 / Iteration 5 | 43 | +3 | Direct-manager approval and HR exception authority confirmed | D-002, D-006, D-008, D-015, D-016 |
| 2026-08-24 / Iteration 6 | 43 | +0 | Annual entitlements confirmed and D-002 downgraded; critical calculation gaps keep dimension ratings unchanged | D-006, D-008, D-015, D-016 |
| 2026-08-24 / Iteration 7 | 43 | +0 | Calendar leave year and mid-year proration principle confirmed; exact proration and evidence calculations remain critical | D-006, D-008, D-016, D-019 |
| 2026-08-24 / Iteration 8 | 43 | +0 | Working-day basis for medical evidence confirmed and D-016 downgraded; privacy and proration blockers remain | D-006, D-008, D-019 |
| 2026-08-24 / Iteration 9 | 45 | +2 | HR-only certificate content and manager status-only access confirmed; first measurable security NFR added | D-006, D-008, D-019 |
| 2026-08-24 / Iteration 10 | 55 | +10 | Eight recommended defaults accepted, resolving calculations, notice, evidence constraints, sequencing, delegation, lifecycle, and logical sources | D-006, D-008, D-025 |
| 2026-08-24 / Iteration 11 | 69 | +14 | Evidence recovery, employee self-access, operational ownership, success measures, and primary service targets accepted | D-006, D-025 |
| 2026-08-24 / Iteration 12 | 69 | +0 | Verification, scanning, half days, conflict handling, cancellation, and first-release exclusions confirmed; factual blockers keep ratings unchanged | D-006, D-025 |
| 2026-08-25 / Iteration 13 | 69 | +0 | India confirmed as the sole governing jurisdiction; exact India-specific retention and privacy obligations remain critical | D-006, D-025 |
| 2026-08-25 / Iteration 14 | 71 | +2 | Fifteen-day post-closure certificate retention and HR ownership of HRIS confirmed; closure semantics and legal validation remain critical | D-006, D-030 |
| 2026-08-25 / Iteration 15 | 73 | +2 | Closure/reopening and India legal validation confirmed; HR owns and publishes policy/calendar through HRIS; no critical blocker remains | None |
| 2026-08-25 / Iteration 16 | 73 | +0 | Versioned HRIS API and terminal HR approver assignment confirmed; proposed soft deletion conflicts with validated irreversible deletion | D-034 |
| 2026-08-25 / Iteration 17 | 73 | +0 | Soft deletion defined as retaining non-medical metadata while irretrievably destroying certificate bytes or their dedicated key; D-034 resolved | None |
| 2026-08-25 / Iteration 18 | 74 | +1 | Product-agnostic API contract, manual-assignment controls, and 30-day physical backup-cleanup window accepted; dependency gate passed | None |
| 2026-08-25 / Iteration 19 | 84 | +10 | Structured HR policy baseline, material-amendment restart, immutable balance adjustment, and restricted investigation/emergency-access defaults accepted | None |
| 2026-08-25 / Iteration 20 | 84 | +0 | First 30 calendar days after production launch confirmed as the success-measure baseline; remaining metric contract keeps the dimension rating unchanged | None |
| 2026-08-25 / Iteration 21 | 84 | +0 | HR policy owner confirmed as the mandatory pre-implementation approver; approval is not yet granted | None |
| 2026-08-25 / Iteration 22 | 98 | +14 | Measurement contract, delegation synchronization, and medical-content technical controls accepted; only formal approval gate remains | None |
| 2026-08-25 / Iteration 23 | 98 | +0 | Three-stage state model adopted; non-approval gates move the specification to `Ready for Approval / Ready` without authorizing implementation | None |
| 2026-08-25 / Iteration 25 | 98 | +0 | Selective product-usage and service-experience tracing was classified across material journeys and linked to existing decisions, controls, owners, and verification without adding unsupported outcome targets | None |

## Approval

- Decision: Pending
- Approver: HR policy owner
- Date: Not approved
- Accepted assumptions and risks: D-004 draft-saving assumption; D-006 product-specific privacy-control implementation risk subject to pre-production verification
- Remaining non-blocking questions and risks: None at the requirements level; formal approval remains outstanding
- Notes: The score exceeds 85 and all non-approval convergence gates pass, but implementation remains prohibited until the HR policy owner formally approves this final version.

## Next discovery questions

1. Does the HR policy owner formally approve this final specification for implementation, including accepted risks D-004 and D-006?
   - Required approval record: decision, approver identity or role, approval date, final specification version or commit, and accepted residual risks.
