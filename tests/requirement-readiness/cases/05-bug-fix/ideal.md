# ARC-702 — Member CSV export silently drops rows

**Type:** Bug  **Reporter:** support-inbox (forwarded by Nisha)  **Priority:** Medium

## Reproduction

Workspace `ws_48213` (Growth plan), 1,340 active members. Export from the member list with the
`status=active` filter produces a CSV with 1,000 data rows and no warning. Reproduced on
staging with a seeded 1,340-member workspace, 2026-09-02.

A second, separate defect is reproducible on the same workspace: exporting twice in a row with
no data changes produces CSVs that differ by a handful of rows, some members appearing twice
and others not at all, even below the 1,000 row mark.

## Root cause

Both defects are in `src/api/exports/route.ts`:

1. `MAX_EXPORT_ROWS = 1000` caps the loop and nothing tells the caller the result was
   truncated.
2. The chunked query pages with `LIMIT/OFFSET` under `ORDER BY created_at DESC`, and
   `created_at` is not unique within a workspace — bulk-invited members share a timestamp
   (`src/db/schema/member.sql`). Ties break arbitrarily between chunks, so rows are skipped
   and repeated.

## Expected behaviour

Confirmed with Meera Iyer (Product), ARC-702 comment 2026-09-02: "the export is the member
list, all of it. If someone has 50,000 members it should still be all of them — a truncated
export that looks complete is worse than a slow one."

- The export contains exactly the members matching the applied filter, no cap.
- Every member appears exactly once.
- Column set and order are unchanged.

**Supported volume, agreed.** The fix is verified at 50,000 members. The largest workspace today
holds 6,200, so that is roughly eight times current headroom. Priya Nair (tech lead), ARC-702
comment 2026-09-02: "verify it at 50k and put a p95 number on it — beyond that we stop guessing
and do the async export properly in ARC-711." Above 50,000 the synchronous download carries no
completion guarantee and ARC-711 applies.

## In scope

Both defects, in one fix: remove the cap and make the pagination stable.

## Out of scope

- Asynchronous export with email delivery. Explicit non-goal for this ticket; the synchronous
  download stays. If a workspace is large enough to time out, that is ARC-711.
- Any change to the exported columns, the filename, or the filter set.

## Acceptance criteria

1. Given a workspace with 1,340 members matching the filter, when it is exported, then the CSV
   contains exactly 1,340 data rows.
2. Given the same data exported twice, then the two files are byte-identical.
3. Given members sharing an identical `created_at`, then each appears exactly once.
4. Given a filter is applied, then only matching members appear.
5. Given a non-admin requests the export, then it returns 403 and no file is produced.
6. Given a workspace with 50,000 members matching the filter, when it is exported, then the CSV
   contains exactly 50,000 data rows and the response completes within 60 seconds at p95 on
   staging hardware.

## Approach

Replace offset paging with keyset paging on `(created_at DESC, id DESC)` — a total order,
since `id` is unique — and stream chunks to the response instead of accumulating them. Remove
`MAX_EXPORT_ROWS`. No contract change: same route, same columns, same filename.

## Test approach

| Scenario | Level | Data |
| --- | --- | --- |
| **Regression: 1,340 rows exported in full** | integration | seeded 1,340-member workspace |
| **Regression: identical `created_at` rows each appear exactly once** | integration | 20 members, one timestamp |
| Two consecutive exports are byte-identical | integration | same fixture |
| Filter is honoured | integration | mixed-status workspace |
| 403 for a non-admin | integration | existing role fixtures |
| **Boundary: 50,000 members export completely, within the p95 budget** | integration, nightly | bulk-seeded 50,000-member workspace |

The two regression tests are the deliverable: both must fail against the current code before
the fix and pass after.

## Test data

Generable from `memberFactory` in `test/factories/member.ts` — a loop for the 1,340 rows and a
fixed `created_at` for the tie case. The 50,000-row boundary fixture is seeded by a single
multi-row insert rather than 50,000 factory calls, and that test runs in the nightly job rather
than on every pull request. No customer data is needed and none is used.
