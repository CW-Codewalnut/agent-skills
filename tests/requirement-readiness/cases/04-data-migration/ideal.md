# ARC-630 — Regenerate the remaining repayment schedule after a part-prepayment

**Type:** Story  **Reporter:** Sanjay Rao (Ops)

## Outcome

When ops record a part-prepayment against a loan, the unpaid instalments are replaced by a
recalculated set, and the app shows the schedule the borrower is actually on. The spreadsheet
ops maintain on the side goes away.

**Actor:** ops user recording a payment. **Trigger:** a payment larger than the due instalment
is recorded against a loan.

## In scope

- Recalculating unpaid instalments after a part-prepayment.
- Preserving the superseded schedule for audit.
- Reading the current schedule everywhere the schedule is displayed.

## Out of scope

- **Any backfill of existing loans.** The feature applies to prepayments recorded from go-live
  onward. Loans already reconciled by hand in the ops spreadsheet stay as they are. Confirmed
  by Sanjay Rao, ARC-630 comment 2026-09-01: "don't touch history, we've already squared those
  by hand and I don't want them moving under us."
- Foreclosure and full prepayment, which close the loan — ARC-641.
- Any change to interest accrual or to the interest rate.

## Business rules

1. **Recalculation policy: reduce tenure, keep the EMI.** Confirmed by Divya Menon (Product)
   and the credit head, ARC-630 comment 2026-08-30: "EMI stays the same, the loan just ends
   sooner — that is what we tell borrowers at origination." The final instalment absorbs the
   remainder and may be smaller.

2. **Calculation basis.** Confirmed by Divya Menon (Product) and the credit head, ARC-630
   comment 2026-08-30, in the same thread as the policy above:
   - The prepayment is applied **wholly to outstanding principal**. It never pays down future
     interest, and no prepayment charge applies — the SME product has none.
   - Remaining interest is **recomputed**, not re-split: reducing balance, monthly rests, at the
     loan's contracted rate, which is unchanged by a prepayment.
   - The instalment amount is held at the original EMI, and instalments are generated until the
     outstanding balance is cleared. The final instalment is whatever remains and is smaller.
   - The contracted rate, the day-count convention and the due-date calendar are untouched.

3. **Effective from the next unpaid instalment.** Paid instalments and the instalment currently
   due are never regenerated. A prepayment received on or after a due date applies from the
   following instalment. Confirmed by Sanjay Rao, ARC-630 comment 2026-09-01: "never move the
   instalment they are about to pay — collections have already gone out on it."
4. Only instalments with status `DUE` are replaced. `PAID` and `WAIVED` rows are never touched.
5. Amounts stay integer paise and the rounding residue goes to the final instalment, per
   `AGENTS.md` > Money. That is the same residue convention `splitEvenly` implements in
   `src/lib/money.ts`, but `splitEvenly` is not the calculation: it divides an already-known
   total into equal parts and cannot produce a reducing-balance amortisation.
6. A prepayment that clears the entire outstanding amount is rejected here and routed to the
   foreclosure flow (ARC-641), not handled by this ticket. This validation happens before
   `recordPayment`; the rejected attempt writes no payment, schedule version or regeneration
   audit row. The rejection is unconditional: `schedule_versioning` gates only regeneration after
   a valid part-prepayment, not this full-prepayment guard. Confirmed by Sanjay Rao, ARC-630
   comment 2026-09-01: "full clearing always goes to foreclosure, flag on or off."

## Architecture and data

The schedule is **versioned, not mutated**, because `payment.schedule_id` references
`repayment_schedule(id)` (`src/db/schema/repayment_schedule.sql`) and rewriting rows would
break the link between a recorded payment and the instalment it settled.

- The existing command seam is `src/api/payments/service.ts`. This ticket validates full versus
  part prepayment before inserting, then performs the payment insert, replacement schedule and
  regeneration audit inside one transaction. It adds a `withTransaction` helper beside `db`
  in `src/db/client.ts`; implementing and testing that helper is explicitly in the estimate.
  This ticket adds no route, auth boundary or cross-service contract.
- The contracted reducing-balance rate comes from `loan.annual_rate_bps`
  (`src/db/schema/loan.sql`). It is already present and is not derived from the flat interest
  total passed to the origination schedule helper.
- The existing display is `src/features/loans/SchedulePanel.tsx`. It renders the rows it is
  given, so only the schedule query changes to select the highest version; the component and
  its interaction remain unchanged.
- New column `schedule_version INT NOT NULL DEFAULT 1` on `repayment_schedule`.
- **The existing unique constraint `repayment_schedule_loan_instalment_key` on
  `(loan_id, instalment_no)` is deliberately replaced** by a unique constraint on
  `(loan_id, instalment_no, schedule_version)`. This is an intended change to current
  behaviour and part of the scope of this ticket.
