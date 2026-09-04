# ARC-412 — Bulk deactivate members

**Type:** Story  **Reporter:** Meera Iyer (Product)  **Sprint:** 41

## Outcome

A workspace admin can deactivate up to 25 eligible active non-owner members in one action from
the member list, instead of opening the row menu once per member. Eligibility is defined by the
selection rules below: owners, the current user's own row and already-deactivated members are
never part of a bulk action.

**Actor:** workspace owner or admin. **Trigger:** selects rows in the member list and chooses
*Deactivate selected*.

## In scope

- Row selection on the member list, with a select-all-on-this-page control.
- A bulk deactivate action, applied to the current selection.
- Per-member results, including partial success.

## Out of scope

- **Bulk re-activation.** Decided out of scope by Meera Iyer, refinement 2026-08-28, tracked
  as ARC-418. The action menu offers deactivate only.
- Selection that spans pages. Selection is per page; changing page or filter clears it.
- Any change to the single-row status menu.
- **Any server-side change.** This ticket is front-end only — see the contract decision below.

## Contract decision: reuse the existing endpoint

The front end issues N calls to the existing `PATCH /api/members/:id`
(`src/api/members/route.ts`), at most 4 in flight, rather than introducing a bulk endpoint.

Agreed with Priya Nair (tech lead), ARC-412 ticket comment 2026-08-29: "at a cap of 25 this is
not worth a new route, a migration of the audit shape, or a second code path — do it client
side, and if we ever raise the cap past 25 we revisit with a bulk route."

Consequences, accepted in the same comment:

- The operation is **not atomic**. A partial failure leaves some members changed. This is
  acceptable for an admin action whose per-member effect is independently reversible.
- Each call is independently authorised and audited by the existing handler, so no new
  authorisation or audit work is needed.
- The endpoint's request and response shapes are unchanged and already in use
  (`src/features/members/useMembers.ts`).

## Business rules

1. A member cannot deactivate themselves. Their row is not selectable, matching the existing
   per-row menu behaviour in `src/features/members/StatusMenu.tsx`.
2. **Rows with role `owner` are not selectable.** Owners are deactivated one at a time through
   the existing row menu, where the consequence is deliberate. Confirmed with Meera Iyer,
   refinement 2026-08-28: "keep owners out of the bulk path entirely — I don't want someone
   sweeping a workspace's last owner out with a select-all." This is a selection rule in the
   front end; no server rule changes.
3. Maximum 25 members per action. The header checkbox selects the first 25 eligible rows in
   current display order and leaves any remaining eligible rows unselected. Once 25 are
   selected, the remaining row checkboxes are disabled with "Maximum 25 selected".
4. Only members whose status is `active` are selectable. `invited` and already-deactivated
   members render no selection control, so a pending invitation or no-op selection cannot enter
   the bulk action.
5. After results arrive, the active list filter is reapplied. Under an `active` filter,
   successfully deactivated rows disappear; failed rows remain visible and selected, and the
   result banner keeps the full success/failure counts.
6. A failed call with a response `code` uses that code's existing member-status message. A
   network failure or 5xx, which has no usable response code, uses the client fallback
   "Could not be changed" and counts as failed.

## Acceptance criteria

1. Given an admin on the member list, when they select 3 active members and choose *Deactivate
   selected*, then all 3 become `deactivated` and the list reflects it without a full reload.
2. Given a selection of 10 where 3 of the calls fail, then the 7 successes are applied, the 3
   failures stay selected, and a summary banner reads "7 deactivated, 3 could not be changed",
   with a per-row reason taken from the response `code` or "Could not be changed" for a network
   failure or 5xx. The current filter is reapplied, so under an `active` filter the 7 successes
   disappear and the 3 failures remain.
3. Given the member list is rendered, then the current user's row, any `owner` row and any row
   whose status is `invited` or `deactivated` has no selection control.
4. Given every call fails (network or 5xx), then no row changes state, the selection is
   preserved, and an inline error with a Retry control appears above the table; Retry reissues
   the calls for that preserved selection.
5. Given a non-admin, then the selection controls are not rendered; the existing endpoint
   already returns 403 `INSUFFICIENT_ROLE` per call if one is attempted.
6. Given more than 25 eligible rows on the current page, then the header checkbox selects the
   first 25 in current display order and disables the remaining row checkboxes with
   "Maximum 25 selected".
7. Given the user changes page or filter while a selection is active, then the selection clears.
8. Given the action is running, then the control is disabled and each row shows its own
   in-flight state until its call resolves.

## Design

Figma frame *Members / bulk deactivate*, reviewed with Meera Iyer and Ravi Menon on 2026-08-28.
Its content is transcribed here so this ticket stands on its own:

- **Selection:** a leading checkbox column. The header checkbox selects the first 25 selectable
  rows on the current page in display order. At the cap, remaining selectable rows are disabled
  with "Maximum 25 selected". Non-selectable rows render no checkbox at all, with a tooltip on
  hover giving the reason.
- **Action bar:** replaces the table header while a selection is active, showing "N selected",
  the *Deactivate selected* button and a Clear control.
- **In flight:** the action bar button shows a spinner and is disabled; each selected row dims
  and shows a small spinner in its status cell until its own call resolves.
- **All succeeded:** the action bar clears, rows show the new status, and a transient success
  banner appears above the table.
- **Partial failure:** a persistent banner above the table reading "7 deactivated, 3 could not
  be changed"; failed rows stay selected and show their coded reason, or "Could not be changed"
  for a network failure or 5xx, inline in the status cell.
- **Total failure:** an inline error block above the table with a Retry control; no row state
  changes and the selection is untouched. Retry reissues the preserved selection.

## Architecture

Component-local selection state in `src/features/members/MemberList.tsx`; no new state layer,
no new route, no schema change. The call fan-out with its concurrency limit lives in
`src/features/members/useMembers.ts` beside the existing single-member `setStatus`.

## Test approach

| Scenario | Level |
| --- | --- |
| Selectability rules: self, owner, invited, already-deactivated, >25 cap | unit, on the selection model |
| Fan-out honours the concurrency limit and aggregates per-call results | unit |
| Partial-failure banner and coded/fallback per-row reasons render from mixed results | unit, component |
| Active filter removes successes after partial completion while failures remain selected | unit, component |
| Total failure leaves every row unchanged; Retry reissues the preserved selection | unit, component |
| Selection clears on page or filter change | unit, component |
| A member-role user sees no selection controls | unit, component |

No new integration test: `PATCH /api/members/:id` and its 403 path are already covered by the
existing single-status tests, and this ticket does not change the endpoint. No end-to-end test.
Manual check of the action bar against the Figma frame by Ravi before merge.

## Test data

`workspaceWithMembers()` in `test/factories/member.ts` covers the mixed-role workspace,
including the owner rows needed for rule 2. A 30-member workspace for the cap case is generable
from the same factory in a loop.
