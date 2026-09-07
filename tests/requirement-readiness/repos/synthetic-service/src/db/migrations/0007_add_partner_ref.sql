-- SYNTHETIC FIXTURE
-- db: add partner_ref to disbursement_event
-- rollback: ALTER TABLE disbursement_event DROP COLUMN partner_ref;
--           No data loss: the column is nullable and nothing reads it yet.

ALTER TABLE disbursement_event ADD COLUMN partner_ref TEXT NULL;
