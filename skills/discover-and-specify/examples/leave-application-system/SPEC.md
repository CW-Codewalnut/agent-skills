# Specification: Employee Leave Application System

> Example artifact for the `discover-and-specify` skill.

## Status

- State: Ready for Approval
- Owner: HR / People Operations
- Approver: HR policy owner (mandatory pre-implementation approval; pending)
- Last updated: 2026-08-25
- Requirements readiness: [`98/100`](READINESS.md)
- Exit status: Ready
- Source request: “We need a system for employees to apply for leave.”

## Executive summary

The organization wants permanent employees to apply for casual or sick leave through a system. HR owns the complete business process, policy, HRIS data, and official leave calendar. HR will publish the authoritative leave calendar and policy document through the HRIS. The leave year is January through December. Each eligible employee receives 18 casual-leave days and 12 sick-leave days per leave year. Mid-year entitlements accrue monthly at 1.5 casual and 1 sick day, including the effective month when permanent status begins by the 15th and otherwise beginning the following month. Direct managers approve ordinary requests; HR decides policy exceptions first. Delegated or next-level managers provide approval coverage. Casual leave requires two calendar months’ notice and permits a maximum annual carry-forward of 10 unused days. Sick leave is exempt from advance notice, expires at year-end, and requires a doctor certificate when it exceeds two working days charged to sick leave. Certificates may be PDF, JPG, or PNG up to 10 MB and are due with the request or within five working days. Only authorized HR staff may view certificate contents; direct managers see only evidence status. India HR/legal has validated a 15-day retention period after request closure, followed by automatic content deletion.

This draft establishes a deliberately narrow discovery boundary: capture and track an eligible employee’s leave request, enforce confirmed policy and balance rules, route ordinary and exceptional approvals, and collect protected medical evidence. HR has accepted this specification as the structured policy baseline and will publish a human-readable policy derived from it. Payroll, attendance, team-calendar synchronization, and policy administration remain outside the first release.

No implementation should begin until the readiness gates pass and the HR policy owner formally approves this version. The policy content is authoritative, but residual measurement, technical-risk, and operational-maintenance decisions remain.

## Outcomes and success measures

| ID | Outcome | Measure | Target | Status |
|---|---|---|---|---|
| OUT-001 | Permanent employees can submit eligible casual- and sick-leave requests through a consistent channel | Percentage of in-scope requests submitted through the system | At least 90% | Confirmed target |
| OUT-002 | Employees can determine the current state of their submitted requests | Percentage of requests whose current state is visible to the requester | 100% of retained requests, subject to service availability | Confirmed target |
| OUT-003 | Direct managers and HR receive the information needed for their authorized decisions | Ordinary decisions completed within two working days; routing-error rate | At least 95%; fewer than 1% | Confirmed targets |

DEC-019 establishes the first 30 calendar days after production launch as the baseline period for all four measures; DEC-021 confirms the subsequent monthly reporting contract.

After the baseline, HR reports the measures monthly from application audit events and authoritative HRIS records. Adoption is in-scope requests submitted through the system divided by all in-scope leave requests. Ordinary decision time runs from entry into `Manager Review` to the recorded decision and counts only published working hours. Visibility is successful authoritative status retrievals divided by valid retained-request status attempts. Routing errors are requests assigned to an ineligible approver divided by submitted requests. Approved maintenance and test data are excluded; results based on fewer than 30 requests are marked provisional.

## Measurement and service experience

Tracing is classified at the capability or journey level. Every production capability retains Basic operational observability, while Outcome or Diagnostic tracing is limited to evidence that supports a named HR, service, privacy, or operational decision. No exhaustive clickstream is required.

### Tracing classification

| Capability or journey | Tier | Rationale | Decision enabled | Owner | Review point |
|---|---|---|---|---|---|
| Save a draft | Basic | No independent product decision depends on detailed draft interactions | Diagnose save failures | IT | Operational incident review |
| Submit and view a leave request | Outcome | Directly supports adoption and employee status-visibility outcomes | Improve channel adoption or requester visibility | HR / People Operations | Baseline plus monthly review |
| Route and decide a request | Diagnostic | Critical journey with approval-time and routing-error targets | Correct routing rules, delegation, or operational capacity | HR / People Operations | Baseline plus monthly review |
| Supply and govern medical evidence | Diagnostic | Material privacy, retention, and policy-compliance risk | Correct access, evidence, retention, or deletion controls | HR and privacy owner | Continuous control monitoring and quarterly review |
| Allocate, carry forward, expire, adjust, or restore balances | Basic | Correctness is governed by deterministic rules, audit, reconciliation, and acceptance tests; no separate usage decision is defined | Diagnose and correct operational failures | HR data owner and IT | Reconciliation and incident review |
| Amend, withdraw, or cancel a request | Basic | These are recovery paths without a separate confirmed product outcome | Diagnose failed state or balance recovery | HR / People Operations and IT | Operational incident review |
| Consume policy, calendar, hierarchy, and delegation publications | Diagnostic | Critical dependency whose stale or incorrect data can invalidate policy and routing | Correct source publications, synchronization, or fallback behavior | HR data owner and IT | Continuous monitoring and monthly service review |

### Measurement contract

| Trace ID | Requirement or journey | Expected behavior or outcome | Minimum evidence | Measure and guardrail | Baseline or target | Owner | Decision |
|---|---|---|---|---|---|---|---|
| MT-001 | OUT-001; FR-002 | Eligible requests use the system | Authoritative submitted-request event plus HRIS population | In-scope adoption; exclude test and approved maintenance data | First 30 calendar days; target at least 90% | HR / People Operations | Improve rollout, access, or request journey |
| MT-002 | OUT-002; FR-003 | Requesters can retrieve the current authoritative state | Valid status attempt and retrieval result | Visibility rate; service availability is a guardrail | First 30 calendar days; target 100% subject to availability | HR / People Operations | Correct status access or service reliability |
| MT-003 | OUT-003; FR-004, FR-011, FR-012, FR-024 | Authorized decisions complete promptly and route correctly | `Manager Review` entry, assignment versions, decision event, working calendar, and reason codes | Working-time decision rate and ineligible-assignee rate | First 30 calendar days; at least 95% within two working days and below 1% routing errors | HR / People Operations | Correct workflow, delegation, assignment, or capacity |
| MT-004 | NFR-001, NFR-006; FR-010, FR-019, FR-023 | Medical evidence remains restricted and is erased on schedule | Authorized and denied access audit, evidence-status change, closure, erasure, key-destruction, and backup-expiry evidence | Access-control and erasure compliance; certificate content must never enter telemetry | 100% of covered access and retained evidence | HR and privacy owner | Suspend or correct a failing privacy control and investigate exposure |
| MT-005 | FR-020, FR-024; NFR-002 | Authoritative publications and delegation changes are consumed reliably | Publication version, webhook/polling receipt, synchronization result, cache/fail-closed state, and recovery event | Integration availability, freshness, reassignment correctness, and unresolved failure guardrails | 99.9% API availability; correctness targets follow requirement acceptance criteria | HR data owner and IT | Correct source data, synchronization, fallback, or operations |

### Telemetry governance and verification

- The contract uses semantic business state transitions and existing audit or HRIS evidence; it does not require collection of every click, view, or field interaction.
- Certificate contents, filenames, free text, and medical details must never enter product telemetry or aggregate reports.
- Existing authorization, audit, retention, deletion, and India privacy controls apply to measurement source records; reports expose only the minimum aggregate or attributable operational evidence required by the named owner.
- NFR-007 defines formula, exclusion, small-sample, reconciliation, late-event, and restatement behavior. Instrumentation acceptance verifies event semantics, completeness, duplication, ordering, and retry behavior against authoritative state before launch.

## Discovery frame

### Problem or opportunity

The phrase “apply for leave” suggests that the current request process is absent, fragmented, or unsuitable, but no evidence about the present process has been provided.

### Recommended discovery boundary

Discover the rules and workflow required for a permanent employee to create, submit, view, amend, or withdraw a casual- or sick-leave request, for the employee’s direct manager to decide an ordinary request, and for HR to decide policy exceptions.

### Evidence available

- The source request quoted in this document.
- Stakeholder confirmation that HR owns the policy.
- Stakeholder summary of supported leave types, eligibility, notice, carry-forward, and medical-evidence rules.
- Stakeholder acceptance of the accelerated discovery defaults recorded in DEC-009.

### Evidence required

- Published human-readable HR policy derived from this structured baseline.
- Field-level HRIS API schema and deployment configuration produced during technical design.
- Employee population and organizational structure.
- Source of truth for identity, reporting lines, leave balances, holidays, and work schedules.
- Applicable privacy, employment, record-retention, and accessibility obligations.
- Operational owner and designated specification approver.

## Scope

### Provisionally in scope

- Authenticated permanent employees creating and submitting casual- or sick-leave requests.
- Capturing the minimum information required by the applicable policy.
- Enforcing the confirmed notice and medical-evidence rules, including evidence format, size, and submission window.
- Applying the confirmed casual-leave carry-forward cap and sick-leave expiry at the calendar-year boundary once processing details are resolved.
- Allocating full-year and confirmed monthly prorated entitlements.
- Showing a requester the status of their own requests.
- Routing an ordinary submitted request to the employee’s direct manager and a policy exception to HR.
- Recording and communicating a decision.
- Retaining an audit trail for material request and decision events.
- Supporting half-day leave units for requests, balances, allocation, and restoration.
- Returning invalid evidence for correction after HR verification and malware scanning.
- Blocking overlapping or insufficient-balance ordinary requests while allowing HR-approved exceptions.
- Supporting pre-approval cancellation by employees and post-approval cancellation with manager confirmation and exactly-once balance restoration.

The policy boundary and behavior are confirmed through DEC-002–DEC-018. Requirements remain candidates until formal specification approval.

### Out of scope for the first release

- Monthly accrual or other entitlement mechanisms beyond the confirmed annual allocation.
- Payroll or attendance changes.
- Team-calendar synchronization.
- Workforce scheduling or coverage planning.
- Additional approval stages beyond HR exception review followed by manager review.
- Policy configuration and jurisdiction-specific behavior.
- Mobile applications, offline use, or employee self-service beyond leave requests.

These exclusions are confirmed by DEC-011. Any later inclusion requires a separately approved scope change.

## Stakeholders and actors

| Actor | Goal | Responsibility | Authority | Status |
|---|---|---|---|---|
| Employee | Request leave and understand its disposition | Provide accurate request information | May create and manage their own request, subject to policy | Assumption |
| Direct manager | Decide an employee’s ordinary leave request consistently | Review non-medical request facts and evidence-satisfaction status, then record a decision | Approves ordinary requests for direct reports; cannot view doctor-certificate contents | Confirmed by stakeholder |
| HR / People Operations | Own the complete leave business process | Publish and interpret policy/calendar, own HRIS data, decide exceptions, verify evidence, govern records, and own service outcomes | Sole business-process, policy, calendar, and HRIS data owner | Confirmed by stakeholder |
| HRIS publisher | Publish authoritative leave information | Publish the official leave calendar and policy document through HRIS with controlled versions | HR owns publication and source data | Confirmed by stakeholder; publication contract pending |
| IT | Operate the technical system | Availability, integrations, access administration, recovery, and technical support | Technical owner | Confirmed by accepted default |
| HR policy owner | Approve the specification | Review policy correctness, requirements, and residual policy risk | Designated specification approver | Confirmed by accepted default; approval not yet granted |

## Domain model

### Provisional terms

