# SME-114 — Show the bureau credit score on application review

**Type:** Story  **Reporter:** Divya Menon (Product)  **Epic:** SME lending pilot

## Outcome

An underwriter reviewing an SME loan application sees the applicant's bureau score and report
summary on the review screen, instead of looking it up in the bureau portal and copying it over.

**Actor:** underwriter. **Trigger:** opening an application in the review queue.

## In scope

- Server-side bureau report pull on the first review-screen open after an application reaches
  `submitted`. Reaching `submitted` makes the application eligible; it does not trigger an
  eager or background pull. Confirmed by Divya Menon (Product), SME-114 comment 2026-09-01:
  "pull when an underwriter first opens it — submitted is the gate, not a background trigger."
- Score and report summary displayed on the application review screen.
- Behaviour when the bureau is unavailable, slow, or returns no match.

## Out of scope

- **Any automated decision.** The score is displayed; it does not gate, score, reject or
  prioritise an application. Confirmed by Divya Menon and the credit head, 2026-09-01.
- Bulk or retrospective pulls for existing applications.
- Displaying the full bureau report PDF. Score, band, and the five summary fields below only.

## Business rules

1. **Consent.** A pull happens only when the application carries a recorded bureau-consent
   record (applicant id, timestamp, channel). The consent record is stored separately from the
   bureau report, linked by application id, and retained for audit for seven years. Confirmed
   by Rekha Iyer (Compliance),
   2026-08-29, in the SME-114 comment: "no consent record, no pull — this is a hard gate, and
   the consent record must be retrievable for audit for seven years."
2. **One pull per application per 30 days.** A repeat view reuses the stored report. Pulls are
   billed per call by the bureau.
3. **Retention: 90 days.** After that only the score, band and pull timestamp are kept and the
   rest of the report is deleted. Confirmed by Rekha Iyer (Compliance), SME-114 comment
   2026-08-29: "90 days for the full report, then trim to score and band — that is what the
   retention policy allows for bureau data under section 4.2, and I've checked it against this
   use case."
4. **Visibility.** Underwriters and credit managers see the score. Ops and support roles do not.
5. **Invalid applicant input.** A bureau 422 `INVALID_INPUT` renders "Score unavailable"
   without a Retry control because retrying unchanged input cannot succeed. The response's
   `field` is recorded in the server log and is not shown to the underwriter. Confirmed by
   Divya Menon (Product), SME-114 comment 2026-09-01: "don't expose field validation from the
   bureau; no retry until our application data changes."

## Contract

Transcribed in full below so this ticket stands on its own. Confirmed by the bureau's
integration lead, Sneha Bhat, in the SME-114 comment of 2026-08-27, which Karthik Nair
requested: "the shapes and error codes below are correct for v2 and are frozen for the pilot."

```
POST {bureau_base}/v2/reports
Auth:     mutual TLS, client certificate per environment
Headers:  Content-Type: application/json

Request:
  {
    "pan":         string,  required, 10 chars, uppercase
    "name":        string,  required, max 120
    "dob":         string,  required, YYYY-MM-DD
    "consent_ref": string,  required, our consent record id, echoed back
  }

Response 200:
  {
    "report_id":    string,        bureau's id for this pull
    "score":        integer,       300..900
    "band":         string,        one of "A" "B" "C" "D" "E"
    "generated_at": string,        ISO-8601 UTC
    "summary": {
      "total_active_accounts":   integer,  >= 0
      "total_outstanding_paise": integer,  >= 0, integer paise
      "dpd_max_12m":             integer,  0..999, worst days-past-due in the last 12 months
      "enquiries_6m":            integer,  >= 0, bureau enquiries in the last 6 months
      "oldest_account_months":   integer   >= 0, age of the oldest credit line
    }
  }

Response 404  { "code": "NO_MATCH" }        applicant not found in the bureau
Response 422  { "code": "INVALID_INPUT", "field": string }
Response 429  { "code": "RATE_LIMITED" }    with a Retry-After header, seconds
Response 5xx  no body guaranteed

Latency: p95 1.9s, p99 6s, per the bureau's published SLA
```

