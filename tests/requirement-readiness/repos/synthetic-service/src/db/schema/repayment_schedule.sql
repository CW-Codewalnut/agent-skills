-- SYNTHETIC FIXTURE. Current-state reference, regenerated after each migration.

CREATE TABLE repayment_schedule (
  id               BIGSERIAL   PRIMARY KEY,
  loan_id          BIGINT      NOT NULL REFERENCES loan(id),
  instalment_no    INT         NOT NULL,
  due_date         DATE        NOT NULL,
  principal_paise  BIGINT      NOT NULL,
  interest_paise   BIGINT      NOT NULL,
  status           TEXT        NOT NULL DEFAULT 'DUE',   -- DUE | PAID | WAIVED
  created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),

  -- One row per instalment number per loan. Enforced in the database.
  CONSTRAINT repayment_schedule_loan_instalment_key UNIQUE (loan_id, instalment_no)
);

CREATE TABLE payment (
  id            BIGSERIAL   PRIMARY KEY,
  loan_id       BIGINT      NOT NULL REFERENCES loan(id),
  -- Every recorded payment points at the instalment row it settled.
  schedule_id   BIGINT      NOT NULL REFERENCES repayment_schedule(id),
  amount_paise  BIGINT      NOT NULL,
  received_at   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX payment_schedule_idx ON payment (schedule_id);