| Term | Working definition | Status |
|---|---|---|
| Leave request | An employee’s request to be absent for a specified period under a leave type | Assumption |
| Leave type | A policy-defined category of leave with its own eligibility and evidence rules | Assumption |
| Casual leave | Planned or personal absence governed by the casual-leave notice, entitlement, balance, and carry-forward rules in this baseline | Confirmed policy definition |
| Sick leave | Absence caused by illness, injury, treatment, or recovery, governed by the sick-leave entitlement, evidence, and expiry rules in this baseline | Confirmed policy definition |
| Working day | A day the employee is scheduled to work according to HR’s authoritative published calendar and that is chargeable to leave | Confirmed |
| Permanent employee | An employee whose authoritative HRIS employment classification is `Permanent` for the relevant effective date | Confirmed |
| Decision maker | The direct manager for an ordinary request or HR for a policy exception | Confirmed roles, sequencing, and fallback |
| Casual-leave balance | The HRIS-authoritative ledger balance for casual leave; up to 10 unused days may carry into the next calendar year | Confirmed |
| Sick-leave balance | The HRIS-authoritative ledger balance for sick leave; unused balance expires on December 31 | Confirmed |
| Leave year | The calendar year from January 1 through December 31 | Confirmed |
| Decision | An authorized approval, rejection, return, exception outcome, withdrawal, or cancellation associated with a request | Confirmed in principle; detailed transition effects open |
| Evidence status | `Not Required`, `Pending`, `Satisfied`, `Rejected`, or `Under Investigation`, maintained separately from certificate content | Confirmed |
| Leave unit | A full working day or half working day charged to the applicable balance | Confirmed |
| Overlapping request | A request whose charged working time intersects another non-terminal request for the same employee | Confirmed in principle; terminal-state treatment follows lifecycle rules |

### Provisional concepts and relationships

- An employee creates zero or more leave requests.
- A leave request identifies casual or sick leave and a requested period.
- A sick-leave request exceeding two working days charged to sick leave is associated with a doctor certificate.
- An employee has separate policy-governed casual- and sick-leave balances.
- Each eligible employee receives 18 casual-leave days and 12 sick-leave days per calendar year. Mid-year allocation is 1.5 casual and 1 sick day for each eligible month; the effective month counts when permanent status begins on or before the 15th.
- At the December 31/January 1 boundary, casual leave carries forward subject to a 10-day cap and unused sick leave expires.
- An ordinary submitted request is assigned to the employee’s direct manager.
- A request requiring a policy exception is referred to HR before manager review.
- When the direct manager is unavailable, an explicitly delegated manager decides; if none exists, the next-level manager decides.
- Decisions and material request changes produce audit events.
- Requests, balances, allocations, carry-forward, and restoration use half-day precision.
- Ordinary requests may not overlap another active request or exceed the available balance; HR may approve a policy exception.

### Candidate state model

```text
Draft -> Submitted -> Manager Review -> Approved
                |                   -> Rejected
                |                   -> Returned -> Submitted
                -> Exception Review -> Manager Review
Draft/Submitted/Returned -> Withdrawn
Approved -> Cancelled
```

The lifecycle states are confirmed in principle: `Draft`, `Submitted`, `Exception Review`, `Manager Review`, `Approved`, `Rejected`, `Returned`, `Withdrawn`, and `Cancelled`. Employees may cancel before approval. Cancelling an approved request requires manager confirmation, restores the balance exactly once, and preserves audit history. Terminal-state reopening remains open.

### Rules and invariants

- Only the employee or an authorized proxy may create a request for that employee.
- A request must have a supported leave type, start, and end before submission.
- Only the employee’s direct manager may record the ordinary request decision; only HR may record a policy-exception decision.
- Every decision and material state change must identify the actor and time.
- Only permanent employees are eligible for casual and sick leave.
- Casual leave requires two calendar months’ notice; sick leave is exempt. HR decides exceptions before manager review.
- At most 10 unused casual-leave days carry from one calendar year to the next; unused sick leave expires on December 31. Corrections use immutable HR adjustment transactions.
- The standard annual entitlement is 18 casual-leave days and 12 sick-leave days. Mid-year allocation is monthly at 1.5 casual and 1 sick day; the effective month counts for permanent status beginning by the 15th, otherwise allocation begins the next month.
- Sick leave exceeding two working days charged against the sick-leave balance requires a doctor certificate.
- Overlap, proration, workday, holiday, certificate-validation, amendment, investigation, and exception behavior follow the confirmed rules and authoritative HRIS publications in this specification.

## Scenarios

### SCN-001: Submit a complete leave request

- Outcome: A requester provides the required information and submits it for review.
- Actors: Employee; direct manager; HR for an exception.
- Trigger: The employee chooses to request leave.
- Preconditions: The employee is authenticated and eligible to use the capability.
- Candidate main flow:
  1. The employee selects a leave type and requested period.
  2. The system validates the known required fields and policy rules.
  3. The employee reviews and submits the request.
  4. The system records the submission and routes an ordinary request to the employee’s direct manager or a policy exception to HR before manager review.
  5. The system shows the employee the submitted state.
- Failure and recovery: When required information is missing or a known rule fails, submission is rejected with an actionable explanation and the entered draft remains available.
- Status: Hypothesis pending process and policy evidence.

### SCN-002: Decide a submitted request

- Outcome: The direct manager records an ordinary request decision, or HR records a policy-exception decision.
- Actors: Direct manager; employee; HR when a policy exception is requested.
- Trigger: An ordinary request is assigned to the employee’s direct manager, or an exception is referred to HR.
- Candidate main flow:
  1. The direct manager sees the ordinary request details and relevant policy information.
  2. The direct manager approves, rejects, or returns the ordinary request, subject to confirmed rules.
  3. The system records the decision and informs the employee.
- Alternate flow: When the request requires a policy exception, the system routes the exception to HR; HR records the exception decision before the request proceeds according to the confirmed process.
- Alternate flow: When the direct manager is unavailable, the system routes to an explicitly delegated manager or, when none exists, the next-level manager. If neither exists, HR manually assigns an authorized approver without becoming the ordinary approver.
- Failure and recovery: If the direct-manager relationship, substitute eligibility, or HR authority cannot be verified, the system must not record the decision and must surface the routing problem to HR.
- Status: Confirmed; effective-dated delegation maintenance and exactly-once reassignment are defined by DEC-021.

### SCN-003: Submit sick leave requiring medical evidence

- Outcome: A permanent employee supplies the required evidence for sick leave exceeding two charged working days.
- Actors: Employee; direct manager.
- Trigger: The employee submits a sick-leave request whose calculated duration exceeds two working days charged to sick leave.
- Candidate main flow:
  1. The system uses the employee’s work schedule and holiday calendar to determine that the request exceeds two charged working days.
  2. The system marks the evidence status `Pending` and requires a PDF, JPG, or PNG certificate no larger than 10 MB.
  3. The employee uploads the certificate with the request or within five working days after submission.
  4. The system stores the certificate so only authorized HR staff may view its contents.
  5. The system shows the direct manager only whether the evidence requirement is satisfied and routes the request without exposing certificate contents.
- Failure and recovery: If evidence is invalid or misses the five-working-day deadline, the system moves the request to `Returned`, explains the issue, and allows corrected evidence to be resubmitted. The employee may view or download their certificate while it is retained but may not delete it while it supports an active request or mandatory retention.
- Status: Confirmed for business behavior; storage, key, backup, replica, and role-provisioning enforcement remain technical design work.

### SCN-004: Process balances at the leave-year boundary

- Outcome: An eligible employee begins a new leave year with no more than 10 carried casual-leave days and no carried sick-leave days.
- Actors: Employee; HR policy owner; system owner.
- Trigger: The December 31/January 1 leave-year boundary is reached.
- Candidate main flow:
  1. The system obtains the employee’s authoritative unused casual- and sick-leave balances from the HRIS.
  2. The system carries forward the lesser of the unused casual-leave balance and 10 days.
  3. The system expires the unused sick-leave balance.
  4. The system records both calculations and makes the resulting balances visible to authorized users.
- Failure and recovery: If the source balance or leave-year configuration is unavailable, the system does not invent a balance and surfaces the failure to the operational owner for correction.
- Status: Confirmed; HRIS source, calculation precision, correction ledger, and recovery behavior are defined.

### SCN-005: Resolve overlap or insufficient balance

- Outcome: An ordinary request cannot consume unavailable or already-requested leave, while HR can explicitly decide a justified exception.
- Actors: Employee; HR; direct manager.
- Trigger: The employee submits a request that overlaps an active request or exceeds the authoritative available balance.
- Main flow:
  1. The system identifies the overlap or shortfall and blocks ordinary submission.
  2. The system explains the conflict without creating a negative balance.
  3. If the employee requests an exception, the request enters `Exception Review`.
  4. HR approves or rejects the exception before any manager review.
- Failure and recovery: If balance or overlap data cannot be verified, the system fails closed and creates an actionable integration exception.
- Status: Confirmed; HR exception audit and negative-balance reconciliation follow DEC-018.

### SCN-006: Cancel a leave request

- Outcome: The employee cancels unwanted leave and any approved balance deduction is restored once.
- Actors: Employee; direct manager.
- Trigger: The employee requests cancellation.
- Main flow:
  1. Before approval, the employee cancels the request directly and it enters `Cancelled`.
  2. After approval, the system requests confirmation from the authorized manager.
  3. On confirmation, the request enters `Cancelled`, the balance is restored exactly once, and the audit history is preserved.
- Failure and recovery: A retry must not restore the balance more than once; partial state/balance failure remains recoverable and visible to IT operations.
- Status: Confirmed.

## Decisions

### DEC-001: Leave policy ownership

- Date: 2026-08-24
- Status: Accepted
- Owner/approver: Stakeholder
- Context: An authoritative owner is required to supply and interpret the leave policy.
- Decision and rationale: HR owns the leave policy. This establishes the authority for policy content and interpretation but does not establish who approves individual requests, administers the system, or approves this specification.
- Consequences: Policy-dependent requirements must be validated with HR. The policy itself, exception authority, and request-approval roles remain outstanding.

### DEC-002: Initial leave-policy rules

- Date: 2026-08-24
- Status: Accepted with interpretation questions
- Owner/approver: Stakeholder on behalf of HR policy
- Context: The system requires a minimum policy baseline before eligibility and evidence behavior can be specified.
- Decision and rationale: The system manages casual and sick leave; all permanent employees are eligible; the notice period is two months; no more than 10 unused leave days carry forward each year; and sick leave longer than two days requires a doctor certificate. DEC-007 later defines these as working days charged to sick leave.
- Consequences: The system must represent employee classification, leave type, notice dates, balances, and medical evidence. D-014 through D-016 require further interpretation before these rules are implementation-ready.

### DEC-003: Rule applicability by leave type

- Date: 2026-08-24
- Status: Accepted
- Owner/approver: Stakeholder on behalf of HR policy
- Context: DEC-002 did not establish whether notice and carry-forward applied to each leave type.
- Decision and rationale: The two-month notice rule and maximum 10-day carry-forward apply only to casual leave. Sick leave is exempt from advance notice, and unused sick leave expires at the leave-year boundary.
- Consequences: Notice validation must branch by leave type. Year-end balance processing must cap casual-leave carry-forward at 10 days and reduce unused sick leave to zero. The exact date boundaries and operational calculation remain unresolved.

### DEC-004: Request and exception approval authority

- Date: 2026-08-24
- Status: Accepted
- Owner/approver: Stakeholder
- Context: The system needs authoritative routing and authorization rules for ordinary requests and policy exceptions.
- Decision and rationale: The employee’s direct manager approves ordinary casual- and sick-leave requests. HR approves exceptions to leave policy.
- Consequences: The system must obtain the authoritative direct-manager relationship, restrict ordinary decisions to that manager, identify exception requests, route them to HR, and distinguish an HR exception decision from the manager’s ordinary request decision. Delegation and sequencing remain unresolved.

### DEC-005: Annual leave entitlements

- Date: 2026-08-24
- Status: Accepted
- Owner/approver: Stakeholder on behalf of HR policy
- Context: Balance allocation requires a confirmed annual amount for each supported leave type.
- Decision and rationale: Each permanent employee receives 18 casual-leave days and 12 sick-leave days per leave year.
- Consequences: The system must maintain separate balances and allocate the two entitlements independently. DEC-006 resolves the leave year and requires mid-year proration; DEC-009 resolves the monthly formula and 15th-day boundary.

### DEC-006: Leave year and mid-year eligibility

- Date: 2026-08-24
- Status: Accepted with calculation details open
- Owner/approver: Stakeholder on behalf of HR policy
- Context: Annual allocation and year-end processing require a defined leave year and treatment for employees becoming permanent mid-year.
- Decision and rationale: The leave year is January 1 through December 31. Employees who become permanent during the year receive prorated casual- and sick-leave entitlements from their permanent-employment effective date.
- Consequences: Full entitlements are allocated for employees eligible for the complete calendar year; DEC-009 defines mid-year allocation as 1.5 casual and 1 sick day per eligible month with a 15th-day inclusion boundary.

