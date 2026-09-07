# ARC-455 — Put the Insights nav item behind a feature flag

**Type:** Chore  **Reporter:** Arjun Shetty (Eng)

## Outcome

The Insights sidebar item renders only for workspaces where the `insights_nav` flag is on, so
Insights can be exercised internally before anyone else sees an entry point to it.

## In scope

The sidebar item only.

## Out of scope

The `/insights` route handler, which already checks the same flag server-side and returns 404
when it is off. No route work in this ticket.

## Configuration decisions

1. **Default: off**, for every existing workspace and for every workspace created from now on.
   Confirmed by Meera Iyer (Product), ARC-455 comment 2026-09-02: "off by default everywhere,
   including new signups — we turn it on deliberately, never by accident."
2. **Enabled at merge for three internal workspaces:** `ws_00001` (Arcline internal),
   `ws_00042` (demo), `ws_00108` (support sandbox). List provided by Arjun Shetty in the same
   thread.
3. **Who flips it:** platform admins only, through the existing admin console. No new tooling
   and no self-service toggle.
4. **Removal:** the flag comes out when Insights goes generally available, tracked as ARC-460.
   Not part of this ticket.

## Acceptance criteria

1. Given a workspace with `insights_nav` off, when a member opens the app, then the Insights
   item is absent from the sidebar and no space is reserved for it.
2. Given a workspace with `insights_nav` on, then the item renders in the sidebar and links to
   `/insights`.
3. Given a newly created workspace, then `insights_nav` is off.
4. Given the flag is flipped in the admin console, then the change takes effect for that
   workspace on the user's next page load, with no deploy.

## Verification

One unit test on the sidebar gate, covering the on and off cases. Manual check in staging on
one flagged and one unflagged workspace before merge. No end-to-end test.

## Test data

Two staging workspaces, one flagged and one not. Both exist.
