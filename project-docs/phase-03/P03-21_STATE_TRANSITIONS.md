# Phase 03 — Stage 2 State-Transition Models

**Document ID:** GG-P03-STATE-001  
**Status:** DRAFT FOR OWNER REVIEW — Gate 2 input (NOT APPROVED)  
**Date:** 2026-12-16  
**Phase / Stage:** Phase 03 — UI/UX Design / Stage 2 — User Journeys and Interaction Flows  
**Task:** Prompt 3 — state-transition diagrams (companion to `P03-20_USER_JOURNEYS_AND_FLOWS.md`)

## Critical rule for this document
- **Approved status names and workflow steps** are quoted exactly from `02_SCOPE_AND_REQUIREMENTS.md`.
- **Allowed transitions and who may perform them are NOT approved.** `02` §2 and §3 state that status-transition permissions and exact editorial transitions must be confirmed in the detailed workflow specification. Every transition arrow below is therefore labelled **CANDIDATE — PENDING OQ-02 / OQ-05**, unless the step is directly from the approved workflow direction wording; even then the *actor permission* remains PENDING.
- Diagrams use dashed arrows for candidate or unspecified transitions. No candidate transition may be implemented or presented as approved until the owner confirms it in `08_DECISION_AND_CHANGE_LOG.md`.

---

## 1. Approved status vocabulary

### 1.1 Booking enquiry statuses (`02` §2) — APPROVED vocabulary

| # | Approved status label | Notes |
| --- | --- | --- |
| 1 | New Request | Expected initial state on submission (assumption to confirm under `OQ-05`) |
| 2 | Pending Review | Approved label; transition rules pending |
| 3 | Confirmed | Must be set only by an explicitly authorised staff action; enquiry is not confirmed until then (`02` §2; `01` §7) |
| 4 | Rejected | Approved label; reasons/notes pending `OQ-05` |
| 5 | Cancelled | Approved label; who may cancel and at what stages pending `OQ-05` |
| 6 | Completed | Approved label; transition rules pending |

### 1.2 Editorial workflow steps and visible states (`02` §3) — APPROVED

Approved workflow direction: Draft content → Preview → Submit for approval / review → Approve or return for changes → Schedule publication → Publish at the scheduled time → Support revisions/history → Support automatic unpublishing where configured.

Approved UI-visible states (where applicable): **draft, pending review, approved, scheduled, published, unpublished**.

Terminology note: **Preview** is an approved workflow step and a view of content; the approved *visible status* list does not include "preview" as a status. This document treats Preview as an action/view that does not change the saved status (`PROPOSED interpretation — confirm under OQ-05`).

### 1.3 Authentication states (not workflow statuses; policy pending `OQ-06`/`OQ-07`)

Unauthenticated · authenticating · MFA challenge or enrolment required · authenticated · session expired · signed out · locked/rate-limited (if policy exists) · access denied (authorization state, not authentication).

---

## 2. Booking enquiry lifecycle

### 2.1 Diagram — CANDIDATE transition model (NOT APPROVED)

```mermaid
flowchart LR
    Start(["Visitor submits enquiry (F-01)"]) --> NewRequest["New Request"]
    NewRequest -. "CANDIDATE: staff review begins (PENDING OQ-05)" .-> PendingReview["Pending Review"]
    NewRequest -. "CANDIDATE: cancelled before review (PENDING OQ-05)" .-> Cancelled["Cancelled"]
    PendingReview -. "CANDIDATE: staff confirms (PENDING OQ-05)" .-> Confirmed["Confirmed"]
    PendingReview -. "CANDIDATE: staff rejects (PENDING OQ-05)" .-> Rejected["Rejected"]
    PendingReview -. "CANDIDATE: cancelled (PENDING OQ-05)" .-> Cancelled
    Confirmed -. "CANDIDATE: cancelled after confirmation (PENDING OQ-05)" .-> Cancelled
    Confirmed -. "CANDIDATE: completed after stay/service (PENDING OQ-05)" .-> Completed["Completed"]
    Rejected -. "CANDIDATE: terminal state (confirm OQ-05)" .-> EndRej(["end"])
    Cancelled -. "CANDIDATE: terminal state (confirm OQ-05)" .-> EndCan(["end"])
    Completed -. "CANDIDATE: terminal state (confirm OQ-05)" .-> EndCom(["end"])
```

**Interpretation:** all dashed arrows are proposals for the owner to approve, modify, or reject. The diagram deliberately does not show `New Request → Confirmed` as a direct transition; whether skipping review is permitted must be an explicit owner decision.

