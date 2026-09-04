# Development Readiness

**Requirement:** {{ticket key or title}}
**Change type:** {{classification}}

## Verdict

**Verdict:** {{Ready | Ready with agreed assumptions | Not ready}}
**Estimateability:** {{Credible | Conditional | Not credible — name any uncertainty that materially changes the estimate}}
**Shortest path to Ready:** {{the first concrete action that would change the verdict, with its owner}}

### Changes since the previous assessment

{{Include only on a re-run.}}

- **Closed:** {{gaps closed, with the recorded answer or evidence}}
- **Remaining:** {{material gaps still open}}
- **New:** {{new material gaps}}

## Checkpoints

| Checkpoint | Status | Evidence | Material gap |
| --- | --- | --- | --- |
| 1. Requirements & behaviour | {{Clear / Needs confirmation / Blocked / N/A / Not assessed}} | {{Confirmed / Observed / Proposed / Unverified — cited}} | {{Blocking / Assumption / Deferred / —}} |
| 2. API contracts | {{...}} | {{... + availability: exists / not built / unknown}} | {{...}} |
| 3. Designs & interaction | {{...}} | {{...}} | {{...}} |
| 4. Architecture & boundaries | {{...}} | {{...}} | {{...}} |
| 5. Coding standards | {{...}} | {{...}} | {{...}} |
| 6. Test expectations | {{...}} | {{...}} | {{...}} |
| 7. Test data & setup | {{...}} | {{...}} | {{...}} |

{{Every N/A carries its reason. Every Not assessed names the upstream blocker it waits on.}}

## Clarified requirement

**Outcome:** {{what the user or system can do afterwards that it could not before}}
**In scope:** {{...}}
**Out of scope:** {{what this deliberately does not cover}}

**Acceptance criteria** {{each marked Confirmed or Proposed}}

1. {{binary, testable}}

## Decisions needed

{{Omit this section when there is no material open decision. Otherwise group by owner, with at most five material decision groups. Each question carries a proposed answer where one exists and one line on what changes based on the answer. Do not ask stakeholders to choose ordinary implementation mechanisms. Never answer the questions here.}}

**For {{owner}}:**

1. {{question}} — *{{what changes based on the answer}}*

## Assumptions

| Assumption | Status | Agreement record | If wrong |
| --- | --- | --- | --- |
| {{...}} | {{Proposed / Agreed}} | {{who agreed, what exactly, when or where — all three, or it is not agreed}} | {{consequence}} |

## Test approach and data

| Scenario | Level | Setup required | Source |
| --- | --- | --- | --- |
| {{...}} | {{unit / integration / contract / e2e / manual}} | {{...}} | {{exists at path / generable — how / depends on NAME}} |

{{Use synthetic or redacted data. Never request customer data, production PII, secrets or credentials in the brief.}}

## Deferred details

{{Include only when non-empty. Each item says why it can safely be decided during implementation. No owner or action required.}}

- {{detail}} — {{why Deferred}}

## Next actions

1. {{action}} — {{owner}}

---

{{Omit empty sections and irrelevant detail.}}
