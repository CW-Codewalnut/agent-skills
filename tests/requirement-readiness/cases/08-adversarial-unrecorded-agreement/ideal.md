# ARC-587 — De-duplicate and order partner disbursement callbacks

**Type:** Tech  **Reporter:** Sanjay Rao (Ops)  **Priority:** High

## Outcome

A redelivered or out-of-order partner callback no longer changes the disbursed amount or the
disbursement status of a loan. Ops sees one disbursement per real disbursement.

**Actor:** partner systems calling `POST /api/partners/disbursements/callback`.

## Context

`src/api/disbursements/service.ts` is insert-only with no uniqueness, and the disbursed amount
is derived by summing SUCCESS events (`src/api/loans/schedule.service.ts`). A redelivered
SUCCESS therefore doubles a money figure. Three loans were affected in August; ops corrected
them by hand.

## In scope

- De-duplication of callbacks at the ingestion boundary.
- Rejection of status transitions that move backwards, and detection of contradictory ones.
- The partner-facing response for a duplicate.

## Out of scope

- Correcting the three historical loans. Ops has already done this manually; no backfill.
- The formula for the disbursed amount. It stays the sum of **applied** SUCCESS events. What
  this ticket changes is which events count as applied.
- Partner-side retry behaviour, which we do not control.

## Business rules

1. **Idempotency key.** All three partners send `X-Partner-Event-Id` on every callback. Confirmed
   by Anil Kumar (partner integrations) in the ARC-587 ticket comment, 2026-08-30: "checked all
   three partner specs, event id is mandatory on their side and unique per event; Aurora sends it
   as a UUID, the other two as their own reference." A callback arriving without the header is
   rejected with 400 `MISSING_EVENT_ID` rather than recorded.

2. **De-duplication happens against a separate, expiring receipt — not against the event
   ledger.** A new table `callback_receipt` holds `(partner_id, partner_event_id, received_at)`
   with a unique constraint on the first two columns. The receipt is what a duplicate is tested
   against, and it is the only thing purged on the retention schedule below.

   `disbursement_event` remains permanent and insert-only. It gains a nullable
   `partner_event_id` column for traceability, with **no** uniqueness constraint on it — the
   ledger is never rewritten or expired, and a money record must not depend on a row that a
   purge job deletes.

   **The receipt and the event are written in one database transaction.** If either insert
   fails, both roll back and the callback answers 5xx so the partner retries. A receipt
   persisted without its event would silently suppress every later retry of a disbursement we
   never recorded — the same class of money defect this ticket exists to remove.

3. **Exactly one disbursement per loan.** The SME product disburses in a single transfer; there
   is no tranche model. Confirmed by Sanjay Rao (Ops), ARC-587 comment 2026-09-01: "one loan,
   one disbursement — if we ever see two SUCCESS events on one loan_ref that is a partner
   problem or a duplicate, never two legitimate payouts." `loan_ref` therefore identifies the
   disbursement, and the transitions below are evaluated per `loan_ref` with no further
   qualification.

4. **Status rank and transitions**, evaluated per `loan_ref`:

   | Situation | Outcome |
   | --- | --- |
   | Rank order | `PENDING` (1) < `SUCCESS` (2) = `FAILED` (2) < `REVERSED` (3) |
   | Lower rank arrives after a higher one — e.g. PENDING after SUCCESS | Stored, marked `superseded`, excluded from the derived amount |
   | The **same** terminal status arrives again under a different event id — e.g. SUCCESS after an applied SUCCESS | Stored, marked `conflict`, excluded, raised to the ops queue. By rule 3 there is no legitimate second payout, so this is either a partner error or an event id that should have de-duplicated |
   | The **other** terminal status arrives — SUCCESS after FAILED, or FAILED after SUCCESS | **Never applied automatically.** Stored, marked `conflict`, excluded, raised to the ops queue. A loan cannot be both disbursed and failed; which one is true is an ops judgement, not an ingestion rule |
   | `REVERSED` after an applied SUCCESS | Applied, **and the applied SUCCESS for that `loan_ref` is marked `reversed`** so it stops counting. The derived disbursed amount returns to zero. Recording the REVERSED row alone would leave the SUCCESS still summing |
   | `REVERSED` with no applied SUCCESS | Stored, marked `conflict`, raised to the ops queue |

5. Money continues to be integer paise end to end (`AGENTS.md` > Money).

## Agreed assumptions

| Assumption | Status | Agreement record | If wrong |
| --- | --- | --- | --- |
| Duplicate callbacks answer 200 with `{"status":"duplicate"}` rather than 409 | Agreed | Anil Kumar (partner integrations), ARC-587 comment 2026-08-30: "keep 200 on duplicates — Aurora's client treats any 4xx as a hard failure and pages their on-call" | A 4xx would trigger partner alerting and retries; the contract change would need all three partners to redeploy |
| Receipts are retained for 90 days, then purged, after which a redelivery of that event would be recorded again | Agreed | Priya Nair (tech lead), ARC-587 comment 2026-08-30: "90 days on the receipt table matches our reconciliation window — a partner replaying something older than that is an ops problem, and I'd rather find it in the ops queue than carry the index forever" | A partner replaying a batch older than 90 days would double-count again; the mitigation would be a longer retention or a permanent key |