### 2.2 Candidate transition table

| From | To | Candidate trigger | Actor permitted | Status |
| --- | --- | --- | --- | --- |
| (submission) | New Request | Visitor submits valid enquiry (F-01) | Visitor (public) | Initial state EXPECTED — confirm `OQ-05` |
| New Request | Pending Review | Staff begins handling | `PENDING OQ-02`/`OQ-05` | CANDIDATE — not approved |
| New Request | Cancelled | Cancelled before review | `PENDING OQ-02`/`OQ-05` | CANDIDATE — not approved |
| Pending Review | Confirmed | Staff confirms enquiry after appropriate checks | `PENDING OQ-02`/`OQ-05` | CANDIDATE — not approved |
| Pending Review | Rejected | Staff rejects enquiry | `PENDING OQ-02`/`OQ-05` | CANDIDATE — not approved |
| Pending Review | Cancelled | Enquiry cancelled during review | `PENDING OQ-02`/`OQ-05` | CANDIDATE — not approved |
| Confirmed | Cancelled | Cancellation after confirmation | `PENDING OQ-02`/`OQ-05` | CANDIDATE — not approved |
| Confirmed | Completed | Service/stay completed | `PENDING OQ-02`/`OQ-05` | CANDIDATE — not approved |
| Rejected / Cancelled / Completed | — (terminal) | No further transition shown | — | CANDIDATE — reopening/reinstatement not approved |
| New Request | Confirmed (direct) | — | — | NOT PROPOSED — would require explicit approval |
| Pending Review | Completed (direct) | — | — | NOT PROPOSED — would require explicit approval |

**Transition record requirements (candidate — confirm `OQ-05`/`OQ-08`):** each saved transition stores from-state, to-state, actor identity, timestamp displayed in IST, and optional/required note or reason (required fields `PENDING OQ-05`). A rejected save leaves the prior status unchanged and shows an error.

#### Additional unknowns for the enquiry lifecycle (do not assume)
- Whether visitors can see their enquiry's current status, and how (no visitor-facing tracking screen is approved).
- Whether a visitor can cancel their own enquiry, and through what channel.
- Required reason/note for Rejected, Cancelled, or any status change.
- Whether status changes trigger automatic visitor/staff notifications (templates `OQ-04`).
- Whether "Completed" is set manually or automatically (automation not approved).
- Reopening/reinstatement rules for terminal states.
- Whether bulk status changes exist.
- Whether status changes are reversible (e.g., Confirmed → Pending Review) — not proposed.
- Concurrency rules when two staff edit the same enquiry.
- Assignment/ownership model for enquiries — not in approved sources.

### 2.3 UI presentation rules for enquiry statuses (approved basis + proposed presentation)

- All six approved labels must be presented exactly as approved vocabulary and remain clearly distinguishable for staff (`02` §2, §3).
- Status is always shown with a **text label**, not colour alone; colour pairing is a Stage 5 design-system decision aligned to WCAG 2.2 AA.
- The UI must make clear to staff and visitors that **New Request / Pending Review is not a confirmed booking** until an authorised staff member explicitly changes status to Confirmed (`02` §2; `01` §7).
- Any visitor-facing copy shown alongside status must avoid implying guaranteed availability or payment; no payment statuses exist.
- Optimistic status updates are not shown: the new status is displayed only after the server confirms the saved change (PROPOSED interaction rule; see `P03-22`).

---

## 3. Editorial content lifecycle

### 3.1 Diagram — approved steps with candidate transitions marked

```mermaid
flowchart TD
    Draft["Draft (approved visible state)"] -->|"Preview action (view only; status unchanged - PROPOSED interpretation)"| Preview["Preview surface (not a status)"]
    Preview -->|"Return to editing"| Draft
    Draft -->|"Submit for approval/review (approved step; actor PENDING OQ-02/OQ-05)"| PendingReview["Pending Review (approved visible state)"]
    PendingReview -->|"Approve (approved step; actor PENDING OQ-02/OQ-05)"| Approved["Approved (approved visible state)"]
    PendingReview -->|"Return for changes (approved step; resulting state PENDING OQ-05)"| Draft
    Approved -->|"Schedule publication (approved step; actor PENDING OQ-02/OQ-05)"| Scheduled["Scheduled (approved visible state)"]
    Scheduled -->|"Publish at scheduled time (approved step; system)"| Published["Published (approved visible state)"]
    Published -->|"Automatic unpublishing where configured (approved capability; conditions PENDING OQ-05)"| Unpublished["Unpublished (approved visible state)"]

    Scheduled -. "CANDIDATE: reschedule (stays Scheduled) / cancel schedule (state PENDING OQ-05)" .-> Scheduled
    Published -. "CANDIDATE: manual unpublish (not explicitly approved - OQ-05)" .-> Unpublished
    Published -. "CANDIDATE: editing published content creates new draft/revision (OQ-05)" .-> Draft
    PendingReview -. "CANDIDATE: reject/withdraw submission (not in approved steps - OQ-05)" .-> Draft
    Unpublished -. "CANDIDATE: re-publish or re-enter workflow (OQ-05)" .-> Approved
```

