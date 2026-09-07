# ARC-587 — Partner disbursement callbacks are being double-counted

**Type:** Bug / Tech  **Reporter:** Sanjay Rao (Ops)  **Priority:** High

Ops found three loans last month where the disbursed amount on the ops dashboard was double
the actual amount sent. It looks like the partner sent us the same callback twice.

We need to add idempotency to the callback endpoint so duplicates don't get recorded twice.
Partners retry with backoff, so we should also be returning the right codes.

One of the partners also seems to send statuses out of order sometimes — ops saw a loan flip
back to PENDING after it was already SUCCESS.
