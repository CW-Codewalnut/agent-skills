-- SYNTHETIC FIXTURE. Current-state reference.

CREATE TABLE disbursement_event (
  id                BIGSERIAL   PRIMARY KEY,
  partner_id        TEXT        NOT NULL,
  loan_ref          TEXT        NOT NULL,
  status            TEXT        NOT NULL,   -- PENDING | SUCCESS | FAILED | REVERSED
  amount_paise      BIGINT      NOT NULL,
  partner_timestamp TIMESTAMPTZ NOT NULL,
  received_at       TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Insert-only, no uniqueness of any kind: a redelivered callback becomes a second row.
CREATE INDEX disbursement_event_loan_idx ON disbursement_event (loan_ref, received_at DESC);