### DEC-007: Medical-evidence duration basis

- Date: 2026-08-24
- Status: Accepted
- Owner/approver: Stakeholder on behalf of HR policy
- Context: “More than two days” must identify which days count before the certificate rule is testable.
- Decision and rationale: Count working days charged against the employee’s sick-leave balance. Weekends, company holidays, and other non-working days do not count unless they are scheduled working days and charged as sick leave.
- Consequences: The system needs an authoritative employee work schedule and holiday calendar. DEC-008 resolves role-based evidence access, DEC-009 resolves formats and timing, and DEC-010 resolves employee self-access and missed-deadline behavior. Verification and retention remain unresolved.

### DEC-008: Medical-evidence access boundary

- Date: 2026-08-24
- Status: Accepted
- Owner/approver: Stakeholder
- Context: Doctor certificates may contain sensitive medical information that direct managers do not need to decide an ordinary leave request.
- Decision and rationale: Only authorized HR staff may view doctor-certificate contents. Direct managers may see only whether the policy’s evidence requirement is satisfied.
- Consequences: Certificate content and verification status require separate authorization. Certificate reads and evidence-status changes must be auditable. DEC-009 resolves formats, size, and timing; DEC-010 resolves employee self-access and correction. Retention, final deletion, and verification procedure remain unresolved.

### DEC-009: Accelerated discovery defaults

- Date: 2026-08-24
- Status: Accepted
- Owner/approver: Stakeholder
- Context: The stakeholder requested a batched decision process and accepted all eight recommended defaults.
- Decision and rationale:
  - Mid-year entitlements accrue monthly at 1.5 casual and 1 sick day. The effective month counts when permanent status begins on or before the 15th; otherwise accrual begins the next month.
  - Casual-leave notice means two calendar months before the leave start date.
  - Certificate retention must use an explicit HR/legal-approved configurable period and must not be indefinite; the actual period remains open.
  - Certificates may be PDF, JPG, or PNG, must not exceed 10 MB, and are due with the request or within five working days.
  - HR decides policy exceptions before the direct manager makes the operational decision.
  - An explicitly delegated manager covers direct-manager absence; without a delegate, the next-level manager decides.
  - Request states are `Draft`, `Submitted`, `Exception Review`, `Manager Review`, `Approved`, `Rejected`, `Returned`, `Withdrawn`, and `Cancelled`.
  - The HRIS is authoritative for employee status, reporting relationships, and balances; the company calendar or scheduling system is authoritative for working days and holidays.
- Consequences: Previously open calculation, routing, lifecycle, and logical-source questions are resolved. DEC-010 later resolves missed evidence deadlines and operational ownership. Concrete source products and contracts, retention duration, and some lifecycle permissions remain open.

### DEC-010: Operational, outcome, and service defaults

- Date: 2026-08-24
- Status: Accepted
- Owner/approver: Stakeholder
- Context: The stakeholder accepted the next recommended-default batch without supplying the requested factual system and legal details.
- Decision and rationale:
  - Invalid evidence or evidence missing after five working days returns the request for correction and resubmission rather than permanently rejecting it.
  - Employees may view or download their own certificate while retained but may not delete it while it supports an active request or mandatory retention.
  - People Operations owns the service, IT owns technical operation, and the HR policy owner is the specification approver.
  - At least 90% of eligible requests should be submitted through the system; at least 95% of ordinary decisions should complete within two working days; routing errors must remain below 1%.
  - Monthly availability is 99.9%; p95 interactive response time is at most two seconds; RTO is four hours; RPO is one hour; accessibility is WCAG 2.2 AA; routing and decision notifications are initiated within five minutes.
- Consequences: Operational ownership, success targets, evidence correction, employee self-access, and primary service targets are specified. Jurisdiction, exact certificate retention, concrete source products, baselines, measurement definitions, maintenance windows, and notification delivery guarantees remain open.

### DEC-011: Remaining policy and first-release defaults

- Date: 2026-08-24
- Status: Accepted
- Owner/approver: Stakeholder
- Context: The stakeholder accepted all defaults that represented policy or scope choices. Factual legal and product values were not defaulted.
- Decision and rationale:
  - HR verifies certificate legibility, employee identity, practitioner identity, covered dates, and authenticity indicators. Every upload is malware-scanned before access.
  - Partial-day requests use half-day increments; balances and calculations use half-day precision.
  - Ordinary requests that overlap another active request or exceed available balance are blocked. Continuation requires HR exception approval, and no negative balance is created without that exception.
  - Employees may cancel before approval. Approved-request cancellation requires manager confirmation, restores balances exactly once, and preserves audit history.
  - Payroll, attendance, team-calendar synchronization, and policy administration are excluded from the first release and require separate approval to add later.
- Consequences: Evidence verification, partial-day units, overlap and balance failures, cancellation, and first-release boundaries are resolved. DEC-012 resolves India, DEC-013 resolves retention and HRIS ownership, and DEC-014 resolves closure and legal validation. Concrete products and some operational contracts remain open.

### DEC-012: Governing jurisdiction

- Date: 2026-08-25
- Status: Accepted
- Owner/approver: Stakeholder
- Context: Employment-record, privacy, and retention obligations depend on where employees are legally employed.
- Decision and rationale: All employees in scope are employed in India, so India is the governing jurisdiction for this capability.
- Consequences: HR/legal must determine the applicable India-specific certificate-retention, deletion, employee-rights, audit, and records obligations. No multi-country policy branching is required for the current scope.

### DEC-013: Certificate retention and HRIS ownership

- Date: 2026-08-25
- Status: Accepted
- Owner/approver: Stakeholder
- Context: Certificate deletion requires a concrete retention interval, and HRIS integration requires an accountable data owner.
- Decision and rationale: Retain doctor-certificate content for 15 days after the related request enters a closed state, then delete it automatically. Retain only the minimum non-medical audit record required for accountability. HR is the sole owner of HRIS employee, reporting-line, and leave-balance data.
- Consequences: Retention expiration must be calculated from the authoritative closure timestamp and deletion must be auditable and idempotent. DEC-014 resolves closure, reopening, and India legal validation. The HRIS product and interface remain unknown, but HR owns data quality, corrections, and access governance.

### DEC-014: Closure, legal validation, and authoritative publication

- Date: 2026-08-25
- Status: Accepted
- Owner/approver: Stakeholder on behalf of HR
- Context: The retention clock required closure semantics and India-specific validation; system rules also required an authoritative calendar and policy publication process.
- Decision and rationale:
  - `Rejected`, `Withdrawn`, and `Cancelled` requests close immediately.
  - An `Approved` request closes at the end of its final leave day.
  - Reopening removes the prior closure for retention purposes and starts a new 15-day period after the request closes again.
  - India HR/legal has validated the 15-day retention and minimum non-medical audit record.
  - HR owns the complete leave business process, HRIS data, policy, and leave calendar and will publish the official policy document and leave calendar through HRIS.
- Consequences: The retention clock and legal policy blocker are resolved. HR is accountable for publication, versioning, data quality, and business-process decisions. IT remains the technical operator under DEC-010. DEC-017 supplies the product-agnostic API contract; technical deletion enforcement remains design work.

### DEC-015: HRIS API and terminal approval fallback

- Date: 2026-08-25
- Status: Accepted
- Owner/approver: Stakeholder
- Context: The leave system needs a publication-consumption mechanism and an owner when no delegate or next-level manager exists.
- Decision and rationale: Consume HR’s official leave policy and calendar through a versioned HRIS API. When no delegate or next-level manager exists, route the request to HR for manual assignment of an authorized approver; HR does not become the ordinary approver merely by assigning one.
- Consequences: The integration style and terminal routing owner are confirmed. DEC-017 resolves the product boundary, API contract defaults, assignment controls, and availability target. DEC-016 resolves the meaning of day-15 soft deletion.

### DEC-016: Day-15 soft deletion and medical-content erasure

- Date: 2026-08-25
- Status: Accepted
- Owner/approver: Stakeholder
- Context: Recoverable soft deletion would conflict with the India HR/legal-validated requirement that doctor-certificate content become irretrievable after 15 days.
- Decision and rationale: After 15 days from request closure, soft-delete the certificate record while irretrievably destroying the certificate bytes or their dedicated encryption key. Retain only the minimum non-medical audit metadata. Physical backup cleanup may occur later only within a documented technical window approved by India HR/legal.
- Consequences: The application record can retain a deletion marker and non-medical audit metadata, but no UI, API, export, support, restore, or backup workflow may recover the medical content after the approved erasure boundary. D-034 is resolved; DEC-017 sets the backup-cleanup window, while implementation still requires a storage inventory and key-management design.

### DEC-017: Accepted integration, assignment, and backup defaults

- Date: 2026-08-25
- Status: Accepted
- Owner/approver: Stakeholder
- Context: The stakeholder accepted the remaining recommended defaults for HRIS integration, manual approver assignment, and physical backup cleanup.
- Decision and rationale:
  - Keep the specification independent of a particular HRIS product and require a REST/JSON API under `/api/v1`.
  - Authenticate system-to-system requests with OAuth 2.0 client credentials plus mutual TLS. Return the API version and an immutable publication ID with `effectiveFrom`, optional `effectiveTo`, `publishedAt`, and checksum or ETag metadata.
  - Notify consumers of publication changes by webhook, with hourly polling as recovery. A last verified applicable version may be used during a transient outage; if no applicable verified version exists, policy-dependent processing fails closed. Target 99.9% monthly API availability, with IT owning technical integration failures and HR owning source-data corrections.
  - HR may manually assign only an active employee carrying an HRIS-recognized people-manager or authorized-approver role. The requester cannot approve their own request. Assignment is due within one working day and records request ID, prior assignee, assigned approver, assigning HR user, reason, timestamp, and eligibility evidence.
  - Physically purge encrypted backup copies within 30 calendar days after day-15 byte deletion or cryptographic erasure. Medical content must remain irretrievable throughout that cleanup window.
- Consequences: D-005 is resolved at the requirements level without selecting a vendor. D-018 retains only amendment and reassignment behavior as an open operational question. Backup cleanup has a measurable outer boundary, while storage inventory and key-management implementation remain technical design work.

### DEC-018: Accepted policy and operational-control defaults

- Date: 2026-08-25
- Status: Accepted
- Owner/approver: Stakeholder on behalf of HR
- Context: Remaining readiness gaps concerned the authoritative policy baseline, request amendments, balance correction, suspected fraud, and emergency medical-record access.
- Decision and rationale:
  - HR accepts this specification as its structured policy baseline and will publish a human-readable policy generated from it. An omitted restriction must not be invented by the system; HR must add it through a controlled policy revision.
  - A change to leave type, dates, duration, evidence applicability, or exception status is material and restarts the applicable HR and manager approval sequence. Comment-only changes do not restart approval. Prior decisions and balance effects remain auditable, and recalculation is idempotent.
  - Only authorized HR balance administrators may create adjustment transactions. Each transaction records reason, source reference, before/after balance, amount, leave type, employee, actor, and timestamp; ledger history is immutable. An approved negative balance remains explicit and future entitlement credits offset it unless HR records another authorized adjustment.
  - Suspected fraudulent evidence moves to `Under Investigation` without automatic rejection and is visible only to designated HR evidence investigators and the privacy owner. Emergency certificate access requires a recorded reason, expires within four hours, notifies the privacy owner immediately, and creates a non-medical audit event. Managers see only evidence status.
- Consequences: D-002, D-015, and D-016 are resolved as requirements questions. Formal implementation approval remains separate. D-018 continues to track delegation maintenance and non-amendment reassignment behavior.

### DEC-019: Post-launch measurement baseline

- Date: 2026-08-25
- Status: Accepted
- Owner/approver: Stakeholder
- Context: The success targets require a defined baseline period before improvement and steady-state reporting can be interpreted.
- Decision and rationale: Use the first 30 calendar days after production launch as the baseline period for adoption, request-status visibility, ordinary decision time, and routing-error measures.
- Consequences: The baseline boundary is testable. Metric formulas, reporting cadence, exclusions, minimum sample treatment, and telemetry sources remain to be confirmed before the objective-and-outcomes gate can pass.

