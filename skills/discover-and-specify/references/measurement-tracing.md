# Product Usage and Service Experience Tracing

Use this guidance to decide which capabilities need product-usage or service-experience tracing and to define the minimum useful measurement contract. Classify at the capability or end-to-end journey level, not for every screen, endpoint, or control.

## Core boundary

Every production capability needs basic operational observability sufficient to detect failures and support recovery. Deeper product tracing is selective: collect it only when it supports a named outcome, risk control, or decision.

| Tier | Use when | Typical evidence |
|---|---|---|
| Basic | No independent product or service decision depends on detailed usage | Failures, errors, latency, and required security or audit events |
| Outcome | The capability contributes to a user or business outcome | Adoption, completion, abandonment, time to outcome, and outcome state transitions |
| Diagnostic | The journey is high-risk, costly, novel, uncertain, or has a demonstrated experience problem | Step-level funnel, reason codes, meaningful segments, recovery behavior, and targeted feedback |

Basic does not mean unobservable. It means that operational health is traced without collecting detailed behavioral data that nobody has committed to use.

## Select the tier

Consider these questions for each material capability or journey:

1. Does it directly support a stated user, service, or business outcome?
2. Will an accountable owner make a named decision from the evidence?
3. Is it part of a critical end-to-end journey?
4. Could failure cause legal, financial, security, safety, privacy, or material user harm?
5. Does it introduce a new workflow or meaningful behavior change?
6. Is adoption, usability, demand, or operational feasibility uncertain?
7. Is it expensive to build, operate, support, or reverse?
8. Does it replace an existing process whose improvement must be demonstrated?
9. Could poor performance create significant abandonment, complaints, or support demand?
10. Is evidence required for an experiment, rollout, audit, policy review, or investment decision?

Use judgment rather than treating the answers as a mechanical score:

- Choose **Basic** when none applies and no named decision requires detailed evidence.
- Choose **Outcome** when one or two apply and journey-level results are sufficient.
- Choose **Diagnostic** when several apply, uncertainty requires step-level diagnosis, or a material risk demands stronger evidence.
- A material compliance, safety, security, or privacy concern normally justifies Diagnostic tracing, subject to data-minimization constraints.

If no one can name the decision that a proposed metric enables, omit the metric. For a material capability classified as Basic, record the rationale so the exclusion is deliberate and reviewable.

## Define the measurement contract

For Outcome and Diagnostic tracing, specify:

- the expected behavior or service outcome;
- the decision the evidence enables and its accountable owner;
- the minimum events or state transitions that demonstrate the behavior;
- metric formula, population, exclusions, time window, and meaningful segments;
- baseline, target, guardrail, or a decision-owned plan for establishing them;
- service-experience signals such as completion time, failure, recovery, accessibility, complaints, support demand, or satisfaction when material;
- collection, reporting, and review cadence;
- privacy, consent, access, retention, residency, and deletion constraints;
- instrumentation acceptance criteria and verification method;
- treatment of missing, duplicated, late, retried, test, and partial data when it could change interpretation.

Prefer business state transitions over exhaustive interaction logging. For example, trace `Request started -> Submitted -> Decision recorded -> User notified` before instrumenting every click in the journey.

Keep the specification product- and vendor-neutral unless a specific analytics technology is a confirmed constraint. Detailed event payload schemas and dashboard layouts may live in linked implementation artifacts, but the measurement purpose, semantic contract, ownership, governance, and verification remain in the specification.

## Artifact format

Record classification for every material capability or journey:

```markdown
| Capability/journey | Tier | Rationale | Decision enabled | Owner | Review point |
|---|---|---|---|---|---|
```

For Outcome and Diagnostic items, add traceability:

```markdown
| Trace ID | Requirement/journey | Expected behavior or outcome | Evidence/event | Measure and guardrail | Baseline/target | Owner | Decision |
|---|---|---|---|---|---|---|---|
```

Use stable trace IDs such as `MT-001`. Connect them to outcome, scenario, requirement, and verification IDs. Avoid metrics that measure activity without establishing value, such as page views or logins with no decision context.

## Readiness checks

Measurement is ready when:

- every material capability or journey has a justified tier;
- every Outcome or Diagnostic item names the decision and accountable owner;
- required evidence is minimally sufficient and semantically defined;
- success, service-experience, and guardrail measures are testable where applicable;
- privacy and retention constraints cover the proposed telemetry;
- instrumentation acceptance and data-quality verification are traceable;
- unknown baselines or targets have an explicit owner and resolution point.

Do not block readiness on detailed product telemetry for a justified Basic item. Do block readiness when an important outcome or risk cannot be evaluated and no accepted measurement plan exists.