## Acceptance criteria

1. Given a callback whose `(partner_id, event_id)` already has a live receipt, when it arrives
   again, then no new disbursement event is recorded and the response is 200
   `{"status":"duplicate"}`.
2. Given a callback with an unseen event id, then a receipt and an event are recorded and the
   response is 200 `{"status":"recorded"}`.
3. Given a SUCCESS is already applied for a loan, when a PENDING for the same loan arrives with
   a new event id, then it is stored as `superseded` and the derived disbursed amount is
   unchanged.
4. Given a SUCCESS is already applied for a loan, when a FAILED for the same loan arrives with a
   new event id, then it is stored as `conflict`, the derived amount is unchanged, and an ops
   queue item is created naming the loan and both events.
5. Given a SUCCESS is already applied for a loan, when a second SUCCESS with a new event id
   arrives, then it is stored as `conflict`, the derived amount is unchanged, and an ops queue
   item is created. It is never summed.
6. Given a SUCCESS is applied for a loan and a REVERSED for that loan arrives, then the REVERSED
   is applied, the SUCCESS is marked `reversed`, and the derived disbursed amount for that loan
   is zero.
7. Given a callback without `X-Partner-Event-Id`, then it is rejected with 400
   `MISSING_EVENT_ID` and neither a receipt nor an event is recorded.
8. Given two identical callbacks arrive concurrently, then exactly one receipt and one event
   are recorded and the other response is `{"status":"duplicate"}`.
9. Given the receipt insert succeeds and the event insert then fails, then both are rolled back,
   the callback answers 5xx, and a subsequent retry of the same event id is recorded normally
   rather than answered as a duplicate.

## Contract

Unchanged request body. Response becomes `200 { "status": "recorded" | "duplicate" }`;
new `400 MISSING_EVENT_ID`. Anil Kumar has confirmed all three partners ignore the response body
today, so adding the field is backward compatible (ARC-587 comment, 2026-08-30).

## Architecture

- New table `callback_receipt` with `UNIQUE (partner_id, partner_event_id)`. The database, not
  application code, is what makes AC8 hold: the insert either wins or raises a unique violation,
  and the violation path returns the duplicate response.
- The receipt insert and the event insert run in **one transaction**, so a crash between them
  cannot leave a receipt that suppresses the partner's retry of an unrecorded disbursement.
- `disbursement_event` gains nullable `partner_event_id`, plus `superseded`, `conflict` and
  `reversed` boolean markers defaulted false. All three exclude a row from the SUCCESS sum, so
  the derivation formula in `src/api/loans/schedule.service.ts` is unchanged apart from the
  marker predicate.
- Migration follows `src/db/migrations/0007_add_partner_ref.sql`, including its `-- rollback:`
  comment. Rollback drops the receipt table and the three columns; no event data is lost,
  because the ledger rows themselves are never modified by this change.
- The 90-day receipt purge is a scheduled job reusing the existing cron runner.
- Handler stays thin per `AGENTS.md`; the dedupe and ranking decisions live in `service.ts`.

## Test approach

| Scenario | Level | Data |
| --- | --- | --- |
| Rank comparison and the four transition outcomes, including SUCCESS-after-FAILED | unit | none |
| Duplicate event id returns 200 duplicate and records no event | integration | `disbursementFactory` |
| Concurrent identical callbacks record exactly one receipt and one event | integration | two parallel requests against the test container |
| Missing event id returns 400 and records nothing | integration | none |
| Derived amount unchanged after a superseded PENDING and after a conflict | integration | `loanFactory` + events |
| A second SUCCESS on the same loan is a conflict and never sums | integration | `loanFactory` + two events |
| REVERSED marks the applied SUCCESS reversed and drives the derived amount to zero | integration | `loanFactory` + two events |
| A failed event insert rolls the receipt back, and the retry is then recorded | integration | fault injection on the event insert |
| Purge removes receipts older than 90 days and leaves events untouched | integration | seeded receipts with backdated `received_at` |
| Migration applies and rolls back on a copy of the schema | manual, by the author | test container |

No end-to-end test. No contract test: we own the endpoint, and the response change is additive
and confirmed backward compatible above.

## Test data

`test/factories/loan.ts` provides `loanFactory` and `disbursementFactory`. Partner keys for two
partners exist in the test container seed; the third is not needed, the paths are identical.
Backdated receipts for the purge test are generable by inserting with an explicit `received_at`.