### DEC-020: Mandatory pre-implementation approval

- Date: 2026-08-25
- Status: Accepted
- Owner/approver: Stakeholder
- Context: Accepting the structured policy baseline does not itself authorize implementation.
- Decision and rationale: The HR policy owner must explicitly approve the final specification before implementation begins.
- Consequences: The approver and approval timing are confirmed. Once all non-approval gates pass, the specification may become `Ready for Approval / Ready`; until the approval record contains an approval decision and date for the final version, the approval gate still fails and implementation is not authorized.

### DEC-021: Accepted measurement, delegation, and privacy-control defaults

- Date: 2026-08-25
- Status: Accepted
- Owner/approver: Stakeholder
- Context: The remaining recommended questions addressed measurement consistency, delegation maintenance, technical protection of medical content, and the final approval sequence.
- Decision and rationale:
  - After the 30-day baseline, report success measures monthly using the formulas under Outcomes and success measures. Use application audit events plus authoritative HRIS records, exclude approved maintenance and test data, and label samples below 30 requests provisional.
  - HR maintains delegations in HRIS with effective start and end timestamps. Versioned webhook changes trigger re-evaluation; hourly polling provides recovery. Each active undecided request moves exactly once to the newly eligible approver, with the old and new assignment, reason, actor/system, timestamp, and source version audited and both employee and approver notified.
  - Encrypt every certificate with a unique data-encryption key protected by a managed key-encryption service. Day-15 erasure destroys the certificate bytes or its unique key. IT maintains a complete storage inventory and automated retention/access monitoring. Privileged evidence roles are just-in-time and time-bound; HR and the privacy owner review assignments quarterly.
  - The HR policy owner will formally approve the final specification before implementation, but no approval is recorded until an explicit dated decision is entered in the approval section.
- Consequences: D-006, D-007, and D-018 have confirmed controls and are no longer unaccepted high-impact uncertainties. Readiness may exceed the numeric threshold, but implementation remains prohibited until the formal approval record is completed.

## Candidate business rules

### BR-001: Decision authority

- Source: SCN-002, DEC-004.
- Statement: Only the employee’s direct manager may decide an ordinary leave request, and only HR may decide a policy exception.
- Status: Confirmed; HRIS reporting-line data, exception sequencing, fallback, and manual assignment apply.

### BR-002: Auditable state changes

- Source: Operational and employment-record risk; obligations unconfirmed.
- Statement: Each material request state change must record the request, prior and resulting state, actor, and timestamp.
- Status: Confirmed in principle; retention and sensitive-access rules are defined, while audit-event retention is a technical governance detail.

### BR-003: Eligible employees and leave types

- Source: DEC-002.
- Statement: Permanent employees are eligible to request casual leave and sick leave.
- Status: Confirmed; effective-dated HRIS classification is authoritative and ineligible submissions fail validation.

### BR-004: Notice period

- Source: DEC-002, DEC-003, DEC-009.
- Statement: A casual-leave request requires two calendar months’ advance notice. A sick-leave request is exempt, and HR decides any policy exception before manager review.
- Status: Confirmed.

### BR-005: Annual carry-forward cap

- Source: DEC-002, DEC-003.
- Statement: At each December 31/January 1 leave-year boundary, no more than 10 unused casual-leave days carry forward and all unused sick leave expires.
- Status: Confirmed; HRIS balances, year-boundary processing, half-day precision, and immutable corrections apply.

### BR-006: Doctor certificate for extended sick leave

- Source: DEC-002, DEC-007.
- Statement: A sick-leave request exceeding two working days charged against the sick-leave balance requires a doctor certificate; non-working days that are not charged do not count toward the threshold.
- Status: Confirmed; the versioned HRIS calendar and evidence rules apply.

### BR-007: Annual leave entitlement

- Source: DEC-005, DEC-006, DEC-009.
- Statement: Each eligible permanent employee receives 18 casual-leave days and 12 sick-leave days per calendar year. For mid-year eligibility, allocate 1.5 casual and 1 sick day for each eligible month, counting the effective month when permanent status begins on or before the 15th and otherwise starting the following month.
- Status: Confirmed.

### BR-008: Medical-evidence confidentiality

- Source: DEC-008.
- Statement: Doctor-certificate contents are visible only to authorized HR staff; direct managers receive only the evidence-satisfaction status needed for approval.
- Status: Confirmed; ordinary, employee, investigation, emergency, and retention access rules are defined; role provisioning remains technical design.

### BR-009: Approval fallback and sequencing

- Source: DEC-004, DEC-009, DEC-015.
- Statement: HR must decide a requested policy exception before manager review. An unavailable direct manager is replaced by an explicitly delegated manager or, if no delegate exists, the next-level manager. If neither exists, HR manually assigns an authorized approver without becoming the ordinary approver.
- Status: Confirmed; DEC-021 defines delegation maintenance and non-amendment reassignment.

### BR-010: Certificate submission constraints

- Source: DEC-009.
- Statement: A required doctor certificate must be PDF, JPG, or PNG, no larger than 10 MB, and submitted with the request or within five working days after submission.
- Status: Confirmed; verification, malware scanning, missed-deadline, investigation, and retention behavior are defined.

### BR-011: Evidence correction and employee access

- Source: DEC-010.
- Statement: Invalid or late required evidence returns the request for correction and resubmission. The employee may view or download their own retained certificate but may not delete it while it supports an active request or mandatory retention.
- Status: Confirmed; DEC-011 resolves verification, DEC-013 resolves duration, and DEC-014 resolves closure and legal validation. Technical deletion remains open.

### BR-012: Certificate verification and scanning

- Source: DEC-011.
- Statement: HR verifies certificate legibility, employee identity, practitioner identity, covered dates, and authenticity indicators; the system malware-scans every upload before any user can access it.
- Status: Confirmed; suspected-fraud escalation is defined, while scanning-product selection is technical design.

### BR-013: Half-day precision

- Source: DEC-011.
- Statement: Leave requests, balances, entitlements, carry-forward, deductions, and restorations use increments no smaller than half a working day.
- Status: Confirmed.

### BR-014: Overlap and available balance

- Source: DEC-011.
- Statement: An ordinary request may not overlap another active request or exceed the authoritative available balance. Only an HR-approved policy exception may permit continuation or a negative balance.
- Status: Confirmed in principle; negative-balance reconciliation remains open.

### BR-015: Cancellation and balance restoration

- Source: DEC-011.
- Statement: An employee may cancel before approval. Cancelling an approved request requires manager confirmation, restores deducted balance exactly once, and preserves audit history.
- Status: Confirmed.

### BR-016: Certificate retention and deletion

- Source: DEC-013, DEC-014, DEC-016.
- Statement: Doctor-certificate content is retained for 15 days after request closure. At expiry, the system soft-deletes the certificate record and irretrievably destroys the certificate bytes or their dedicated encryption key; only a deletion marker and the minimum non-medical audit metadata remain. Rejected, withdrawn, and cancelled requests close immediately; approved requests close after their final leave day; reopening restarts the retention lifecycle.
- Status: Confirmed and validated by India HR/legal; DEC-016 defines soft deletion as record-level deletion plus irreversible medical-content erasure. Technical enforcement remains open.

### BR-017: Authoritative HR publication

- Source: DEC-014, DEC-015, DEC-017.
- Statement: HR owns and publishes the official leave policy document and leave calendar through a versioned HRIS API; downstream behavior must use the applicable published version.
- Status: Confirmed; DEC-017 defines the product-agnostic API, authentication, version/effective-date metadata, change notification, recovery polling, availability, fallback, and ownership contract. Field-level schema remains design work.

### BR-018: Material amendment approval reset

- Source: DEC-018.
- Statement: Changing leave type, dates, duration, evidence applicability, or exception status restarts the applicable HR and manager approval sequence; changing comments alone does not. Prior decisions and balance effects remain immutable and any recalculation is idempotent.
- Status: Confirmed.

### BR-019: Immutable balance adjustments

- Source: DEC-018.
- Statement: Only authorized HR balance administrators may correct a balance through an immutable adjustment transaction containing the employee, leave type, amount, before/after balance, reason, source reference, actor, and timestamp. Approved negative balances remain explicit and are offset by future credits unless another authorized adjustment is recorded.
- Status: Confirmed.

### BR-020: Restricted investigation and emergency access

- Source: DEC-008, DEC-018.
- Statement: Suspected fraudulent medical evidence enters `Under Investigation` without automatic rejection. Only designated HR evidence investigators and the privacy owner may view it. Emergency access requires a reason, expires within four hours, immediately notifies the privacy owner, and is audited without exposing medical content to managers.
- Status: Confirmed.

### BR-021: Delegation synchronization and reassignment

- Source: DEC-017, DEC-021.
- Statement: HRIS is authoritative for effective-dated delegations. A verified change causes each active undecided request to move exactly once to the currently eligible approver, with full reassignment audit and notifications; webhook delivery is backed by hourly polling.
- Status: Confirmed.

### BR-022: Success-measure calculation

- Source: OUT-001, OUT-002, OUT-003, DEC-019, DEC-021.
- Statement: Measures use the confirmed baseline, monthly cadence, formulas, authoritative telemetry, exclusions, and provisional-sample rule documented under Outcomes and success measures.
- Status: Confirmed.

### BR-023: Certificate encryption and privileged-role governance

- Source: DEC-016, DEC-017, DEC-018, DEC-021.
- Statement: Each certificate uses a unique data-encryption key protected by managed key encryption; IT inventories all storage and monitors retention/access automatically; privileged evidence access is just-in-time and time-bound, with quarterly HR/privacy review.
- Status: Confirmed.

## Candidate functional requirements

These requirements illustrate the likely capability and are not approved obligations.

### FR-001: Save a leave-request draft

- Source: OUT-001, SCN-001.
- Statement: When an authenticated employee enters leave-request information, the system shall allow that employee to save it without submitting it for decision.
- Business result: An employee can prepare a request without triggering approval prematurely.
- Acceptance criteria:
  - Given an authenticated employee and valid minimum draft data, when the employee saves, then the system retains the draft and does not route it for review.
- Failure behavior: The system explains fields that cannot be saved and preserves valid entered data where safe.
- Verification: Functional test.
- Status: Candidate.

### FR-002: Submit a leave request

- Source: OUT-001, SCN-001.
- Statement: When an authenticated employee submits a request containing all policy-required information, the system shall record the submission and make it available to the authorized review process.
- Business result: The leave request enters a consistent decision workflow.
- Acceptance criteria:
  - Given an eligible employee and a request satisfying all confirmed rules, when the employee submits it, then the request receives a stable identifier, enters the submitted state, and is routed exactly once.
  - Given a request that violates a confirmed rule, when the employee attempts submission, then the request remains unsubmitted and the system identifies the rule that prevented submission.
- Failure behavior: A routing failure must not create an ambiguous duplicate submission; the employee sees a recoverable status.
- Verification: Functional, integration, and failure-injection tests.
- Status: Candidate; the structured policy baseline and routing rules are confirmed, while formal specification approval remains pending.

### FR-003: View own request status

- Source: OUT-002.
- Statement: When an authenticated employee views a request they own, the system shall show its current state and latest recorded decision information permitted by policy.
- Business result: Employees can understand request progress without relying on an informal channel.
- Acceptance criteria:
  - Given an employee with a submitted request, when that employee opens it, then the displayed state matches the authoritative stored state.
  - Given a different employee without authorized access, when they request the record, then no request information is disclosed.
- Failure behavior: If status cannot be retrieved, the system reports that it is temporarily unavailable without displaying stale data as current.
- Verification: Functional and access-control tests.
- Status: Candidate.

### FR-004: Record a decision

- Source: OUT-003, SCN-002, BR-001, BR-002, DEC-004.
- Statement: When the employee’s direct manager records an allowed decision for an ordinary submitted request, or HR records an exception decision, the system shall record the authorized decision, apply the corresponding state transition, and create an audit event.
- Business result: Decisions are authoritative, visible, and attributable.
- Acceptance criteria:
  - Given an ordinary submitted request and the employee’s verified direct manager, when the manager records an allowed decision, then the state changes once and the audit event identifies the manager, time, and disposition.
  - Given a request requiring a policy exception and an authorized HR actor, when HR records the exception decision, then the exception outcome and audit event are associated with the request without misrepresenting HR as the employee’s direct manager.
  - Given an unauthorized actor, when they attempt a decision, then the state remains unchanged and the attempt is handled according to the security policy.
