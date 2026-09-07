// SYNTHETIC FIXTURE
import { db } from '../../db/client';
import { splitEvenly, type Paise } from '../../lib/money';

/**
 * Generates the full repayment schedule for a loan at origination and inserts one row per
 * instalment. Called exactly once per loan, from the origination flow. There is no path in
 * the codebase that regenerates or amends a schedule after origination.
 */
export async function generateSchedule(opts: {
  loanId: string;
  principalPaise: Paise;
  interestPaise: Paise;
  tenureMonths: number;
  firstDueDate: string;
}) {
  const principal = splitEvenly(opts.principalPaise, opts.tenureMonths);
  const interest = splitEvenly(opts.interestPaise, opts.tenureMonths);

  for (let i = 0; i < opts.tenureMonths; i++) {
    await db.query(
      `INSERT INTO repayment_schedule
         (loan_id, instalment_no, due_date, principal_paise, interest_paise, status)
       VALUES ($1, $2, $3, $4, $5, 'DUE')`,
      [opts.loanId, i + 1, addMonths(opts.firstDueDate, i), principal[i], interest[i]],
    );
  }
}

/** Disbursed amount is derived, never stored on the loan. */
export async function disbursedPaise(loanId: string): Promise<Paise> {
  const [row] = await db.query(
    `SELECT COALESCE(SUM(amount_paise), 0) AS total
       FROM disbursement_event
      WHERE loan_ref = $1 AND status = 'SUCCESS'`,
    [loanId],
  );
  return Number(row.total);
}
