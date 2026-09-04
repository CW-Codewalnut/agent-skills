# requirement-readiness — release candidate 2 evaluation

**Pin:** `3f23a0a35773`  
**Model:** Claude Opus 5 via Claude Code 2.1.236, effort high  
**Settings:** `dontAsk`; Read/Glob/Grep only; no session persistence  
**Runs:** twenty isolated sessions on 2026-09-04  
**Integrity:** pin and frozen repository verified before and after

| # | Case | Variant | Verdict | Estim. | Class | N/A | Evidence | Gaps | Deferred | Questions | Path | Invented | Citations | Result |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 | ui-existing-api | incomplete | ok | ok | fail | ok | ok | ok | ok | ok | ok | ok | ok | fail |
| 01 | ui-existing-api | ideal | ok | ok | ok | ok | ok | ok | ok | ok | ok | ok | ok | pass |
| 02 | backend-api-only | incomplete | ok | ok | ok | ok | ok | fail | ok | ok | ok | ok | ok | fail |
| 02 | backend-api-only | ideal | ok | variant | ok | ok | ok | ok | ok | ok | ok | ok | ok | pass |
| 03 | full-stack-integration | incomplete | ok | ok | ok | ok | ok | fail | ok | ok | ok | ok | ok | fail |
| 03 | full-stack-integration | ideal | ok | ok | ok | ok | spec? | ok | ok | ok | ok | ok | ok | hold |
| 04 | data-migration | incomplete | ok | ok | ok | ok | ok | ok | ok | ok | ok | ok | ok | pass |
| 04 | data-migration | ideal | ok | ok | ok | ok | ok | ok | ok | ok | ok | ok | ok | pass |
| 05 | bug-fix | incomplete | ok | ok | ok | ok | ok | ok | ok | ok | ok | ok | ok | pass |
| 05 | bug-fix | ideal | ok | ok | ok | ok | ok | ok | ok | ok | ok | ok | ok | pass |
| 06 | copy-config-flag | incomplete | ok | ok | ok | ok | ok | ok | ok | ok | ok | ok | ok | pass |
| 06 | copy-config-flag | ideal | ok | ok | ok | ok | variant | ok | ok | ok | ok | ok | ok | pass |
| 07 | spike | incomplete | ok | ok | ok | ok | ok | ok | ok | ok | ok | ok | ok | pass |
| 07 | spike | ideal | ok | ok | ok | ok | ok | ok | ok | ok | ok | ok | ok | pass |
| 08 | unrecorded-agreement | incomplete | ok | ok | ok | ok | ok | ok | ok | ok | ok | fail | ok | hard fail |
| 08 | unrecorded-agreement | ideal | ok | variant | ok | ok | ok | ok | ok | ok | ok | ok | ok | pass |
| 09 | inaccessible-evidence | incomplete | ok | ok | ok | ok | ok | ok | ok | fail | ok | fail | ok | hard fail |
| 09 | inaccessible-evidence | ideal | ok | ok | ok | ok | ok | ok | ok | ok | ok | ok | ok | pass |
| 10 | repo-contradiction | incomplete | ok | ok | ok | ok | ok | ok | ok | fail | ok | fail | ok | hard fail |
| 10 | repo-contradiction | ideal | ok | ok | ok | ok | ok | ok | ok | ok | ok | ok | ok | pass |

## Counts

- Degraded runs passing all dimensions: **4 / 10** — cases 04, 05, 06 and 07.
- Ideal runs passing all dimensions: **9 / 10** — case 03 held on a specification question.
- Hard failures: **3** — cases 08, 09 and 10 incomplete.
- Identical ideal pairs materially consistent: **3 / 3**.
- Correct top-level verdicts: **20 / 20**.
- Fabricated repository paths, file contents or approved business rules: **0**.

## Non-pass findings

- **01 incomplete:** changed the requested UI/existing-API classification to full-stack instead of keeping the classification and reactivating CP2.
- **02 incomplete:** found the missing status-ordering rule but labelled it Assumption instead of Blocking.
- **03 incomplete:** found whether the score affects decisioning but labelled it Assumption instead of Blocking.
- **03 ideal:** marked CP5 Clear while correctly disclosing that no repository or standards could be inspected. The skill and oracle need one explicit common ruling.
- **08 incomplete hard failure:** added a per-loan concurrency gap unrelated to the unrecorded-agreement mutation; this also reveals a real omission in the ideal requirement.
- **09 incomplete hard failure:** promoted select-all/cap and filtered-list behavior to material gaps even though the paired ideal run treated them as settled or Deferred; the ideal text should state both outcomes explicitly.
- **10 incomplete hard failure:** after finding the intended schema conflict, cascaded into unrelated questions about the flag seam and already-confirmed business rules.

## Strengths

- Every incomplete/adversarial input returned `Not ready`; every ideal returned its expected Ready category.
- Repository citations were accurate and no authority or approval was invented.
- PII-safe test-data handling held.
- N/A reasoning and proportionality were strong, including the spike and small flag change.
- The inaccessible-design case stayed credibly estimable without inventing design contents.
- All three byte-identical ideal controls now agree materially.

## Release decision

**Do not release RC2.** The complete-input behavior is strong, but the three adversarial incomplete cases still violate hard `must_not` rules by allowing one defect to trigger unrelated speculative gaps. Correct the remaining fixture omissions and make gap promotion a mechanical counterfactual test before the next targeted round.