- Failure behavior: A partial failure must not leave the displayed request state inconsistent with its recorded audit history.
- Verification: Functional, authorization, concurrency, and recovery tests.
- Status: Candidate; policy, identity source, transitions, and routing behavior are confirmed, subject to formal approval.

### FR-005: Enforce employee eligibility

- Source: BR-003, DEC-002.
- Statement: When an employee attempts to submit casual or sick leave, the system shall verify that the employee is classified as permanent by the authoritative employee source.
- Business result: Leave is requested only by employees eligible under HR policy.
- Acceptance criteria:
  - Given an employee authoritatively classified as permanent, when they submit a policy-compliant casual- or sick-leave request, then eligibility validation succeeds.
  - Given an employee not classified as permanent, when they attempt submission, then the request remains unsubmitted and the system explains that they are not eligible under the policy.
- Failure behavior: If classification cannot be verified, the system must not infer permanent status and must provide a recoverable error path.
- Verification: Functional and employee-source integration tests.
- Status: Candidate; effective-dated HRIS employment classification is authoritative.

### FR-006: Require medical evidence for extended sick leave

- Source: BR-006, BR-010, SCN-003, DEC-002, DEC-007, DEC-009.
- Statement: When a permanent employee submits sick leave exceeding two working days charged against the sick-leave balance, the system shall require a doctor certificate.
- Business result: Extended sick-leave requests contain the evidence required by HR policy.
- Acceptance criteria:
  - Given sick leave containing exactly two charged working days, when the employee submits it, then a doctor certificate is not required by BR-006.
  - Given sick leave containing three charged working days, when no doctor certificate is supplied, then the request is not accepted as complete and the missing evidence is identified.
  - Given sick leave containing three charged working days and an acceptable certificate is supplied, when the employee submits it, then the evidence requirement succeeds.
  - Given a request spanning more than two calendar days but containing no more than two charged working days, when the employee submits it, then a doctor certificate is not required by BR-006.
  - Given a required certificate in PDF, JPG, or PNG format at or below 10 MB, when uploaded within five working days of submission, then the file constraints and deadline validation succeed.
  - Given a required certificate with another format, over 10 MB, or submitted after the deadline, when upload is attempted, then it is not marked satisfied and the system explains the violated rule.
- Failure behavior: A failed upload preserves the request without falsely marking its evidence complete.
- Verification: Boundary, upload-failure, access-control, and functional tests.
- Status: Candidate; source contract, verification, deadline, investigation, retention, and privacy behavior are confirmed; technical enforcement remains.

### FR-007: Apply annual carry-forward cap

- Source: BR-005, SCN-004, DEC-002, DEC-003.
- Statement: At the December 31/January 1 leave-year boundary, the system shall carry forward no more than 10 unused casual-leave days and shall expire all unused sick leave.
- Business result: New-year balances comply with HR policy.
- Acceptance criteria:
  - Given an authoritative unused balance below 10 days, when carry-forward runs, then the full unused balance carries forward.
  - Given an authoritative unused balance of 10 days, when carry-forward runs, then 10 days carry forward.
  - Given an authoritative unused balance above 10 days, when carry-forward runs, then exactly 10 days carry forward and the excess does not.
  - Given any positive unused sick-leave balance, when year-end processing runs, then zero sick-leave days carry forward.
- Failure behavior: Missing or conflicting source balances stop automatic calculation and create an actionable operational exception.
- Verification: Boundary, integration, idempotency, and recovery tests.
- Status: Blocked by D-015.

### FR-008: Enforce notice period

- Source: BR-004, SCN-001, DEC-002, DEC-003, DEC-009.
- Statement: When an employee submits casual leave, the system shall verify that its start date is at least two calendar months after submission; it shall not apply that notice rule to sick leave.
- Business result: Requests comply with HR’s advance-notice rule.
- Acceptance criteria:
  - Given a request exactly on the permitted boundary, when it is submitted, then the notice validation succeeds.
  - Given a request inside the prohibited notice window without an allowed exception, when it is submitted, then it remains unsubmitted and the system explains the applicable rule.
  - Given a sick-leave request, when it is submitted, then the system does not reject it for failing the casual-leave notice rule.
- Failure behavior: If the relevant calendar or policy configuration is unavailable, the system must not silently accept a request as compliant.
- Verification: Boundary, calendar, exception, and functional tests.
- Status: Candidate.

### FR-009: Allocate annual leave entitlements

- Source: BR-007, DEC-005, DEC-006, DEC-009.
- Statement: For each calendar leave year, the system shall allocate a full-year eligible employee 18 casual and 12 sick days; for mid-year eligibility it shall allocate 1.5 casual and 1 sick day per eligible month, counting the effective month for dates on or before the 15th and otherwise beginning the next month.
- Business result: Eligible employees begin each applicable leave period with policy-compliant, independently managed balances.
- Acceptance criteria:
  - Given an eligible permanent employee entitled to a full leave year, when annual allocation runs, then 18 casual-leave days and 12 sick-leave days are allocated to separate balances.
  - Given an employee who becomes permanent on or before a month’s 15th, when allocation runs, then that month and each remaining month count toward entitlement.
  - Given an employee who becomes permanent after a month’s 15th, when allocation runs, then entitlement begins with the following month.
  - Given allocation is retried for the same employee and leave year, when processing completes, then the entitlement is not duplicated.
  - Given an employee whose eligibility or proration cannot be determined, when allocation runs, then the system does not invent a balance and creates an actionable exception.
- Failure behavior: A partial allocation must not leave one balance presented as complete while the other failed without an explicit recoverable status.
- Verification: Boundary, idempotency, eligibility-integration, and recovery tests.
- Status: Candidate; HRIS and correction contracts are confirmed; employment-status changes use the applicable effective-dated HRIS classification.

### FR-010: Restrict access to doctor certificates

- Source: BR-008, DEC-008, SCN-003.
- Statement: The system shall authorize certificate-content access separately from evidence-status access, permitting only authorized HR staff to view certificate contents and permitting direct managers to view only the evidence-satisfaction status.
- Business result: Ordinary approvers can make policy-compliant decisions without unnecessary access to sensitive medical information.
- Acceptance criteria:
  - Given an authorized HR user and a request containing a doctor certificate, when the HR user opens the evidence, then the certificate content is available and the access is audited.
  - Given the employee’s direct manager, when the manager views the request, then the manager can see whether required evidence is satisfied but cannot retrieve certificate content or metadata that reveals medical details.
  - Given any other unauthorized user, when certificate content is requested directly or indirectly, then no content is disclosed and the denied attempt is handled according to the security policy.
  - Given HR changes the evidence-satisfaction status, when the update succeeds, then the actor, time, prior status, resulting status, and related request are audited.
- Failure behavior: If authorization or evidence status cannot be verified, certificate content remains unavailable and the request does not falsely display evidence as satisfied.
- Verification: Role-based access-control, direct-object-reference, API, audit, and failure tests.
- Status: Candidate; ordinary and emergency access are confirmed, while technical role provisioning and audit-retention configuration remain.

### FR-011: Route policy exceptions before manager review

- Source: BR-009, DEC-004, DEC-009, SCN-002.
- Statement: When a submitted request requires a policy exception, the system shall place it in `Exception Review`, route it to authorized HR staff, and enter `Manager Review` only after HR approves the exception.
- Business result: Direct managers decide operational feasibility only after HR establishes policy acceptability.
- Acceptance criteria:
  - Given a request requiring an exception, when submitted, then it enters `Exception Review` and is not available for manager approval.
  - Given HR approves the exception, when the decision is recorded, then the request enters `Manager Review` and routes to the authorized manager.
  - Given HR rejects the exception, when the decision is recorded, then the request does not enter `Manager Review` and the employee receives the policy outcome.
- Failure behavior: A routing or persistence failure must not bypass HR or present the request as manager-approvable.
- Verification: State-transition, authorization, routing, and recovery tests.
- Status: Candidate; HR rejection closes the request and material amendments restart the applicable sequence.

### FR-012: Route around manager absence

- Source: BR-009, DEC-009, DEC-015, SCN-002.
- Statement: When the direct manager is unavailable, the system shall route manager review to an explicitly delegated manager or, if no active delegate exists, to the next-level manager; when neither exists, the system shall route the request to HR for manual assignment of an authorized approver.
- Business result: Requests continue without weakening approval authority.
- Acceptance criteria:
  - Given an active authorized delegate, when manager review is routed, then the delegate receives it and the routing reason is audited.
  - Given no active delegate and a next-level manager, when manager review is routed, then the next-level manager receives it and the routing reason is audited.
  - Given neither an eligible delegate nor next-level manager, when routing is attempted, then the request remains safely pending in an HR assignment queue until HR assigns an eligible approver, and that assignment is audited.
  - Given a request in the HR assignment queue, when HR assigns an approver, then HR gains no authority to decide the ordinary request solely from performing the assignment.
  - Given HR assigns an approver, then the assignee is an active employee with an HRIS-recognized people-manager or authorized-approver role, is not the requester, and the assignment occurs within one working day.
  - Given a manual assignment, then the audit record contains the request ID, prior assignee, assigned approver, assigning HR user, reason, timestamp, and eligibility evidence.
- Failure behavior: The system must not route to an unverified substitute or duplicate the active approval assignment.
- Verification: Organizational-hierarchy, delegation-expiry, authorization, concurrency, and recovery tests.
- Status: Candidate; assignee eligibility, service level, audit, amendment, delegation maintenance, and reassignment behavior are confirmed.

### FR-013: Return requests with invalid or late evidence

- Source: BR-010, BR-011, DEC-010, SCN-003.
- Statement: When required evidence is invalid or remains unsatisfied after five working days, the system shall move the request to `Returned`, explain the evidence issue, and permit corrected evidence to be resubmitted.
- Business result: Employees can recover from evidence problems without creating duplicate requests or receiving a misleading policy rejection.
- Acceptance criteria:
  - Given HR marks submitted evidence invalid, when the decision is recorded, then the request enters `Returned`, the evidence status becomes `Rejected`, and the employee receives a non-medical explanation.
  - Given required evidence remains `Pending` at the end of the fifth working day, when deadline processing runs, then the request enters `Returned` exactly once and the employee is notified.
  - Given a returned request and corrected compliant evidence, when the employee resubmits it, then evidence review restarts without losing prior audit history.
- Failure behavior: Deadline retries must be idempotent and must not duplicate notifications or state transitions.
- Verification: State-transition, deadline-boundary, idempotency, notification, and recovery tests.
- Status: Candidate; verification and authoritative calendar behavior are confirmed.

### FR-014: Allow employee self-access to retained evidence

- Source: BR-008, BR-011, DEC-008, DEC-010.
- Statement: The system shall allow an authenticated employee to view or download their own retained certificate and shall prevent employee deletion while the certificate supports an active request or mandatory retention.
- Business result: Employees can verify their submission without undermining records obligations.
- Acceptance criteria:
  - Given an employee and their retained certificate, when they request access, then they can view or download it and the access is audited.
  - Given an employee requests another employee’s certificate, then no content or sensitive metadata is disclosed.
  - Given a certificate linked to an active request or mandatory retention, when the owning employee attempts deletion, then deletion is denied with an appropriate explanation.
- Failure behavior: Ownership or retention uncertainty fails closed and does not expose or delete certificate content.
- Verification: Ownership, object-level authorization, download, deletion-denial, audit, and failure tests.
- Status: Candidate; the interval, closure, reopening, and legal validation are confirmed, while technical deletion enforcement remains open.

### FR-015: Verify and malware-scan certificates