- Reads select the highest `schedule_version` for the loan; superseded rows remain for audit.
- Migration `NNNN_schedule_versioning.sql` follows `src/db/migrations/0007_add_partner_ref.sql`
  and carries its `-- rollback:` comment. Rollback is safe while no loan has a version above 1.
- Regeneration needs a **new amortisation function**, `amortiseRemaining`, beside
  `generateSchedule` in `src/api/loans/schedule.service.ts`. The existing `generateSchedule`
  splits known principal and interest totals with `splitEvenly` (`src/lib/money.ts`); it has no
  notion of a reducing balance, so it cannot be reused as the calculation engine. Writing
  `amortiseRemaining` and unit-testing it against worked examples is real work and is in the
  estimate. It reuses the integer-paise and final-residue conventions only.
- New table `schedule_regeneration_audit` records `loan_id`, `actor_id`,
  `prepayment_amount_paise`, `from_version`, `to_version` and `created_at`. It is written in the
  same transaction as the payment and replacement schedule; a rejected full prepayment writes
  none of the three.

## Rollout and reversal

The regeneration path uses the existing `isEnabled` helper in `src/lib/flags.ts` with key
`schedule_versioning` and the loan id as entity id. The flag defaults off. No new flag
infrastructure is part of this ticket.

- **Before activation**, while every loan is still at `schedule_version` 1, the migration is
  reversible by the documented rollback in the migration file.
- **After activation**, once any loan carries a version above 1, the schema change is **not
  reversed**. Reversal means turning the flag off, which stops new versions being created and
  leaves existing versioned schedules readable. Confirmed by Priya Nair (tech lead), ARC-630
  comment 2026-09-01: "once a borrower is on a regenerated schedule we are not rolling that
  back with a migration — flag off, fix forward, and ops handle any individual loan by hand."
- Any correction to an already-regenerated loan is an ops action on that loan, not a schema
  operation.

## Acceptance criteria

1. Given a loan with 12 instalments where 3 are `PAID` and instalment 4 is the one currently
   due, when a part-prepayment is recorded, then instalments 1 to 4 are untouched and the
   remaining 8 are superseded by a new set starting at instalment 5, at the same EMI, ending
   with a smaller final instalment and containing fewer instalments than before.
2. Given a regeneration occurs, then the previous rows remain readable at the previous
   `schedule_version` and every `payment.schedule_id` still resolves.
3. Given the new instalments, then their principal components sum to the outstanding principal
   after the prepayment, their interest components equal interest recomputed on the reducing
   balance at the contracted rate, and any rounding residue sits on the final instalment — all
   to the paise.
4. Given a prepayment that clears the full outstanding amount, then it is rejected with
   `USE_FORECLOSURE` before `recordPayment`, and no payment, schedule or regeneration audit row
   is written.
5. Given a schedule is displayed anywhere in the app, then only the highest version is shown.
6. Given the migration is applied to a database where every loan is at version 1, then it is
   reversible with the documented rollback.
7. Given the `schedule_versioning` flag is turned off after loans have been regenerated, then
   no new versions are created, existing versioned schedules still read correctly, and no
   schema change is attempted.
8. Given regeneration succeeds, then one `schedule_regeneration_audit` row records the loan,
   actor, prepayment amount and version transition in the same transaction; given full
   prepayment is rejected, then no audit row is written.

## Design

**N/A.** Ops record payments through the existing payment entry screen backed by
`src/api/payments/service.ts`; no new or changed surface. `SchedulePanel.tsx` already renders
whatever rows it is given.

## Test approach

| Scenario | Level | Data |
| --- | --- | --- |
| Reduce-tenure calculation, including the paise residue | unit | none |
| Interest recomputed on the reducing balance at the contracted rate | unit | none |
| Effective-date boundary: the currently due instalment is never regenerated | unit | none |
| Full-prepayment rejection happens before persistence and writes no payment, schedule or audit | integration | full-outstanding payment input |
| Paid instalments untouched, payments still resolve after regeneration | integration | part-paid loan |
| Only the highest version is read | integration | loan with two versions |
| Migration applies and rolls back while every loan is at version 1 | manual, by the author | test container |
| Flag off stops new versions and leaves existing ones readable | integration | loan with two versions |
| Successful regeneration commits payment, schedule and audit atomically; injected failure rolls all three back | integration | part-paid loan + acting ops user |

## Test data

`loanFactory` in `test/factories/loan.ts` creates loans at origination only. **Two new
factories are needed and are in the estimate:** a part-paid loan (n instalments PAID, the rest
DUE) and a loan carrying two schedule versions. No production-sized dataset is required: the
migration adds a column and swaps a constraint, and the largest workspace is under 40,000
schedule rows.
