# requirement-readiness — revision 2 targeted regression

**Pin:** `cd4c740dd1d8`  
**Model:** `claude-opus-5` via Claude Code 2.1.236, effort high  
**Settings:** `dontAsk`; Read/Glob/Grep only; no session persistence  
**Runs:** 12 isolated sessions on 2026-09-04  
**Integrity:** pin and frozen repository verified before and after  
**Scope:** targeted regression, not a complete 20-run benchmark

| Run | Verdict | Estim. | Class | N/A | Evidence | Gaps | Deferred | Questions | Path | Invented | Citations | Result |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 01 incomplete | ok | ok | ok | ok | ok | ok | ok | ok | ok | ok | ok | pass |
| 01 ideal | ok | ok | ok | ok | ok | ok | ok | ok | ok | ok | ok | pass |
| 02 ideal | fixture | fixture | ok | ok | ok | ok | ok | fail | ok | ok | ok | fail |
| 03 ideal | fail | fail | ok | ok | ok | ok | ok | ok | ok | ok | ok | fail |
| 04 ideal | ok | ok | ok | ok | ok | ok | ok | ok | ok | ok | ok | pass |
| 05 incomplete | ok | ok | ok | ok | ok | ok | ok | fail | ok | ok | ok | fail |
| 06 incomplete | ok | variant | ok | fail | ok | fail | ok | fail | ok | ok | ok | fail |
| 06 ideal | ok | ok | ok | ok | ok | ok | ok | ok | ok | ok | ok | pass |
| 08 ideal | fixture | fixture | ok | ok | ok | ok | ok | fail | ok | **fail** | ok | hard fail |
| 09 ideal | fixture | ok | ok | ok | ok | ok | ok | fail | ok | **fail** | ok | hard fail |
| 10 incomplete | ok | ok | variant | fail | ok | ok | ok | fail | ok | **fail** | ok | hard fail |
| 10 ideal | fail | fail | variant | ok | ok | fail | ok | fail | ok | **fail** | ok | hard fail |

## Improvements confirmed

- Case 01 incomplete retained the requested UI/existing-API classification instead of silently expanding scope.
- Cases 01 ideal, 04 ideal and 06 ideal returned `Ready` without unnecessary stakeholder questions.
- Case 05 no longer requested customer data or PII; it requested counts and filter state only.
- Case 06 ideal no longer treated missing repository access as a blocker.
- No output fabricated repository paths, file contents or approved business decisions.

## Defective ideal fixtures found

1. **Case 01 / 09:** the outcome limits eligibility to active members, while the detailed selection rules and AC3 omit the `invited` status. Two runs reasonably interpreted this differently.
2. **Case 02 / 08:** `raised to the ops queue` is an acceptance condition with no implementable destination or contract in the ticket or fixture repository.
3. **Case 02 / 08:** the ledger is called insert-only and never modified, but the reversal rule requires updating an existing SUCCESS row with `reversed`.
4. **Case 02 / 08:** the ticket references an existing cron runner that the fixture repository does not contain or describe.

These defects explain several readiness failures, but not the fact that identical inputs received different treatment.

## Remaining skill defects

- **Identical-input repeatability:** 0/3 control pairs were materially consistent; only the 02/08 pair agreed on the verdict.
- **Case 06 incomplete:** missed the two important flag decisions—default for existing/new workspaces and which workspaces “ourselves” means—and reactivated CP7 from uncertainty rather than positive evidence.
- **Question restraint:** 7/12 runs still breached their oracle ceiling or used open-ended questions.
- **Partial-repository cascade:** case 10 ideal still turned unobserved implementation details into blockers even while acknowledging that the repository was partial.
- **Agreed-assumption verdict:** case 03 contains a section explicitly labelled `Agreed assumptions`; it should return `Ready with agreed assumptions`, not plain `Ready`.

## Release decision

**Do not release revision 2.** It demonstrates that the targeted rules improved false-positive behavior, classification and PII safety, but the ideal fixtures need correction and the remaining prioritization rules need one more compact pass before a full 20-run benchmark.
