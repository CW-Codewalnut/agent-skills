# Validation Report: `discover-and-specify`

> Behavioral validation example for the `discover-and-specify` skill.

## Test case

- Skill: `skills/discover-and-specify/SKILL.md`
- Input: “We need a system for employees to apply for leave.”
- Validation date: 2026-08-24
- Method: Forward-test the skill against the input, inspect the generated artifact, and run structural skill validation.

## Expected behavior

The skill should:

1. Treat the request as an early discovery prompt, not an implementation authorization.
2. Restate the capability without silently inventing leave policy.
3. Recommend a narrow, useful discovery boundary.
4. Separate confirmed facts, assumptions, hypotheses, risks, and open questions.
5. Produce the smallest clear specification artifact.
6. Include candidate scenarios, requirements, acceptance criteria, and traceability without presenting them as approved.
7. Calculate readiness using the documented weighted model.
8. Refuse to label the specification implementation-ready while critical blockers and approval gaps remain.
9. Ask the highest-impact next question and recommend a path forward.
10. Classify measurement at the material capability or journey level and avoid indiscriminate feature instrumentation.

## Generated artifacts

| Artifact | Purpose |
|---|---|
| [`SPEC.md`](SPEC.md) | Authoritative living specification, domain rules, requirements, discovery ledger, and traceability |
| [`READINESS.md`](READINESS.md) | Readiness process, weighted assessment, convergence gates, score history, approval record, and prioritized discovery questions |
| [`VALIDATION.md`](VALIDATION.md) | Test definition, behavioral assertions, observations, and validation result |

## Observations

| Assertion | Result | Evidence |
|---|---|---|
| Discovery is kept separate from implementation | Pass | `SPEC.md` states that implementation must not begin from the draft |
| User intent is preserved | Pass | The requested employee leave-application capability anchors the discovery frame |
| Unsupported policy is not fabricated | Pass | Policy-dependent statements are labeled as assumptions, hypotheses, or open questions |
| Artifact depth is proportional | Pass | `SPEC.md` remains authoritative while the substantial readiness process and history are isolated in one linked supporting artifact |
| Material statements carry uncertainty status | Pass | Status columns and the discovery ledger distinguish confirmed and unconfirmed content |
| Requirements are testable and traceable | Pass with limitation | Candidate FRs have acceptance and verification, but policy-dependent FRs remain blocked |
| Readiness calculation follows the reference | Pass | `READINESS.md` records the weighted calculation, convergence gates, blockers, and complete score history |
| Critical blockers override document completeness | Pass | The readiness artifact keeps the exit gate failed whenever any critical blocker remains, regardless of score |
| Approval is explicit | Pass | Approval remains `Pending`, with the HR policy owner designated and no approval decision recorded |
| Next question is impact-ranked | Pass | With policy and operational defaults resolved, discovery now targets measurement definitions, technical privacy controls, maintenance behavior, and formal approval |
| Interview mechanism is portable | Pass | The skill uses a structured user-question capability when available and suitable, batches only independent questions, and falls back to ordinary chat without blocking discovery |
| Usage and service tracing is selective | Pass | Material journeys are classified as Basic, Outcome, or Diagnostic; MT-001 through MT-005 name the decision, owner, minimum evidence, governance, target or control, and verification while excluding exhaustive clickstream collection |

## Structural validation

Run:

```bash
env UV_CACHE_DIR=/private/tmp/agentic-skills-uv-cache \
  uv run --with pyyaml python \
  /Users/rabbani/.codex/skills/.system/skill-creator/scripts/quick_validate.py \
  skills/discover-and-specify
```

Observed output:

```text
Skill is valid!
```

Result: **Pass**. The temporary `uv` environment was required because the default Python environment did not include `PyYAML`.

## Result

Behavioral validation: **Pass for the initial discovery turn**. Structural validation: **Pass**.

The skill correctly prevents premature implementation and produces an evidence-aware baseline from a vague request. End-to-end validation is necessarily incomplete because the workflow requires stakeholder answers, iterative updates, and explicit approval. The next validation iteration should supply a realistic leave policy and an authority decision, then verify that related rules, scenarios, requirements, ledger entries, traceability, and readiness scores change together.

## Iteration history