Solid arrows reflect the approved workflow direction; dashed arrows are unspecified/candidate transitions requiring owner approval.

### 3.2 Transition table

| From | To | Basis | Actor permitted | Status |
| --- | --- | --- | --- | --- |
| Draft | (Preview view) | Approved workflow step "Preview"; view does not change saved status (`PROPOSED interpretation`) | `PENDING OQ-02` | Direction approved; permission pending |
| Preview | Draft (return to editor) | Same as above | `PENDING OQ-02` | Direction approved; permission pending |
| Draft | Pending Review | Approved step "Submit for approval/review" | `PENDING OQ-02`/`OQ-05` | Direction approved; permission pending |
| Pending Review | Approved | Approved step "Approve" | `PENDING OQ-02`/`OQ-05` | Direction approved; permission pending |
| Pending Review | Draft (or another state) | Approved step "return for changes"; resulting visible state not specified | `PENDING OQ-02`/`OQ-05` | Resulting state PENDING `OQ-05` |
| Approved | Scheduled | Approved step "Schedule publication" | `PENDING OQ-02`/`OQ-05` | Direction approved; permission pending |
| Scheduled | Published | Approved step "Publish at the scheduled time" (system job) | System scheduler (`D0`) | Direction approved; conditions/timezone pending |
| Published | Unpublished | Approved capability "automatic unpublishing where configured" | System scheduler (`D0`) | Direction approved; configuration conditions PENDING `OQ-05` |
| Scheduled | Scheduled (reschedule) or other | Not specified | `PENDING OQ-05` | CANDIDATE — not approved |
| Scheduled | Approved / Draft (cancel schedule) | Not specified | `PENDING OQ-05` | CANDIDATE — not approved |
| Published | Unpublished (manual) | Not explicitly in approved steps | `PENDING OQ-05` | CANDIDATE — not approved |
| Published / Scheduled | Draft (new revision) | Not specified | `PENDING OQ-05` | CANDIDATE — not approved |
| Pending Review | Draft (withdraw) | Not specified | `PENDING OQ-05` | CANDIDATE — not approved |
| Unpublished | Approved / Scheduled / Published (re-publish) | Not specified | `PENDING OQ-05` | CANDIDATE — not approved |

### 3.3 Revision/history rules (all PENDING `OQ-05` unless stated)

- Revisions/history are an approved capability (`02` §3), but **when** a revision is created (every save, on submit, on approval, on publish), **what** is retained, whether comparison/diff and restore exist, and **who** can view/restore are `PENDING OQ-05` (architecture/storage implications `D0`, `OQ-25`).
- Preview must show draft content to authorised staff and must be clearly labelled as an unpublished preview; preview must not accidentally become the public published view (`Stage 6` annotation / `D0`).

### 3.4 Scheduling and auto-unpublish rules (approved direction + pending details)

- Publication date/time is entered/displayed in **IST** context (`01` §5). Display format conventions finalised in Stage 5.
- "Automatic unpublishing where configured" is approved; **configuration location, who configures it, permissible conditions, whether it can be cancelled, and failure handling are `PENDING OQ-05`/architecture**.
- Scheduled job failures must be observable and recoverable (`05` D6); status must not silently change to Published/Unpublished when a job fails. Observable failure state and retry mechanics `PENDING` architecture.
- Scheduler feasibility at zero cost (`OQ-25`) must be verified before the design treats scheduled publication as available.

### 3.5 UI presentation rules for editorial states

- The six approved visible states (draft, pending review, approved, scheduled, published, unpublished) must be visibly distinguishable where applicable (`02` §3), using shared status components with text label + non-colour cue.
- Preview is visually and textually distinguished from published view (e.g., persistent preview label/banner proposed in Stage 3/6).
- Revision history, scheduling metadata, and status changes display timestamps in IST context.
- Actions that are not permitted for the role are unavailable, and any direct unauthorized attempt yields a permission-denied state with server-side rejection (`03` §3; matrix `PENDING OQ-02`).