**Availability:** live in the bureau's sandbox now; production access on 2026-09-15.
Sandbox credentials and the client certificate are owned by Karthik Nair, who has committed to
providing them by 2026-09-05 (SME-114 comment, 2026-08-27).

## Agreed assumptions

| Assumption | Status | Agreement record | If wrong |
| --- | --- | --- | --- |
| A pull that times out at 8s shows "Score unavailable — retry" with a manual retry, and the underwriter may proceed without it | Agreed | Divya Menon (Product), SME-114 comment 2026-09-01: "never block the review on the bureau; show it's missing and let them carry on" | Blocking the review on a third party would stall the pilot whenever the bureau is slow |
| 404 NO_MATCH is a normal outcome, shown as "No bureau record found", not an error | Agreed | Divya Menon (Product), SME-114 comment 2026-09-01, same thread: "a thin-file applicant is a normal SME case, don't dress it up as a failure" | Treating it as an error would train underwriters to ignore the panel |

## Acceptance criteria

1. Given a submitted application with a consent record and a bureau match, when an underwriter
   opens it, then the score, band and five summary fields are shown with the pull timestamp.
2. Given no consent record, then no pull is made and the panel reads "Consent not on file",
   with no error state.
3. Given the bureau returns 404 `NO_MATCH`, then the panel reads "No bureau record found".
4. Given the bureau does not respond within 8 seconds, or returns 5xx or 429, then the panel
   reads "Score unavailable" with a Retry control, and the rest of the review screen works.
5. Given a report was pulled for this application within 30 days, then the stored report is
   shown with its original pull timestamp and no new call is made.
6. Given a user in an ops or support role, then the panel is not rendered and the API returns
   403.
7. Given a pull succeeds, then a separate audit record stores the application id, `consent_ref`
   and pull timestamp and remains retrievable for seven years.
8. Given a stored report is older than 90 days, then only score, band and pull timestamp remain
   in the bureau-report record and the panel renders from those alone; the separate consent
   audit record from AC7 is unaffected.
9. Given the bureau returns 422 `INVALID_INPUT`, then the panel reads "Score unavailable"
   without a Retry control, the response field is logged server-side, and the rest of the
   review screen remains usable.

## Architecture

New `bureau` client module behind an interface, so the sandbox and a fake can be swapped in
tests. The pull is server-side only; no bureau credential reaches the browser. The report is
stored against the application, not the applicant. A typed fake implementing the same interface
lands in the first commit so the review screen can be built before sandbox access arrives —
this is real work and is in the estimate.

## Design

Figma frame *SME review / bureau panel*, reviewed with Divya Menon and two underwriters on
2026-08-31. Its content is transcribed here so this ticket stands on its own:

- **Loading:** panel skeleton in place, the rest of the review screen fully interactive.
- **Populated:** score and band as the heading, the five summary fields as a labelled list, the
  pull timestamp in small text beneath.
- **Consent not on file:** the panel renders the message only, with no retry and no error styling.
- **No bureau record found:** same treatment as consent-missing, different message.
- **Unavailable:** message plus a Retry control; retrying re-issues the pull and returns to
  loading.
- **Invalid input:** "Score unavailable" without a Retry control; the rest of the review screen
  remains interactive.
- **Role-hidden:** the panel is not rendered at all and no space is reserved for it.

## Test approach

| Scenario | Level | Data |
| --- | --- | --- |
| Consent gate, 30-day reuse window, 90-day trim, role visibility | unit | fixtures |
| Client maps 404 / 422 / 429 / timeout / 5xx to the documented panel states | integration, against the fake | fake responses |
| Request and response shapes match the contract recorded above | contract, against the fake and the sandbox | the contract in this ticket |
| Panel renders all seven states | unit, component | fixtures |
| One live sandbox pull per environment before the pilot | manual, Karthik + author | sandbox credentials |

## Test data

Consent records: generable. Applications in `submitted`: generable. Bureau responses: the fake
covers all documented outcomes, including every error code above. Sandbox credentials and the
client certificate **depend on Karthik Nair, committed for 2026-09-05** — needed for the manual
check, not to start.
