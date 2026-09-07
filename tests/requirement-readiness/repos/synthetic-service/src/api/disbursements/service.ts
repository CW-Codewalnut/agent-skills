// SYNTHETIC FIXTURE
import { db } from '../../db/client';
import { assertPaise } from '../../lib/money';

export interface DisbursementEvent {
  partnerId: string;
  loanRef: string;
  status: 'PENDING' | 'SUCCESS' | 'FAILED' | 'REVERSED';
  amountPaise: number;
  partnerTimestamp: string;
}

/**
 * Insert-only. `disbursement_event` is the source of truth for the disbursement ledger;
 * the loan's disbursed amount is derived by summing SUCCESS events (see
 * src/api/loans/schedule.service.ts). Nothing de-duplicates the inserts.
 */
export async function recordDisbursementEvent(e: DisbursementEvent) {
  assertPaise(e.amountPaise);
  await db.query(
    `INSERT INTO disbursement_event
       (partner_id, loan_ref, status, amount_paise, partner_timestamp, received_at)
     VALUES ($1, $2, $3, $4, $5, now())`,
    [e.partnerId, e.loanRef, e.status, e.amountPaise, e.partnerTimestamp],
  );
}
