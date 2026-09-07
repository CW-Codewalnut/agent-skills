# Arcline Ops — SYNTHETIC TEST FIXTURE

**This is not a real system.** Every file here was invented for testing the
`requirement-readiness` skill. It does not describe, approximate, or represent the
architecture, conventions, data model, or behaviour of Northern Arc or of any other real
organisation. Nothing here should be cited as evidence about a production system.

It exists so that requirement fixtures can be *grounded* — so the skill has real paths to
read, real conventions to cite, and, in one case, a real contradiction to find.

"Arcline Ops" is a fictional loan-operations product: a workspace-based web application with
an internal member directory and CSV export (the generic-SaaS surfaces), plus loan
disbursement webhooks and repayment schedules (the lending surfaces).

## Frozen

The tree is frozen. `bin/verify-freeze.sh` checks it against `repos/synthetic-service.sha256`.
Run it before and after an evaluation round. If it fails, the round is void — re-freeze,
re-record the oracles, and start again. Do not edit a file here to make a run come out better.

## Layout

```
src/api/middleware/auth.ts            session + partner key resolution, role checks
src/api/members/route.ts              member list + single status change (no bulk endpoint)
src/api/disbursements/webhook.route.ts partner callback receiver (no idempotency)
src/api/disbursements/service.ts      disbursement event recording
src/api/exports/route.ts              member CSV export (capped, unstable sort)
src/api/loans/schedule.service.ts     repayment schedule generation
src/api/payments/service.ts           payment recording and post-payment seam
src/features/members/MemberList.tsx   member table, per-row actions
src/features/members/useMembers.ts    member fetching
src/features/exports/useExport.ts     export trigger
src/features/loans/SchedulePanel.tsx  current schedule display
src/db/schema/*.sql                   tables
src/db/migrations/*.sql               migration pattern and rollback convention
src/lib/*.ts                          money, errors, redis, logger, flags
test/factories/*.ts                   member and loan factories
test/integration/routes.chain.test.ts route registration test
AGENTS.md, CODEOWNERS                 conventions and ownership
```
