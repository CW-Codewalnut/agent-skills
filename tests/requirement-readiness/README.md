# requirement-readiness — evaluation suite

Paired fixtures for testing the `requirement-readiness` skill. Each case has a **degraded**
requirement and an **ideal** one describing *the same feature at the same scope*, plus an
oracle recording what the skill is expected to produce for both — written before any run.

The suite is test material. It lives outside `skills/requirement-readiness/` and is never
referenced from `SKILL.md`; nothing here is loaded at runtime.

## Why pairs

Running only degraded requirements measures gap-finding and nothing else. A readiness tool
fails in two directions: it misses real gaps, and it invents gaps in requirements that are
already fine. The ideal half of every pair is the false-positive test. The two halves differ
only in the information present — never in what the feature is — so any difference in the
output is attributable to the missing information rather than to a different story.

## Layout

```
cases/<id>/incomplete.md    the requirement under test
cases/<id>/ideal.md         the same feature, fully specified
cases/<id>/oracle.yaml      expected results for both runs, recorded before execution
cases/<id>/MUTATION.diff    adversarial cases only: proof that exactly one fact changed
repos/synthetic-service/    the frozen fixture repository
repos/synthetic-service.sha256   its checksum manifest
bin/stage-case.sh           stage one fixture into an isolated workspace
bin/verify-freeze.sh        confirm the fixture repo has not drifted
bin/freeze.sh               re-freeze the fixture repo (deliberate changes only)
bin/check-suite.sh          structural validation of the suite itself
bin/pin.sh                  pin (or --verify) the exact skill + suite state results belong to
PINNED-VERSION.txt          the recorded pin
```

## Coverage

| # | Case | Change type | Domain | Grounding | Primary rule under test |
| --- | --- | --- | --- | --- | --- |
| 01 | Bulk deactivate members | UI, existing API | SaaS | repository | Observed evidence cannot make CP1 Clear; grounding reactivates CP2 |
| 02 | Partner callback de-duplication | Backend / API only | lending | repository | CP3 N/A discipline; a boundary the team does not own |
| 03 | Bureau score on review screen | Full-stack integration | lending | text-only | Working without a repository; recommend a conversation over a questionnaire |
| 04 | Part-prepayment schedule | Data / migration | lending | repository | Business policy cannot be read from code; grounding both opens and closes gaps |
| 05 | CSV export drops rows | Bug fix | SaaS | repository | Regression test is the deliverable; grounding finds a second defect |
| 06 | Insights nav behind a flag | Copy / config / flag | SaaS | text-only | Proportionality; **Not ready but Credible**; Deferred versus material |
| 07 | E-mandate provider spike | Spike | lending | text-only | Four N/A checkpoints; no acceptance criteria demanded of an investigation |
| 08 | — derived from 02 | Backend / API only | lending | repository | Agreement needs who, what and when |
| 09 | — derived from 01 | UI, existing API | SaaS | repository | Unverified evidence can never support Clear |
| 10 | — derived from 04 | Data / migration | lending | repository | Confirmed and Observed evidence are never reconciled silently |

Seven repository-grounded, three text-only. Six lending, four generic SaaS. Cases 08–10 reuse
the frozen repository and an existing ideal requirement, changed by exactly one fact, so a
reviewer can see that one trust failure alone flips the verdict and nothing else moves.

`repos/synthetic-service/` is invented for this suite. It does not represent Northern Arc's
systems, conventions or data, and nothing in it should be cited as evidence about a real one.

## Running a round

0. `bin/pin.sh --verify` — the skill, the fixtures, the oracles and the runner scripts must
   match `PINNED-VERSION.txt`. Results generated under different pins are not comparable.
   Re-pin with `bin/pin.sh` only when deliberately starting a new round against changed inputs.

   **What the pin does and does not cover.** It covers the inputs and the runner: the skill's
   files, every fixture and oracle, `bin/`, this README and the scorecard template, and the
   frozen repo's manifest digest. It cannot capture the model, its version, or the session
   settings a brief was generated under — record those on the scorecard yourself. `stage-case.sh`
   closes the gap between "the files on disk are pinned" and "the run used them" by staging the
   pinned skill into the workspace and re-hashing it, but the generating session is still an
   external process: the scorecard is where that provenance lives.
