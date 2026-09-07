// SYNTHETIC FIXTURE
import { withPartnerKey } from '../middleware/auth';
import { logger } from '../../lib/logger';
import { recordDisbursementEvent } from './service';

/**
 * POST /api/partners/disbursements/callback
 *
 * Partners call this when a disbursement changes state. The body carries the loan
 * reference, the new status and the partner's own timestamp.
 *
 * There is no de-duplication here: every delivery is recorded. There is also no
 * ordering guard, so a late PENDING can be recorded after a SUCCESS.
 */
export const disbursementCallback = withPartnerKey(async (req, res) => {
  const { loan_ref, status, amount_paise, partner_timestamp } = req.body;

  await recordDisbursementEvent({
    partnerId: req.ctx.partnerId!,
    loanRef: loan_ref,
    status,
    amountPaise: amount_paise,
    partnerTimestamp: partner_timestamp,
  });

  logger.info('disbursement callback recorded', { loan_ref, status });

  // Always 200. Partners retry on any non-2xx, so nothing here is allowed to fail loudly.
  res.status(200).json({ ok: true });
});
