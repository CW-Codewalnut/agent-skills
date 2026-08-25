# Domain Discovery Lenses

Use only the lenses relevant to the discovery boundary. The goal is decision-quality understanding, not completion of every checklist item.

## Contents

1. Outcomes and capabilities
2. Language and context
3. People and authority
4. Process and scenarios
5. Rules and lifecycle
6. Information and data
7. Systems and integrations
8. Quality attributes and operations
9. Measurement and service experience
10. Discovery techniques
11. Warning signs

## 1. Outcomes and capabilities

Discover:

- the business outcome and how it is measured;
- the customer or operational value created;
- capabilities required to produce that value;
- current pain, workaround, delay, cost, or risk;
- scope boundaries and adjacent capabilities;
- incentives that could make stated and actual behavior differ.

Useful prompts:

- What observable condition should improve?
- Who receives value, and who bears the cost or risk?
- What would still be missing if the requested feature were delivered exactly as stated?
- Which outcome must not be degraded?

## 2. Language and context

Identify nouns and verbs used by domain participants. For each critical term, capture definition, examples, counterexamples, owner, lifecycle relevance, and bounded context.

Look for:

- synonyms that conceal the same concept;
- identical words with different meanings;
- technical names mistaken for business concepts;
- status labels whose transition rules are unknown;
- identifiers that change meaning across systems.

Do not force one enterprise-wide definition when contexts legitimately differ. Define the translation between contexts instead.

## 3. People and authority

Model:

- initiating, approving, executing, reviewing, and receiving actors;
- responsibility versus formal authority;
- system actors and automated decisions;
- segregation-of-duty requirements;
- escalation and exception authority;
- stakeholder incentives and conflicting success measures.

Ask who can decide a disputed rule and who owns the consequences of failure.

## 4. Process and scenarios

Start with a concrete recent or representative case. Walk through:

1. trigger and preconditions;
2. actor intent;
3. information available at each decision;
4. actions and system responses;
5. state changes and emitted events;
6. completion and business outcome;
7. alternate paths;
8. rejection, failure, retry, compensation, and manual recovery.

Cover timing, concurrency, partial completion, cancellation, duplication, stale data, and late-arriving information where relevant.

## 5. Rules and lifecycle

Capture:

- eligibility and validation rules;
- calculations and thresholds;
- invariants that must always remain true;
- permitted and forbidden state transitions;
- temporal rules, deadlines, and effective dates;
- exception policies and override authority;
- audit and retention obligations.

Express important invariants as falsifiable statements. Example: “A confirmed plan cannot accept placement changes” is stronger than “plans are normally locked.”

Separate descriptive rules, which explain current behavior, from normative rules, which define desired behavior.

## 6. Information and data

For material information concepts, determine:

- semantic definition and business owner;
- source of record and system of entry;
- identifier and deduplication rules;
- creation, update, correction, deletion, and retention lifecycle;
- required quality, freshness, completeness, and lineage;
- sensitivity, access, residency, and consent constraints;
- reconciliation behavior when sources disagree.

Do not infer domain ownership solely from which system currently stores a field.

## 7. Systems and integrations

Map:

- upstream triggers and downstream consumers;
- synchronous calls, asynchronous messages, files, and manual handoffs;
- contracts, schemas, versions, and compatibility expectations;
- ordering, idempotency, retries, timeouts, and duplicate handling;
- monitoring, alerting, reconciliation, and support ownership;
- degradation behavior when a dependency is unavailable.

Treat an existing interface as evidence of current constraints, not proof of the ideal domain boundary.

## 8. Quality attributes and operations

Assess only material attributes:

- performance and scale;
- availability, resilience, and recovery;
- security, privacy, compliance, and auditability;
- accessibility and usability;
- operability, observability, and support;
- maintainability, configurability, and compatibility;
- data accuracy, freshness, and explainability.

Replace words such as “fast,” “secure,” “real-time,” and “user-friendly” with measurable conditions or explicitly unresolved targets.

## 9. Measurement and service experience

Classify tracing at the material capability or journey level rather than instrumenting every control. Establish basic operational observability for all production behavior, then use [measurement-tracing.md](measurement-tracing.md) to decide whether Outcome or Diagnostic tracing is justified.

Discover:

- the expected user behavior and service outcome;
- the named decision the evidence enables and who owns it;
- the minimum state transitions or events needed as evidence;
- adoption, completion, abandonment, time-to-outcome, failure, recovery, accessibility, support, or satisfaction measures that materially affect the decision;
- baselines, targets, guardrails, meaningful segments, and review cadence;
- privacy, consent, access, retention, and deletion constraints for telemetry;
- instrumentation acceptance criteria and data-quality verification.

Avoid activity metrics without a decision context. Prefer a few semantically stable journey events over exhaustive clickstream collection.

## 10. Discovery techniques

Choose techniques based on uncertainty:

| Uncertainty | Useful technique |
|---|---|
| Vocabulary conflict | Glossary workshop, examples and counterexamples |
| Hidden workflow | Scenario walkthrough, process observation |
| Complex lifecycle | State-transition model, event timeline |
| Rule disagreement | Decision table, source and authority comparison |
| Cross-system behavior | Context map, data lineage, sequence diagram |
| Edge-case risk | Premortem, failure injection thought experiment |
| Stated versus actual process | Compare policy, code, telemetry, and operator practice |
| Priority conflict | Outcome ranking and explicit tradeoff decision |

## 11. Warning signs

Investigate further when:

- stakeholders agree on a label but cannot provide the same example;
- requirements describe screens without explaining business outcomes;
- a status exists without entry and exit rules;
- data has multiple alleged sources of truth;
- manual workarounds carry critical business logic;
- the current system is cited as the only reason for a rule;
- exception volume is treated as negligible without evidence;
- non-functional requirements use adjectives without measures;
- nobody owns a failure path, override, or reconciliation process;
- acceptance criteria merely repeat the requirement.
- detailed telemetry is proposed without a named owner or decision;
- a critical outcome or risky journey has no way to evaluate usage or service experience.
