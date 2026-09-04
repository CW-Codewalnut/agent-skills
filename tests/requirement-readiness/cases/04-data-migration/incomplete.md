# ARC-630 — Part-prepayment should recalculate the schedule

**Type:** Story  **Reporter:** Sanjay Rao (Ops)

When a borrower pays extra on top of their EMI, the remaining instalments should be
recalculated so the schedule reflects what they actually owe. At the moment ops maintain a
spreadsheet on the side and the app keeps showing the original schedule, which confuses
collections.

Update the repayment schedule table when a part-prepayment is recorded.

Existing loans will need to be handled too.
