# ARC-455 — Put the Insights nav item behind a feature flag

**Type:** Chore  **Reporter:** Arjun Shetty (Eng)

Insights isn't ready for everyone yet. Put the nav item behind a flag so we can turn it on for
ourselves first and roll it out gradually after that.

Scope note: the `/insights` route handler already checks the same flag server-side and returns
404 when it is off, so this ticket is only the nav item in the sidebar. No route work.

We use the existing flag service. Flags are per workspace and platform admins flip them from
the admin console — no new tooling needed.