- Source: BR-012, DEC-011, SCN-003.
- Statement: Before certificate content is made available, the system shall complete malware scanning, and authorized HR staff shall record verification of legibility, employee identity, practitioner identity, covered dates, and authenticity indicators.
- Business result: Medical evidence is usable and does not expose users or systems to unscanned content.
- Acceptance criteria:
  - Given a newly uploaded certificate, when processing begins, then no user can access its content until malware scanning succeeds.
  - Given scanning detects a threat or cannot complete, then content remains quarantined and the evidence is not marked `Satisfied`.
  - Given a clean certificate, when HR verifies every required criterion, then the evidence status may become `Satisfied` and the verification is audited.
- Failure behavior: Scan or verification failures keep evidence unsatisfied and provide a recoverable, non-medical explanation to the employee.
- Verification: Malware-test corpus, quarantine, authorization, verification-completeness, audit, and recovery tests.
- Status: Candidate; investigation behavior is confirmed, while scanning-product selection remains technical design.

### FR-016: Support half-day leave units

- Source: BR-013, DEC-011.
- Statement: The system shall create, validate, deduct, allocate, carry forward, display, and restore leave using full-day or half-day units.
- Business result: Employees can request partial working days without balance inconsistencies.
- Acceptance criteria:
  - Given an eligible employee, when they request a valid half day, then the request and projected deduction equal 0.5 day.
  - Given any balance operation, then the resulting balance remains aligned to half-day precision.
  - Given an input below half-day precision, then the system rejects it with an actionable explanation.
- Failure behavior: Rounding or conversion must not silently change the requested or restored amount.
- Verification: Half-day boundary, arithmetic, carry-forward, proration, restoration, and display tests.
- Status: Candidate.

### FR-017: Block overlap and insufficient balance

- Source: BR-014, DEC-011, SCN-005.
- Statement: When an ordinary request overlaps another active request or exceeds the authoritative available balance, the system shall block ordinary submission and permit continuation only through an HR-approved exception.
- Business result: Leave commitments remain consistent with active requests and balances.
- Acceptance criteria:
  - Given an overlapping active request, when ordinary submission is attempted, then submission is blocked and the overlap is identified.
  - Given insufficient balance, when ordinary submission is attempted, then submission is blocked without creating a negative balance.
  - Given HR approves the corresponding exception, when processing continues, then the exception and resulting balance treatment are audited before manager review.
- Failure behavior: Unavailable or conflicting source data fails closed and creates an operational exception.
- Verification: Overlap boundary, concurrency, balance, HR-exception, negative-balance, and integration-failure tests.
- Status: Candidate; HRIS contract and negative-balance reconciliation are confirmed.

### FR-018: Cancel requests and restore balance

- Source: BR-015, DEC-011, SCN-006.
- Statement: The system shall allow employee cancellation before approval and require authorized manager confirmation after approval; an approved cancellation shall restore deducted balance exactly once and retain the audit history.
- Business result: Cancelled leave releases entitlement without corrupting balances or erasing prior decisions.
- Acceptance criteria:
  - Given a request not yet approved, when the employee cancels it, then it enters `Cancelled` without manager confirmation.
  - Given an approved request, when the employee requests cancellation, then it remains effective until the authorized manager confirms cancellation.
  - Given confirmed cancellation of an approved request, then the exact deducted amount is restored once and all request and decision history remains auditable.
  - Given cancellation processing is retried, then no duplicate restoration occurs.
- Failure behavior: A partial request/balance update remains recoverable and is not presented as fully cancelled until consistency is restored.
- Verification: State-transition, authorization, balance-restoration, idempotency, concurrency, audit, and recovery tests.
- Status: Candidate.

### FR-019: Delete expired certificate content

- Source: BR-016, DEC-013, DEC-014, DEC-016.
- Statement: The system shall soft-delete the certificate record and irretrievably destroy its content or dedicated encryption key 15 days after immediate closure of a rejected, withdrawn, or cancelled request or 15 days after an approved request’s final leave day, while preserving only a deletion marker and the minimum non-medical audit metadata. Reopening before deletion resets the retention clock until the request closes again.
- Business result: Sensitive medical content is not retained beyond the approved operational need.
- Acceptance criteria:
  - Given retained certificate content linked to a request closed for fewer than 15 complete days, when retention processing runs, then the content remains protected and available to authorized users.
  - Given retained certificate content linked to a request closed for 15 complete days, when retention processing runs, then the content is deleted exactly once and cannot be retrieved through UI, API, export, backup-restore workflow, or support tooling beyond any legally required technical deletion window.
  - Given deletion succeeds, then the audit record retains the request identifier, deletion event, actor or system identity, and timestamp without retaining medical content.
  - Given deletion processing is retried, then no duplicate or conflicting audit outcome is created.
- Failure behavior: A deletion failure is reported to IT and privacy operations without extending access or silently marking content deleted.
- Verification: Retention-boundary, storage, backup lifecycle, API, export, idempotency, audit, and recovery tests.
- Status: Candidate; deletion semantics and the storage/key control model are confirmed; product-specific enforcement is a pre-production verification obligation.

### FR-020: Consume authoritative HR policy and calendar

- Source: BR-017, DEC-014, DEC-015.
- Statement: The system shall use a versioned HRIS API to retrieve and apply the authoritative leave-policy version and official leave calendar when validating eligibility, notice, working days, holidays, evidence deadlines, balances, and exceptions.
- Business result: Automated decisions use the same authoritative policy and calendar that HR publishes to employees.
- Acceptance criteria:
  - Given an effective-dated policy/calendar publication, when a request is evaluated, then the system records and uses the version applicable to the relevant request dates.
  - Given HR publishes a future version, then existing requests are not silently re-evaluated unless the confirmed change policy requires it.
  - Given the applicable publication cannot be retrieved or verified, then policy-dependent processing fails closed and creates an operational exception.
  - Given a transient API outage and a cached publication whose identity, integrity, and applicability remain verified, then the system may continue using that publication and records that cached data was used.
  - Given HR publishes a change, then a webhook notifies the leave system; if webhook delivery fails, hourly polling discovers the change.
- Failure behavior: Stale, missing, conflicting, or unsigned/unverified publications must not be silently treated as authoritative.
- Verification: Version, effective-date, change, cache-expiry, integration-failure, and audit tests.
- Status: Candidate; the contract is product-agnostic and confirmed in principle, while field-level schemas and deployment configuration remain technical design details.

### FR-021: Reapprove materially amended requests

- Source: BR-018, DEC-018.
- Statement: When an employee or authorized operator materially amends a pending or approved request, the system shall preserve prior decisions, reverse or recalculate balance effects exactly once, and restart the applicable exception and manager approval sequence.
- Business result: Approval always applies to the leave facts that will take effect.
- Acceptance criteria:
  - Given a change to leave type, dates, duration, evidence applicability, or exception status, when saved, then prior decisions remain auditable and the applicable approval sequence restarts.
  - Given only a comment changes, when saved, then approval state does not restart and the comment event is audited.
  - Given amendment processing is retried, then no duplicate balance reversal, deduction, routing, or notification occurs.
- Failure behavior: A partially processed amendment is not presented as approved and remains recoverable without losing prior history.
- Verification: Field-classification, state-transition, authorization, balance, idempotency, routing, notification, and recovery tests.
- Status: Candidate.

### FR-022: Record immutable HR balance adjustments

- Source: BR-019, DEC-018.
- Statement: The system shall allow only authorized HR balance administrators to correct leave balances through immutable adjustment transactions and shall never overwrite ledger history.
- Business result: Corrections and approved negative balances remain explainable and reconcilable.
- Acceptance criteria:
  - Given an authorized HR balance administrator, when an adjustment is recorded, then employee, leave type, amount, before/after balance, reason, source reference, actor, and timestamp are stored atomically.
  - Given an unauthorized user, when an adjustment is attempted, then no balance or ledger state changes and the attempt is audited.
  - Given an approved negative balance, when future entitlement is credited, then the credit offsets the negative balance before becoming available unless HR records another authorized adjustment.
  - Given a retry, then the same source reference cannot create a duplicate adjustment.
- Failure behavior: A failed adjustment leaves the prior balance authoritative and creates an operational exception.
- Verification: Authorization, ledger immutability, arithmetic, negative-balance, idempotency, concurrency, audit, and recovery tests.
- Status: Candidate.

### FR-023: Control evidence investigations and emergency access

- Source: BR-008, BR-020, DEC-018.
- Statement: The system shall restrict suspected-fraud investigations and emergency certificate access to designated HR evidence investigators and the privacy owner, without granting managers certificate-content access.
- Business result: Exceptional access is controlled without automatically prejudging the employee’s request.
- Acceptance criteria:
  - Given suspected fraud is recorded, then evidence status becomes `Under Investigation`, the request is not automatically rejected, and content access remains restricted to designated roles.
  - Given emergency access is granted, then a reason is mandatory, access expires within four hours, and the privacy owner is notified immediately.
  - Given any investigation or emergency access, then a non-medical audit event records actor, reason, request, grant time, expiry, and access events without copying certificate content.
  - Given a manager or other unauthorized user, then certificate contents and investigation details are not disclosed.
- Failure behavior: Missing authorization, reason, notification, or expiry enforcement fails closed and raises a privacy incident for review.
- Verification: Role, object-authorization, time-expiry, notification, audit, disclosure, and failure tests.
- Status: Candidate.

### FR-024: Synchronize delegations and active assignments

- Source: BR-009, BR-021, DEC-021.
- Statement: The system shall consume effective-dated HRIS delegation changes and reassign every affected active undecided request exactly once to the currently eligible approver.
- Business result: Approval assignments remain correct when manager availability or delegation changes.
- Acceptance criteria:
  - Given a verified effective delegation change, when its webhook is processed, then each affected active undecided request moves exactly once to the eligible approver.
  - Given webhook delivery fails, when hourly recovery polling finds the version change, then the same reassignment outcome occurs without duplication.
  - Given reassignment occurs, then old assignee, new assignee, reason, actor or system, timestamp, and HRIS source version are audited and the employee and new approver are notified.
  - Given a decided or terminal request, when delegation changes, then its historical decision assignment is not rewritten.
- Failure behavior: An unverifiable or conflicting delegation change fails closed, preserves the last verified assignment, and creates an HR/IT operational exception.
- Verification: Effective-date, webhook, polling, eligibility, idempotency, terminal-state, audit, notification, conflict, and recovery tests.
- Status: Candidate.

## Non-functional requirements

NFR-001 through NFR-007 define primary security, availability, responsiveness, recovery, accessibility, notification, retention, and measurement targets. The following product-specific details remain implementation-design inputs rather than requirements blockers:

- Authentication and authorization model.
- Employee authentication and general role-provisioning design.
- Audit-event retention and integrity.
- Expected employee population, request volume, measurement endpoints, maintenance windows, and support hours.
- Supported devices, browsers, and assistive-technology matrix.
- Notification channels, retry period, and delivery guarantees.
- Localization, time zones, calendars, and jurisdictional behavior.

### NFR-001: Medical-evidence access control and audit

- Rationale/source: DEC-008, DEC-018, DEC-021, BR-008, BR-020, BR-023, D-006.
- Measurable target: 100% of certificate-content reads and evidence-status changes require authorization and create an attributable audit event; direct-manager interfaces and APIs expose no certificate content; privileged evidence roles are just-in-time, time-bound, and reviewed quarterly by HR and the privacy owner.
- Operating conditions: Employee, direct-manager, HR, administrative, API, export, support, and audit access paths, including denied access attempts.
- Verification: Automated authorization-matrix, API/object-access, audit-completeness, export, and security tests.
- Status: Candidate; ordinary, investigation, emergency, and privileged-role governance are confirmed, while product-specific provisioning and audit-retention configuration remain technical design.

### NFR-002: Availability and responsiveness

- Rationale/source: DEC-010, OUT-001, OUT-002, OUT-003.
- Measurable target: At least 99.9% monthly availability and p95 interactive response time no greater than two seconds.
- Operating conditions: Normal supported user load across employee, manager, and HR interactive workflows; planned-maintenance treatment and measurement endpoints remain open.
- Verification: Production monitoring, synthetic checks, and representative load tests.

### NFR-003: Recovery

- Rationale/source: DEC-010; operational continuity of requests, balances, decisions, evidence status, and audit history.
- Measurable target: Recovery time objective of four hours and recovery point objective of one hour.
- Operating conditions: Loss of the primary application or data service, including restoration of protected certificates and audit linkage.
- Verification: Documented recovery exercise and restore-integrity checks.