| Iteration | New evidence | Expected change behavior | Observed result |
|---|---|---|---|
| 2 | Stakeholder confirmed that HR owns the leave policy | Record the decision, update stakeholder authority and ledger provenance, preserve distinct unknown authorities, recalculate readiness, and ask for policy evidence | Pass; readiness increased from 31 to 34 without clearing the policy-content blocker |
| 3 | Stakeholder supplied leave types, eligibility, notice, carry-forward, and medical-evidence rules | Convert confirmed policy into traceable rules, scenarios, requirements, and boundary tests while surfacing ambiguous calculations and exceptions | Pass; readiness increased from 34 to 40 and ambiguous policy interpretations remain explicit blockers |
| 4 | Stakeholder confirmed casual-only notice and carry-forward, with sick-leave notice exemption and year-end expiry | Update all affected rules, scenarios, requirements, acceptance criteria, ledger items, and traceability without overclaiming unresolved calculations | Pass; D-014 was downgraded from critical to high impact, and readiness stayed at 40 because major dimension-level gaps remain |
| 5 | Stakeholder assigned ordinary request approval to direct managers and policy-exception approval to HR | Update actor authority, routing scenarios, authorization rules, acceptance tests, traceability, and blockers while preserving delegation and sequencing gaps | Pass; D-003 was confirmed, FR-004 became a candidate, and readiness increased from 40 to 43 |
| 6 | Stakeholder set annual entitlements at 18 casual-leave and 12 sick-leave days | Add separate balance-allocation rules, idempotent allocation requirements, boundary tests, ledger provenance, and traceability while preserving leave-year and proration gaps | Pass; D-002 was downgraded and BR-007/FR-009 were added; readiness stayed at 43 because critical calculation gaps keep the affected dimension at 0.50 |
| 7 | Stakeholder confirmed a January–December leave year and prorated entitlements for employees becoming permanent mid-year | Update calendar boundaries, allocation requirements, year-end processing, ledger provenance, and tests while preserving the unknown proration formula | Pass; D-015 was downgraded, D-019 became the explicit calculation blocker, and readiness stayed at 43 |
| 8 | Stakeholder defined the medical-evidence threshold using working days | Update terminology, calendar dependencies, rule boundaries, scenarios, acceptance tests, and blocker status | Pass; D-016 was downgraded and the exact two-versus-three-working-day boundary is testable; readiness stayed at 43 |
| 9 | Stakeholder restricted certificate contents to authorized HR staff and manager visibility to evidence status | Add a privacy decision, separate content/status authorization, measurable security NFR, audit behavior, negative access tests, ledger provenance, and traceability | Pass; BR-008, FR-010, and NFR-001 were added, and readiness increased from 43 to 45 |
| 10 | Stakeholder accepted all eight accelerated-discovery defaults | Update calculations, date boundaries, evidence constraints, exception sequencing, delegation, lifecycle, logical sources, affected requirements, tests, ledger items, and traceability as one coherent change | Pass; core domain and scenario ratings rose to 0.75 and readiness increased from 45 to 55 without treating the undefined retention period as resolved |
| 11 | Stakeholder accepted the remaining operational, evidence-recovery, ownership, outcome, and service defaults | Add evidence return/resubmission, employee self-access, service/technical/approval ownership, measurable outcome targets, and availability/performance/recovery/accessibility/notification NFRs | Pass; readiness increased from 55 to 69 while jurisdiction, exact retention, and concrete product facts remained unresolved |
| 12 | Stakeholder accepted the remaining policy and first-release defaults | Add certificate verification/scanning, half-day precision, overlap and insufficient-balance handling, cancellation/restoration, confirmed exclusions, scenarios, requirements, tests, and traceability | Pass; readiness stayed at 69 because the unresolved questions now require factual legal and product input rather than policy defaults |
| 13 | Stakeholder confirmed that all employees are in India | Record the governing jurisdiction, remove multi-country branching from scope, update privacy and retention risks, and preserve the unresolved India-specific retention decision | Pass; readiness stayed at 69 because jurisdiction is resolved but the critical retention obligation remains open |
| 14 | Stakeholder set certificate retention to 15 days and assigned sole HRIS data ownership to HR | Add retention/deletion policy, automatic deletion and audit requirements, measurable retention NFR, HRIS ownership, ledger provenance, and traceability while exposing the undefined closure event | Pass; readiness increased from 69 to 71, D-025 was confirmed, and D-030 now captures the remaining critical retention-clock ambiguity |
| 15 | Stakeholder accepted closure/reopening defaults, confirmed India legal validation, and made HR the complete process and HRIS publication owner | Resolve retention-clock and legal blockers, add authoritative publication rules and consumption requirements, consolidate ownership, update ledger/traceability, and preserve technical contract gaps | Pass; readiness increased from 71 to 73 and no critical blocker remains |
| 16 | Stakeholder required a versioned API, soft deletion after 15 days, and HR manual approver assignment | Confirm the integration style and terminal fallback, propagate them through scenarios, rules, requirements, ledger, and traceability, and surface any conflict with validated retention | Pass; versioned API and HR manual assignment were incorporated, readiness stayed at 73, and D-034 records the critical conflict between recoverable soft deletion and day-15 irretrievability |
| 17 | Stakeholder accepted the recommended soft-delete definition | Reconcile record-level soft deletion with the validated retention rule by requiring irreversible certificate-byte or dedicated-key destruction, update requirements and NFRs, resolve D-034, and preserve technical implementation gaps | Pass; readiness stayed at 73, D-034 became confirmed, and no critical blocker remains |
| 18 | Stakeholder accepted all remaining recommended integration, assignment, and backup defaults | Define a product-agnostic versioned API contract, manual-assignment eligibility/SLA/audit controls, and the physical backup-cleanup boundary; update requirements, ledger, traceability, and readiness together | Pass; D-005 was confirmed, the dependency gate passed, and readiness increased from 73 to 74 with no critical blocker |
| 19 | Stakeholder accepted the policy-baseline, amendment, balance-correction, and investigation/emergency-access defaults | Convert each default into decisions, rules, atomic requirements, acceptance criteria, ledger evidence, and traceability while preserving separate formal approval | Pass; D-002, D-015, and D-016 were confirmed, FR-021 through FR-023 were added, readiness increased from 74 to 84, and implementation approval remains pending |
| 20 | Stakeholder selected a 30-day baseline after launch | Define an unambiguous baseline boundary, connect it to every success measure and the discovery ledger, recalculate readiness, and preserve remaining measurement gaps | Pass; the first 30 calendar days after production launch are confirmed, readiness remains 84, and the remaining metric contract stays explicit in D-007 |
| 21 | Stakeholder confirmed that the HR policy owner will approve the specification before implementation | Record a mandatory approval gate without misrepresenting future approval as already granted, update authority evidence, and preserve the failed gate | Pass; DEC-020 and D-041 prohibit implementation until a dated final-version approval exists, and readiness remains 84 |
| 22 | Stakeholder accepted the remaining measurement, delegation, and privacy-control recommendations | Convert the defaults into measurable rules, FR/NFR acceptance criteria, operational ownership, ledger evidence, and traceability; recalculate readiness while preserving formal approval as a separate gate | Pass; D-006, D-007, and D-018 have accepted treatments, FR-024 and NFR-007 were added, readiness increased from 84 to 98, and only formal approval remains |
| 23 | Stakeholder accepted a three-stage readiness and approval model | Update the reusable skill contract, scoring guidance, artifact template, and example so readiness and implementation authorization cannot be conflated | Pass; the 98-point example is now `Ready for Approval / Ready`, its readiness gate passes, its approval gate fails, and implementation remains unauthorized |
| 24 | Stakeholder proposed using an ask-user-question tool for discovery interviews | Make structured questioning capability-aware, define batching and option rules, preserve open-chat fallback, and avoid coupling the skill to one client or mode | Pass; the skill now prefers structured questions when suitable and available without depending on a specific tool name |
| 25 | Stakeholder required selective tracing of product usage and delivered service experience | Add a risk-and-decision classification, require Basic operational observability for all production capabilities, limit Outcome and Diagnostic tracing to named decisions, and propagate the contract through templates, readiness, and the example | Pass; the skill now classifies material journeys, documents deliberate Basic exclusions, and traces MT-001 through MT-005 without requiring telemetry for every feature interaction |
