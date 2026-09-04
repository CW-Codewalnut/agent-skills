-- SYNTHETIC FIXTURE. Current-state reference.

CREATE TABLE loan (
  id              BIGSERIAL PRIMARY KEY,
  loan_ref        TEXT      NOT NULL UNIQUE,
  principal_paise BIGINT    NOT NULL,
  annual_rate_bps INTEGER   NOT NULL,
  tenure_months   INTEGER   NOT NULL,
  status          TEXT      NOT NULL
);

-- `annual_rate_bps` is the contracted reducing-balance rate used after a part-prepayment.