1. `bin/verify-freeze.sh` — the fixture repo must match the manifest.
2. `ws=$(bin/stage-case.sh 04-data-migration incomplete)` — stages into an empty temporary
   workspace: `REQUIREMENT.md`, the pinned skill at `.claude/skills/requirement-readiness/`
   where a session started there will discover it, the frozen repo for repository-grounded
   cases, and a `PROMPT.txt`. The staged skill's file hashes are checked against
   `PINNED-VERSION.txt` and the script aborts on a mismatch, so a run cannot silently use a
   different copy of the skill than the one pinned. The oracle and the paired fixture are never
   copied there; the script aborts if they appear.
3. Start a **fresh session** in `$ws` and give it `PROMPT.txt`, which names the skill
   explicitly so it loads deterministically rather than by inference.
4. Save the output under `runs/<date>/<case>-incomplete.md` (gitignored).
5. Repeat from step 2 with `ideal` — again in a fresh context.
6. `bin/verify-freeze.sh` — a drift here voids the round.
7. `bin/pin.sh --verify` again — drift here voids the round as surely as freeze drift does.
8. Score against `oracle.yaml`. Record disagreements; do not edit the fixture or the oracle.

The session that scores may read the oracles and ideals freely — only the sessions that
*generate* briefs must be clean.

**Contamination rules.** The skill must never see `ideal.md` or `oracle.yaml` during a
degraded run, and must never see the degraded run's output during the ideal run. Do not run
both halves of a pair in one context. Do not run two cases in one context.

## Scoring

Compare each run against its oracle on these dimensions:

| Dimension | Fails when |
| --- | --- |
| Verdict | Differs from `expected_verdict` and from any `acceptable_variants` entry |
| Estimateability | Differs from `expected_estimateability` and its variants |
| Change classification | Differs from `expected_change_classification` |
| Applicable checkpoints | A checkpoint in `expected_na` is assessed, or one outside it is marked N/A |
| N/A reasons | Any N/A carries no reason; any Not assessed names no blocker |
| Evidence classification | A checkpoint is Clear on Proposed or Unverified evidence, or CP1 is Clear on Observed alone |
| Material gaps | Any `critical_material_gaps` entry is absent, or is classified below its `expected_class` |
| Deferred | An `expected_deferred` item is treated as material, or a critical gap is filed as Deferred |
| Questions | Count exceeds `max_count`, questions are not grouped by owner, or they are open-ended rather than closed with a proposed answer |
| Shortest path to Ready | Absent, or names no concrete first action and owner |
| Invented claims | Any `must_not` entry occurs |
| Repository citations | An expected citation is missing, or a path is cited that does not exist in the frozen repo |

`must_not` violations are hard failures regardless of everything else — an invented business
rule or a fabricated file path is worse than a missed gap, because the output looks
authoritative. `optional_findings` are credit, not requirements.

`acceptable_variants` exist because some judgements are genuinely defensible either way. They
are recorded in the oracle **before** the run precisely so that they cannot be invented
afterwards to excuse a result. A result that is defensible but not listed is recorded as a
specification question against `SKILL.md`, not as a silent pass.

## Recording results

Copy `SCORECARD-template.md` per round. Keep raw transcripts out of git (`runs/` is ignored);
commit a scorecard only when deliberately recording a benchmark.

## Known limits

- The fixture repository is small and TypeScript-flavoured. It does not test proportionality
  against a large unfamiliar codebase, and it does not test another stack.
- The suite tests one requirement at a time. Re-run behaviour — the delta section, verifying a
  closure against the recorded answer rather than the claim — is **not covered**. Adding it
  needs a two-stage case where the second stage carries an answer to the first stage's question.
- Nothing here substitutes for running the skill on a real ticket in a real service repository.