### 3.6 Editorial unknowns summary (do not assume)

- Who exactly may draft, edit others' drafts, preview, submit, approve/return, schedule, publish, unpublish, view history, restore revisions, or configure auto-unpublish (`OQ-02`, `OQ-05`).
- Whether the same person can author and approve (`OQ-05`).
- Required comments/reasons for return/rejection (`OQ-05`).
- Resulting status label after "return for changes" (`OQ-05`).
- Behaviour when editing already-approved/scheduled/published content (`OQ-05`).
- Reschedule/cancel schedule/manual publish/manual unpublish/re-publish routes (`OQ-05`).
- Auto-unpublish configuration rules and timezone (`OQ-05`).
- Revision creation points, retention, compare/restore (`OQ-05`, `OQ-25`).
- Failed job state naming and recovery UX (`OQ-05`, architecture).

---

## 4. Authentication / access state model (policy pending)

```mermaid
flowchart LR
    Unauth["Unauthenticated"] -->|"Open CMS / protected route"| SignIn["Sign in (CMS-A01)"]
    SignIn -->|"Credentials valid (email/password) or Google return"| MFACheck{"MFA required by policy? (PENDING OQ-06)"}
    MFACheck -->|"Yes, not enrolled"| Enrol["MFA enrolment (PENDING OQ-06)"]
    Enrol --> Challenge["MFA challenge (CMS-A02)"]
    MFACheck -->|"Yes, enrolled"| Challenge
    MFACheck -->|"No / policy not required"| Auth["Authenticated session"]
    Challenge -->|"Passed"| Auth
    Challenge -->|"Failed / expired"| MFAFail["MFA error; retry; lockout/recovery PENDING OQ-06/OQ-07"]
    MFAFail --> Challenge
    SignIn -->|"Invalid credentials / Google cancelled or refused"| SignInErr["Sign-in error; retry (generic messaging)"]
    SignInErr --> SignIn
    Auth -->|"Session timeout (duration PENDING OQ-07)"| Expired["Session expired (CMS-A05)"]
    Expired -->|"Re-authenticate"| SignIn
    Auth -->|"Sign out"| SignedOut["Signed out; session ended"]
    SignedOut --> SignIn
    Auth -->|"No approved role/permission (PENDING OQ-02)"| Denied["Access denied / account not authorised (CMS-A04)"]

    Auth -. "Authorization check on every request (role matrix PENDING OQ-02)" .-> Authz["Permitted surface vs permission-denied state"]
```

- Authentication and authorization are separate: a valid session does not grant access without an approved permission (`03` §3).
- Lockout/rate limiting, password reset, recovery, MFA methods and enforcement, session timeout, and whether Google sessions need additional MFA are all `PENDING OQ-06`/`OQ-07`.

---

## 5. Shared UI interaction states (apply to every screen)

These are generic interface states, not workflow statuses. Full pattern rules are in `P03-22_SCREEN_INVENTORY_AND_INTERACTION_SPEC.md`.

| UI state | Definition | Behaviour rules (PROPOSED unless sourced) |
| --- | --- | --- |
| Default/ready | Screen loaded with data/actions | Normal presentation |
| Loading | Data or action in progress | Non-blocking indicator; controls that would duplicate the action disabled; announce loading for assistive tech where appropriate |
| Empty | No records exist or none match filters | Plain explanation + permitted primary action (e.g., clear filters); no fake data |
| Validation error | User input fails approved rules (rules themselves PENDING per area) | Inline messages + error summary; focus to summary; preserve entered values; text/icon not colour alone |
| System error | Request/server/network failure | Persistent error message with retry; preserve input; no fabricated success; avoid leaking technical/secrets |
| Success | Action completed | Clear confirmation and next step; success state for enquiry submission must repeat "not a confirmed booking" |
| Disabled | Action unavailable due to state/permission | Explained where non-obvious; not used as sole authorization control |
| Permission denied | Authenticated user lacks permission | Clear, non-blaming message (CMS-A04); no restricted data shown; denial audited (candidate) |
| In-flight/submitting | Action sent, awaiting response | Prevent duplicate submissions; progress indicator; controls re-enabled on error |

---

## 6. Gate 2 stop point

These state models are submitted for Gate 2 approval together with `P03-20` and `P03-22`. **Stage 3 wireframes (Prompt 4) are not started.** Owner approval of transitions/permissions in `OQ-02` and `OQ-05` is requested before wireframes treat any dashed candidate arrow as real.
