# ARC-668 — Spike: choose an e-mandate provider for SME auto-debit

**Type:** Spike  **Reporter:** Divya Menon (Product)

## Question this spike must answer

> Which single e-mandate provider passes all three hard gates below for SME auto-debit at our
> expected volume, and what would integrating with them cost us in engineering time?

A recommendation of **one provider, or none**. "None" is a complete and acceptable outcome: if
no candidate clears the gates, the spike says so and names what would have to change — a
threshold, the destination bank list, or the sponsor-bank arrangement — for one to pass. It
does not stretch to a recommendation the numbers do not support.

## Candidates

Three, fixed for this spike: **Razorpay**, **Cashfree**, **NPCI direct via our sponsor bank**.
Confirmed with Karthik Nair, 2026-09-01. No others are evaluated; adding one is a new spike.

## Comparison criteria

**Hard gates.** A candidate failing any of these three is eliminated, and no amount of strength
elsewhere brings it back:

1. **Bank coverage** — live e-mandate support for at least **12 of the 14** destination banks in
   the SME pipeline: HDFC, ICICI, SBI, Axis, Kotak, IndusInd, Yes, IDFC First, Federal, Bandhan,
   AU Small Finance, Union Bank of India, Bank of Baroda, Canara. A bank reachable only through
   a paper NACH fallback does not count as covered.
2. **Mandate registration success** — a written commitment to at least **85% first-attempt
   registration success** on that bank mix, plus per-failure reason codes returned to us.
3. **Onboarding and compliance** — sponsor-bank approval achievable within **6 weeks** with no
   change to our existing sponsor arrangement.

**Compared among the survivors**, and reported for each even when a gate has failed:

4. **Cost** — all-in, per mandate registration and per debit, priced at 5,000 registrations and
   15,000 debits a month.
5. **Integration surface** — API or redirect, sandbox available within 5 working days of signup,
   webhook-based status callbacks, and support for the mandate amendment and cancellation flows
   the product needs.

## Timebox

**Five working days**, one engineer, ending 2026-09-19. If a criterion cannot be settled in
that window, the spike closes reporting it as unknown rather than running over.

## What the spike does not do

- No integration, not even in a sandbox. Desk research, vendor documentation and vendor calls
  only. A sandbox proof-of-concept, if the recommendation calls for one, is a separate ticket.
- No commercial negotiation. Indicative pricing only.
- No code, and no change to any repository.

## Closing artefact

A one-page recommendation in the ticket: the five criteria as a table across the three
candidates with each gate marked pass or fail, then either the recommended provider with the
runner-up and why it lost, or a statement that no candidate passes with the specific gate each
one failed and what would have to change. Plus the open unknowns, and a rough integration size
for the recommended option (small / medium / large, with what drives it).

## Decision after the spike

Divya Menon decides, with Karthik Nair and the credit head, at the product review on
2026-09-22. The output of that decision is an implementation ticket, not a second spike.

## Access and setup needed

- Vendor documentation: public for two candidates; NPCI-via-sponsor-bank needs an introduction
  from Karthik Nair, who has committed to arranging it by 2026-09-08.
- The 14 destination banks are listed above; no further input is needed to apply gate 1.
- No environment, credentials or test data are required.