### NFR-004: Accessibility

- Rationale/source: DEC-010; employee and approver access.
- Measurable target: Conformance with WCAG 2.2 Level AA for supported employee, manager, and HR workflows.
- Operating conditions: Supported browsers, responsive layouts, keyboard-only operation, and common assistive technologies; the supported matrix remains open.
- Verification: Automated checks plus manual keyboard and assistive-technology review.

### NFR-005: Notification timeliness

- Rationale/source: DEC-010, OUT-002, OUT-003.
- Measurable target: Routing and decision notifications are initiated within five minutes of the committed triggering event.
- Operating conditions: Normal notification-provider availability; delivery guarantees, retry duration, and channels remain open.
- Verification: Event-to-initiation monitoring, integration tests, and provider-failure tests.

### NFR-006: Medical-content retention

- Rationale/source: DEC-013, DEC-016, DEC-017, DEC-021, BR-016, BR-023, D-006.
- Measurable target: At 15 days from request closure, 100% of certificate records are soft-deleted and their medical content is irretrievable through deletion of the bytes or destruction of the dedicated encryption key; no medical content remains in retained metadata. Encrypted physical backup copies are purged within the following 30 calendar days and remain irretrievable throughout that window.
- Operating conditions: Primary storage, replicas, caches, search indexes, exports, support copies, malware quarantine, and backups.
- Verification: Automated retention monitoring, storage inventory, deletion sampling, backup-expiry inspection, and privacy audit.
- Status: Candidate; unique per-certificate envelope encryption, managed key destruction, storage inventory, automated monitoring, soft deletion, and backup-cleanup boundaries are confirmed; product-specific enforcement remains technical design.

### NFR-007: Success-measure integrity and reporting

- Rationale/source: OUT-001, OUT-002, OUT-003, DEC-019, DEC-021, BR-022.
- Measurable target: All four success measures use the first 30 calendar days as baseline and are reported monthly thereafter using the confirmed formulas; approved maintenance and test data are excluded, samples below 30 requests are visibly marked provisional, and only the minimum events defined by MT-001 through MT-005 are collected for the named decisions.
- Operating conditions: Application audit events reconcile to authoritative HRIS request, calendar, and assignment records; late events and corrections preserve prior published reports through versioned restatement.
- Verification: Formula unit tests, baseline/reporting boundary tests, source reconciliation, exclusion tests, small-sample labeling, event semantic/completeness/duplication/retry tests, prohibited-data inspection, late-event restatement, and independent analytics review.
- Status: Candidate.

## Data and integrations

Required data includes employee identity and permanent-status classification, casual or sick leave type, requested dates and half-day units, leave balance, exception, amendment, cancellation, and investigation state, and any doctor certificate required by BR-006. Balance adjustments and emergency access use the mandatory audit fields defined in DEC-018; remaining UI comments, decision details, and technical storage schemas are design details.

The HRIS is the logical source of truth for permanent status, reporting relationships, effective-dated delegations, and leave balances, and HR is its sole data owner. HR also owns and will publish the official leave calendar and policy document through a product-agnostic REST/JSON API under `/api/v1`; those publications are authoritative for working days, holidays, and policy rules. OAuth 2.0 client credentials plus mutual TLS protect system access. Immutable publication identifiers, effective dates, publication timestamps, and integrity metadata support deterministic evaluation. Webhooks announce policy, calendar, and delegation changes and hourly polling provides recovery. A last verified applicable publication may be used during a transient outage; processing fails closed when none exists. The API target is 99.9% monthly availability. IT owns technical integration failures and HR owns source-data corrections. Payroll, attendance, notifications, and team calendars remain potential integrations rather than confirmed systems of record.

## Security, privacy, and compliance

Leave information may reveal sensitive personal or medical information. DEC-008 confirms data minimization for doctor certificates: authorized HR staff may view contents, while direct managers see only evidence-satisfaction status. DEC-010 confirms employee self-access while retained and protected deletion. DEC-012 confirms India as the governing jurisdiction. DEC-013 and DEC-014 set and legally validate 15-day retention, closure, reopening, and minimum audit behavior. DEC-016 confirms that day-15 soft deletion must make medical content irretrievable while retaining only non-medical metadata. DEC-018 restricts investigations and four-hour emergency access to designated HR/privacy roles with notification and audit. Technical enforcement across storage, keys, backups, replicas, and role provisioning remains unresolved.

## Operational model

HR / People Operations owns the complete leave business process, its outcomes, HRIS data, policy, calendar, publication, delegation maintenance, evidence verification, terminal manual approver assignment, quarterly privileged-access review with the privacy owner, and business support. IT owns technical availability, integrations, storage inventory, managed encryption/key erasure, automated retention/access monitoring, recovery, and technical support without owning business policy or source data. The HR policy owner must formally approve this specification before implementation. Product-specific runbooks and named on-call assignments remain implementation planning details.

## Discovery ledger

| ID | Status | Statement | Source/owner | Confidence | Impact | Next action | Related IDs |
|---|---|---|---|---|---|---|---|
| D-001 | Confirmed | A system is wanted for employees to apply for leave. | Source request | High | High | Clarify the desired outcome and current pain | OUT-001 |
| D-002 | Confirmed | HR accepts this specification and its definitions, rules, and exception behavior as the structured authoritative policy baseline; HR will publish a human-readable policy derived from it and omitted restrictions must use controlled policy revision. | HR; DEC-001, DEC-002, DEC-005, DEC-018; stakeholder confirmation | High | High | Generate and publish the human-readable policy | BR-001, FR-002 |
| D-011 | Confirmed | HR owns the leave policy and is authoritative for its content and interpretation. | Stakeholder confirmation; DEC-001 | High | High | Use HR as the source for policy-dependent rules | D-002 |
| D-012 | Confirmed | The supported leave types are casual leave and sick leave, and all permanent employees are eligible under the authoritative definitions in DEC-018. | Stakeholder confirmation; DEC-002, DEC-018 | High | High | Apply the definitions consistently | BR-003, FR-005 |
| D-013 | Confirmed | Sick leave exceeding two working days charged to sick leave requires a doctor certificate. | Stakeholder confirmation; DEC-002, DEC-007 | High | High | Apply the confirmed evidence controls | BR-006, FR-006 |
| D-014 | Confirmed | Casual leave requires two calendar months’ notice; sick leave is exempt and HR decides exceptions before manager review. | Stakeholder confirmation; DEC-002, DEC-003, DEC-009 | High | High | Apply to notice validation and exception routing | BR-004, BR-009, FR-008, FR-011 |
| D-015 | Confirmed | Entitlement, calendar boundary, carry-forward, sick expiry, half-day precision, cancellation restoration, HR-only immutable corrections, and negative-balance reconciliation are confirmed. | HR; DEC-002, DEC-003, DEC-005, DEC-006, DEC-011, DEC-018 | High | High | Implement and verify the immutable balance ledger | BR-005, BR-007, BR-013, BR-014, BR-015, BR-019, FR-007, FR-009, FR-016, FR-017, FR-018, FR-022 |
| D-016 | Confirmed | Evidence threshold, access, formats, deadline, correction, self-access, verification, scanning, retention, closure, erasure, backup cleanup, suspected-fraud investigation, and emergency access behavior are confirmed; technical enforcement is tracked as risk D-006. | HR and privacy owner; DEC-002, DEC-007, DEC-008, DEC-009, DEC-010, DEC-011, DEC-013, DEC-014, DEC-016, DEC-017, DEC-018 | High | High | Implement and verify evidence controls | BR-006, BR-008, BR-010, BR-011, BR-012, BR-016, BR-020, FR-006, FR-010, FR-013, FR-014, FR-015, FR-019, FR-023 |
| D-017 | Confirmed | Notice and carry-forward apply only to casual leave; sick leave is exempt from notice and expires at the leave-year boundary. | Stakeholder confirmation; DEC-003 | High | High | Apply consistently across rules, scenarios, requirements, and tests | BR-004, BR-005, FR-007, FR-008 |
| D-003 | Confirmed | The employee’s direct manager approves ordinary leave requests, and HR approves policy exceptions. | Stakeholder confirmation; DEC-004 | High | Critical | Apply the authority split across routing, authorization, scenarios, and tests | SCN-002, BR-001, FR-004 |
| D-018 | Confirmed | HR-first exception sequencing, fallback, manual assignment, assignee controls, material-amendment restart, effective-dated delegation maintenance, and exactly-once reassignment are confirmed. | HR and operational owner; DEC-009, DEC-015, DEC-017, DEC-018, DEC-021 | High | High | Implement and verify routing maintenance | BR-009, BR-018, BR-021, FR-011, FR-012, FR-021, FR-024 |
| D-019 | Confirmed | Mid-year entitlement is 1.5 casual and 1 sick day per eligible month; the effective month counts on or before the 15th, otherwise allocation begins next month. | Stakeholder confirmation; DEC-009 | High | Critical | Apply to allocation boundaries and tests | BR-007, FR-009 |
| D-020 | Confirmed | The annual entitlement is 18 casual-leave days and 12 sick-leave days per eligible permanent employee. | Stakeholder confirmation; DEC-005 | High | High | Apply across balance allocation and verification | BR-007, FR-009 |
| D-021 | Confirmed | The leave year is January through December, and employees becoming permanent mid-year receive prorated casual- and sick-leave entitlements. | Stakeholder confirmation; DEC-006 | High | High | Apply across allocation and year-end processing | BR-005, BR-007, FR-007, FR-009 |
| D-022 | Confirmed | The doctor-certificate threshold counts working days charged against the sick-leave balance. | Stakeholder confirmation; DEC-007 | High | High | Apply across duration calculation and evidence tests | BR-006, FR-006 |
| D-023 | Confirmed | Only authorized HR staff may view doctor-certificate contents; direct managers see only whether required evidence is satisfied. | Stakeholder confirmation; DEC-008 | High | Critical | Enforce across every UI, API, export, audit, and support path | BR-008, FR-010, NFR-001 |
| D-004 | Assumption | Employees should be able to save a draft before submission. | Analyst assumption | Medium | Low | Validate with employee representatives | FR-001 |
| D-005 | Confirmed | The requirements remain HRIS-product-agnostic and use a versioned REST/JSON API with OAuth 2.0 client credentials, mutual TLS, immutable effective-dated publications, integrity metadata, webhooks plus hourly recovery polling, verified-cache fallback, fail-closed behavior, and defined HR/IT ownership. | DEC-009, DEC-013, DEC-015, DEC-017; stakeholder confirmation | High | High | Specify field-level schema and deployment configuration during design | FR-002, FR-005, FR-006, FR-007, FR-009, FR-012, FR-020 |
| D-006 | Risk accepted with controls | India HR/legal behavior is validated; DEC-021 requires per-certificate envelope encryption, managed key destruction, storage inventory, automated monitoring, just-in-time privileged roles, and quarterly HR/privacy review. Product-specific enforcement is verified during implementation. | DEC-008, DEC-010, DEC-012, DEC-013, DEC-014, DEC-016, DEC-017, DEC-018, DEC-021; HR/privacy/IT owners | High | High | Verify control implementation before production | BR-008, BR-011, BR-016, BR-020, BR-023, FR-010, FR-014, FR-019, FR-023, NFR-001, NFR-006 |
| D-007 | Confirmed | Success targets, 30-day baseline, monthly cadence, formulas, authoritative telemetry, exclusions, late-event restatement, and provisional labeling below 30 requests are confirmed. | Stakeholder confirmation; DEC-010, DEC-019, DEC-021 | High | High | Implement and independently verify analytics | OUT-001, OUT-002, OUT-003, BR-022, NFR-007 |
| D-040 | Confirmed | The baseline for every success measure is the first 30 calendar days after production launch. | Stakeholder confirmation; DEC-019 | High | High | Apply the baseline boundary to analytics and reporting acceptance tests | OUT-001, OUT-002, OUT-003 |
| D-008 | Confirmed | People Operations owns the service, IT owns technical operation, and the HR policy owner must explicitly approve the final specification before implementation. | Stakeholder confirmation; DEC-010, DEC-020 | High | Critical | Complete remaining discovery and obtain a dated approval decision for the final version | Approval, Operational model |
| D-041 | Confirmed | Implementation is prohibited until the HR policy owner explicitly approves the final specification. | Stakeholder confirmation; DEC-020 | High | Critical | Enforce the approval gate and record approver, decision, date, and accepted residual risks | Approval |
| D-042 | Confirmed | Success measures use monthly reporting, confirmed formulas and telemetry, approved-maintenance/test exclusions, and provisional labeling below 30 requests. | Stakeholder acceptance of recommended defaults; DEC-021 | High | High | Implement and verify NFR-007 | BR-022, NFR-007 |
| D-043 | Confirmed | HR owns effective-dated delegation maintenance; webhook plus hourly polling causes exactly-once reassignment of active undecided requests with audit and notification. | Stakeholder acceptance of recommended defaults; DEC-021 | High | High | Implement and verify synchronization | BR-021, FR-024 |
| D-044 | Confirmed | Medical content uses per-certificate envelope encryption, managed key destruction, complete storage inventory, automated monitoring, just-in-time privileged roles, and quarterly HR/privacy access review. | Stakeholder acceptance of recommended defaults; DEC-021 | High | Critical | Verify controls before production | BR-023, NFR-001, NFR-006 |
| D-009 | Confirmed | The lifecycle includes Draft, Submitted, Exception Review, Manager Review, Approved, Rejected, Returned, Withdrawn, and Cancelled; cancellation, reopening, material amendment, and retention effects are defined. | Stakeholder confirmation; DEC-009, DEC-011, DEC-014, DEC-018 | High | High | Apply lifecycle and amendment tests | SCN-001, SCN-002, SCN-006, FR-011, FR-018, FR-021 |
| D-024 | Confirmed | Certificates may be PDF, JPG, or PNG up to 10 MB and are due with the request or within five working days. | Stakeholder confirmation; DEC-009 | High | High | Apply format, size, and deadline validation | BR-010, FR-006 |
| D-025 | Confirmed | India HR/legal validated that doctor-certificate content is retained for 15 days after request closure and then automatically deleted, leaving only a minimum non-medical audit record. | Stakeholder confirmation; DEC-013, DEC-014 | High | Critical | Implement across all storage locations | D-006, BR-016, FR-019, NFR-006 |
| D-026 | Confirmed | Invalid or late evidence is returned for correction; employees may access their own retained evidence; People Operations/IT/HR ownership and primary outcome/service targets are accepted. | Stakeholder confirmation; DEC-010 | High | High | Apply across behavior, operations, measurement, and verification | FR-013, FR-014, NFR-002, NFR-003, NFR-004, NFR-005 |
| D-027 | Confirmed | Certificate verification/scanning, half-day precision, overlap/balance handling, cancellation/restoration, and first-release exclusions follow DEC-011. | Stakeholder confirmation; DEC-011 | High | High | Apply across scenarios, requirements, verification, and scope control | BR-012, BR-013, BR-014, BR-015, FR-015, FR-016, FR-017, FR-018 |
| D-028 | Confirmed | All employees in scope are employed in India; India is the governing jurisdiction and no multi-country policy branching is currently required. | Stakeholder confirmation; DEC-012, DEC-014 | High | Critical | Apply the validated India-specific retention and privacy requirements | D-006, D-025 |
| D-029 | Confirmed | HR is the sole owner of HRIS employee, reporting-line, and leave-balance data. | Stakeholder confirmation; DEC-013 | High | High | Assign a named HR data steward | D-005 |
| D-030 | Confirmed | Rejected, withdrawn, and cancelled requests close immediately; approved requests close after the final leave day; reopening resets the retention lifecycle. | Stakeholder confirmation; DEC-013, DEC-014 | High | Critical | Apply to retention and lifecycle tests | BR-016, FR-019, NFR-006 |
| D-031 | Confirmed | HR owns the complete leave process and will publish the authoritative policy document and leave calendar through HRIS. | Stakeholder confirmation; DEC-014 | High | Critical | Implement and verify the confirmed publication contract | BR-017, FR-020 |
| D-032 | Confirmed | The leave system consumes HRIS policy and calendar data through the product-agnostic versioned API contract in DEC-017. | Stakeholder confirmation; DEC-015, DEC-017 | High | High | Define field-level schema and deployment configuration during design | BR-017, FR-020 |
| D-033 | Confirmed | If no eligible delegate or next-level manager exists, HR manually assigns an authorized approver without acquiring ordinary approval authority. | Stakeholder confirmation; DEC-015, DEC-017, DEC-021 | High | High | Implement and verify the complete fallback and reassignment rules | SCN-002, BR-009, FR-012, FR-024 |
| D-034 | Confirmed | Day-15 soft deletion retains only a deletion marker and minimum non-medical metadata; certificate bytes or their dedicated encryption key are irretrievably destroyed, and encrypted physical backup copies are purged within 30 calendar days while remaining irretrievable. | Stakeholder confirmation; DEC-013, DEC-014, DEC-016, DEC-017 | High | Critical | Define and verify storage inventory and key management | BR-016, FR-019, NFR-006 |
| D-035 | Confirmed | HR manual assignment is limited to active employees with an HRIS-recognized people-manager or authorized-approver role, excludes self-approval, is due within one working day, and records the defined assignment audit fields. | Stakeholder acceptance of recommended defaults; DEC-017, DEC-021 | High | High | Implement and verify assignment controls | BR-009, FR-012, FR-024 |
| D-036 | Confirmed | HR accepts this specification as the structured policy baseline and will publish a human-readable policy generated from it. | Stakeholder acceptance of recommended default; DEC-018 | High | Critical | Obtain separate formal implementation approval when all gates pass | D-002, Approval |
| D-037 | Confirmed | Material request changes restart applicable approvals and preserve prior decisions and idempotent balance effects; comment-only changes do not restart approval. | Stakeholder acceptance of recommended default; DEC-018 | High | High | Implement and verify amendment classification | BR-018, FR-021 |
| D-038 | Confirmed | HR-only immutable adjustment transactions correct balances, and future credits offset approved negative balances unless HR records another adjustment. | Stakeholder acceptance of recommended default; DEC-018 | High | High | Implement and verify ledger controls | BR-019, FR-022 |
| D-039 | Confirmed | Suspected-fraud investigation and four-hour emergency access are restricted to designated HR/privacy roles with reason, notification, expiry, and non-medical audit controls. | Stakeholder acceptance of recommended default; DEC-018 | High | Critical | Implement role provisioning and privacy monitoring | BR-020, FR-023, NFR-001 |
| D-010 | Confirmed | Primary targets are 99.9% monthly availability, p95 response within two seconds, four-hour RTO, one-hour RPO, WCAG 2.2 AA, and notification initiation within five minutes. | Stakeholder confirmation; DEC-010 | High | High | Define measurement conditions, load, maintenance, delivery, and supported-client details | NFR-002, NFR-003, NFR-004, NFR-005 |

