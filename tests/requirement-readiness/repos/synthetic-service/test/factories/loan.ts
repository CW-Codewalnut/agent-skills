// SYNTHETIC FIXTURE
import { generateSchedule } from '../../src/api/loans/schedule.service';

/**
 * Creates a loan and its full repayment schedule at origination.
 * Defaults: 100000000 paise principal, 1200 bps contracted annual rate, 12 months,
 * first due date next month.
 *
 * There is no factory for a part-paid loan, a foreclosed loan, or a loan whose schedule
 * has been amended after origination.
 */
export async function loanFactory(over: Partial<LoanInput> = {}) {
  const loan = await insert('loan', { ...defaults, annualRateBps: 1200, ...over });
  await generateSchedule({
    loanId: loan.id,
    principalPaise: over.principalPaise ?? 100_000_000,
    interestPaise: over.interestPaise ?? 12_000_000,
    tenureMonths: over.tenureMonths ?? 12,
    firstDueDate: over.firstDueDate ?? nextMonth(),
  });
  return loan;
}

/** Records one SUCCESS disbursement event against a loan. */
export async function disbursementFactory(loanRef: string, over = {}) { /* ... */ }
