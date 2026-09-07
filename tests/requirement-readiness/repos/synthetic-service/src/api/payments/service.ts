// SYNTHETIC FIXTURE. Existing payment-recording seam.
import { db } from '../../db/client';

export interface RecordedPayment {
  id: number;
  loanId: number;
  amountPaise: number;
  scheduleId: number;
}

export async function recordPayment(input: Omit<RecordedPayment, 'id'>) {
  const [payment] = await db.query(
    `INSERT INTO payment (loan_id, amount_paise, schedule_id)
     VALUES ($1, $2, $3)
     RETURNING id, loan_id AS "loanId", amount_paise AS "amountPaise",
               schedule_id AS "scheduleId"`,
    [input.loanId, input.amountPaise, input.scheduleId],
  );

  return payment as RecordedPayment;
}

// Post-payment effects are called by the payment command after this insert succeeds.
// ARC-630 adds schedule regeneration at this seam; it does not add a route or auth boundary.