## Traceability

| Requirement | Outcome/rule | Scenario | Decision/evidence | Acceptance/verification | Status |
|---|---|---|---|---|---|
| FR-001 | OUT-001 | SCN-001 | D-004 | Save without routing / functional test | Candidate |
| FR-002 | OUT-001 | SCN-001 | DEC-018, D-002, D-003, D-005, D-036 | Valid and invalid submission / functional, integration, recovery tests | Candidate |
| FR-003 | OUT-002 | SCN-001 | D-006 | Owner and non-owner access / functional and access-control tests | Candidate |
| FR-004 | OUT-003, BR-001, BR-002 | SCN-002 | DEC-004, D-003, D-005, D-006, D-018 | Manager, HR exception, and unauthorized decisions / functional, security, recovery tests | Candidate |
| FR-005 | OUT-001, BR-003 | SCN-001 | DEC-002, D-005, D-012 | Eligible and ineligible submission / functional and integration tests | Candidate |
| FR-006 | OUT-001, BR-006, BR-010 | SCN-003 | DEC-002, DEC-007, DEC-009, D-005, D-006, D-013, D-016, D-022, D-024 | Charged-working-day, format, size, deadline, and evidence handling / functional, calendar, security, failure tests | Candidate |
| FR-007 | OUT-001, BR-005 | SCN-004 | DEC-002, DEC-003, DEC-006, DEC-009, D-005, D-015, D-017, D-021 | Calendar-year casual cap and sick expiry / calculation, integration, recovery tests | Candidate |
| FR-008 | OUT-001, BR-004 | SCN-001 | DEC-002, DEC-003, DEC-009, D-014, D-017 | Two-calendar-month boundary, exception route, and sick exemption / calendar and functional tests | Candidate |
| FR-009 | OUT-001, BR-007 | SCN-004 | DEC-005, DEC-006, DEC-009, D-005, D-015, D-019, D-020, D-021 | Full-year and monthly prorated allocation / boundary, idempotency, calculation, and recovery tests | Candidate |
| FR-010 | BR-008 | SCN-003 | DEC-008, D-006, D-016, D-023 | HR content access, manager status-only view, unauthorized denial, and audit / security and API tests | Candidate |
| FR-011 | BR-001, BR-009 | SCN-002 | DEC-004, DEC-009, D-003, D-018 | HR-first exception sequence / state, authorization, routing, and recovery tests | Candidate |
| FR-012 | BR-001, BR-009 | SCN-002 | DEC-009, DEC-015, DEC-017, D-005, D-018, D-033, D-035 | Delegate, next-level, and HR manual-assignment fallback / hierarchy, authorization, SLA, audit, concurrency, and recovery tests | Candidate |
| FR-013 | BR-010, BR-011 | SCN-003 | DEC-010, D-016, D-024, D-026 | Invalid and late evidence return/resubmission / state, boundary, idempotency, and notification tests | Candidate |
| FR-014 | BR-008, BR-011 | SCN-003 | DEC-008, DEC-010, DEC-016, D-006, D-025, D-026, D-034 | Employee own-access and protected deletion / object authorization, audit, retention, and failure tests | Candidate |
| FR-015 | BR-012 | SCN-003 | DEC-011, D-016, D-027 | Scan-before-access and HR verification / malware, quarantine, authorization, completeness, and audit tests | Candidate |
| FR-016 | BR-013 | SCN-001, SCN-004, SCN-006 | DEC-011, D-015, D-027 | Half-day request and balance precision / arithmetic, boundary, carry-forward, and restoration tests | Candidate |
| FR-017 | BR-014 | SCN-005 | DEC-011, D-005, D-015, D-027 | Overlap and insufficient balance with HR exception / concurrency, integration, and negative-balance tests | Candidate |
| FR-018 | BR-015 | SCN-006 | DEC-011, D-009, D-015, D-027 | Pre/post-approval cancellation and exactly-once restoration / state, authorization, idempotency, and recovery tests | Candidate |
| FR-019 | BR-016 | Evidence retention | DEC-013, DEC-014, DEC-016, D-006, D-025, D-030, D-034 | Fifteen-day soft deletion with irreversible content erasure and audit preservation / retention, backup, API, idempotency, key-erasure, and privacy tests | Candidate |
| FR-020 | BR-017 | Policy/calendar publication | DEC-014, DEC-015, DEC-017, D-005, D-031, D-032 | Versioned and effective-dated authoritative consumption / authentication, integration, webhook, polling, cache, failure, availability, and audit tests | Candidate |
| FR-021 | BR-018 | Request amendment | DEC-018, D-009, D-037 | Material and comment-only amendments / state, authorization, balance, routing, idempotency, audit, and recovery tests | Candidate |
| FR-022 | BR-019 | Balance correction | DEC-018, D-015, D-038 | HR-only immutable adjustments and negative reconciliation / authorization, ledger, arithmetic, idempotency, audit, and recovery tests | Candidate |
| FR-023 | BR-008, BR-020 | Evidence investigation | DEC-008, DEC-018, D-006, D-016, D-023, D-039 | Investigation and emergency access / role, object authorization, expiry, notification, audit, disclosure, and failure tests | Candidate |
| FR-024 | BR-009, BR-021 | Delegation synchronization | DEC-017, DEC-021, D-018, D-043 | Effective-dated reassignment / webhook, polling, eligibility, idempotency, terminal-state, audit, notification, conflict, and recovery tests | Candidate |
