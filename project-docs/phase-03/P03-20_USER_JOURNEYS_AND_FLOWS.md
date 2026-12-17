# Phase 03 — Stage 2 User Journeys and Interaction Flows

**Document ID:** GG-P03-FLOW-001  
**Status:** DRAFT FOR OWNER REVIEW — Gate 2 input (NOT APPROVED)  
**Date:** 2026-12-16  
**Phase / Stage:** Phase 03 — UI/UX Design / Stage 2 — User Journeys and Interaction Flows  
**Task:** Prompt 3 — User journeys and flows  
**Authorization / Gate 1 note:** The project owner instructed "next process start" after delivery of the Stage 1 IA package. This is recorded as owner approval to proceed to Stage 2 (user flows) on the IA as drafted at Gate 1; any IA change can still be requested before wireframes. Stages 3–8 (wireframes onward) remain NOT authorized until Gate 2 approval.

## Guiding limits
- No unapproved role permissions, booking fields, validation rules, notification templates, or state transitions are invented. Every such detail is either referenced to an approved source or marked `PENDING (OQ-xx)` / `CANDIDATE`.
- No CMS module names are invented. CMS surfaces are named by **flow function only** (e.g., "enquiry-handling surface"), with module placement marked `PENDING OQ-01`.
- No hotel facts or real personal data are used. Field labels are placeholders where field definitions are unconfirmed.
- Actors: `VIS` = public website visitor (approved group); `STAFF` = authenticated CMS user acting within an approved permission (display name/role pending `OQ-02`); `ADMIN` = administrator (provisional group from brief; permissions pending `OQ-02`); `SYS` = system behaviour.

## Companion documents
- `P03-10_INFORMATION_ARCHITECTURE.md` — IA / destination IDs
- `P03-21_STATE_TRANSITIONS.md` — enquiry, editorial, auth state models
- `P03-22_SCREEN_INVENTORY_AND_INTERACTION_SPEC.md` — screen inventory and interaction rules
- `P03-02_OPEN_QUESTIONS_REGISTER.md` — IDs referenced as `OQ-xx`

---

## 1. Flow catalogue

| Flow ID | Flow | Primary actor(s) | Entry point | Primary screens (from inventory) | Key open questions |
| --- | --- | --- | --- | --- | --- |
| F-01 | Public booking enquiry | VIS, SYS | Global CTA, direct Booking URL, contextual CTA | PUB-09, SHELL | OQ-03, OQ-04, OQ-05, OQ-17, OQ-18, OQ-19, OQ-21 |
| F-02 | Staff enquiry handling | STAFF, ADMIN, SYS | Authenticated CMS enquiry surface | CMS-F02-01, CMS-F02-02, CMS-A04 | OQ-01, OQ-02, OQ-05, OQ-08, OQ-21 |
| F-03 | Content drafting and preview | STAFF (content), SYS | CMS content workspace | CMS-F03-01, CMS-F03-02, CMS-F03-03 | OQ-01, OQ-02, OQ-05, OQ-11 |
| F-04 | Review and approval | STAFF (reviewer), STAFF (author), SYS | Review queue or notification link | CMS-F04-01, CMS-F04-02, CMS-F03-03 | OQ-02, OQ-05, OQ-04 |
| F-05 | Scheduling and publication | STAFF (scheduler/publisher), SYS scheduler | Approved content scheduling control | CMS-F05-01, CMS-F05-02 | OQ-05, OQ-25, OQ-08, OQ-04 |
| F-06 | Media management | STAFF (media permissions pending), SYS | CMS media surface or editor upload | CMS-F06-01, CMS-F06-02, CMS-F06-03 | OQ-01, OQ-02, OQ-11, OQ-25 |
| F-07 | Authentication and MFA | Unauthenticated CMS user, external IdP, SYS | CMS URL / protected route | CMS-A01, CMS-A02, CMS-A03, CMS-A04, CMS-A05 | OQ-06, OQ-07, OQ-25 |
| F-08 | Administrative access | ADMIN, SYS | Authenticated CMS administrative surfaces | CMS-F08-01..03, CMS-A04 | OQ-01, OQ-02, OQ-07, OQ-08 |

**Mandatory path coverage for every flow:** main success path; alternate paths; validation and error states; permission checks (and permission-denied path); notifications/integration touchpoints where relevant; audit events where relevant. Generic visual/interaction patterns live in `P03-22_SCREEN_INVENTORY_AND_INTERACTION_SPEC.md`.

**Diagram legend:** solid arrows = approved-direction path; dashed arrows in state diagrams (`P03-21`) = candidate transitions pending `OQ-05`; labels in diagrams carry `PENDING` markers wherever approval is missing.

---

## 2. F-01 — Public booking enquiry

### 2.1 Specification

| Field | Detail |
| --- | --- |
| Actors | VIS (public visitor); SYS; staff notification recipients (recipients pending `OQ-04`) |
| Entry points | Global header CTA "Booking enquiry" (PUB shell); direct link to PUB-09 Booking; contextual CTA from Rooms/Offers or other approved pages (proposed paths from IA) |
| Preconditions | Public site reachable; Booking page exists within the 10 approved pages; enquiry intake service available (D0); visitor does not need an account |
| Postconditions (success) | Enquiry record created; visitor sees enquiry-received state that states it is **not a confirmed booking**; notification attempts recorded; audit event recorded |

#### Main success path
1. VIS selects an enquiry CTA or opens PUB-09 Booking directly.
2. SYS displays PUB-09 with: enquiry-only explanation, the enquiry form fields (`FIELDS PENDING OQ-03`), consent/privacy content if required (`PENDING OQ-17`, `OQ-18`), and a "Submit enquiry" action.
3. VIS completes the fields and activates Submit enquiry.
4. SYS runs client-side validation per rules to be approved (`PENDING OQ-03`) and prevents duplicate submission while the request is in flight (pattern proposed in `P03-22` §3).
5. SYS accepts the valid submission, creates the enquiry record with status `New Request` (expected initial status — confirm under `OQ-05`), and stores the submission timestamp in IST display convention (`01` §5).
6. SYS displays the PUB-09 success state: confirmation that the enquiry was received, explicit statement that it is **not a confirmed booking or payment**, enquiry reference if approved (format `PENDING` architecture), and next-step explanation only if approved.
7. Integration touchpoints (if configured and approved): visitor acknowledgement and staff alert through approved **Email** and/or **WhatsApp** categories — templates, recipients, and triggers `PENDING OQ-04`; providers `PENDING OQ-19`/`OQ-20`.
8. SYS records audit event(s) for the enquiry submission and notification dispatch outcome (event taxonomy `PENDING OQ-08`).

#### Alternate paths
- **A1 — Notification delivery fails:** Enquiry record must remain saved and visible to staff; the visitor success state must not be retracted; failure is surfaced to staff on the enquiry surface or operations channel. Exact expected behaviour `PENDING OQ-21` (fallback rule from `03` §4: integration failure must not corrupt core records).
- **A2 — Visitor leaves mid-form:** No draft-saving or auto-save is approved; if the visitor returns, form state is not assumed to persist. Unsaved-changes warning on navigation is a PROPOSED pattern (`P03-22` §3) to be confirmed in design.
- **A3 — Visitor navigates back / resubmits:** SYS guards against duplicate submissions (double-click disable; server-side idempotency rules `PENDING` architecture).
- **A4 — Event/general enquiry routing:** If a visitor reaches an enquiry path from Events or Contact, routing to Booking or a separate path is `PENDING OQ-15`; this flow does not assume a second intake workflow.

#### Validation and error states
- Field-level validation failure → inline error messages + error summary at top of form; focus moved to summary; entered values preserved; errors use text and icon, not colour alone (`PENDING OQ-03` for rules; pattern in `P03-22`).
- Server validation rejection → form-level error with guidance; values preserved.
- Network/server error → persistent error banner with retry guidance; values preserved; no success state shown.
- Rate-limited or blocked request (login/abuse protection for public form `PENDING` architecture) → generic error message; exact copy `PENDING` security specification.
- Loading state → submit control shows progress and is disabled; page states defined in inventory.

#### Permission checks
- Public visitors may submit an enquiry without authentication.
- No visitor-facing capability to set status, mark Confirmed, or access staff data.
- Server-side validation/authorization and RLS are architecture/D0 enforcement (`03` §3); hiding UI is not authorization.

#### Notifications / integration touchpoints
- Email category: visitor acknowledgement + staff alert (templates/recipients `PENDING OQ-04`; provider `PENDING OQ-19`/`OQ-20`).
- WhatsApp category: only if owner confirms functional scope `PENDING OQ-20`; no WhatsApp flow assumed.
- No payment gateway, no maps, no analytics event names assumed here.

#### Audit events (candidate taxonomy — `PENDING OQ-08`)
- `enquiry.submitted` (actor type = visitor, timestamp, enquiry reference; no unnecessary PII beyond record).
- `enquiry.notification_dispatch_succeeded` / `enquiry.notification_dispatch_failed` (per channel; no tokens/secrets).
- Denied/abuse events if applicable (`PENDING` security spec).

**Screen references:** PUB-09 Booking (default, loading, validation-error, server-error, success); SHELL global CTA; PUB-03/PUB-07 contextual CTAs (proposed).

**Unknowns:** `OQ-03` fields/validation; `OQ-04` templates/recipients; `OQ-05` status transitions/initial status; `OQ-08` audit taxonomy; `OQ-15` Contact/Events routing; `OQ-17`/`OQ-18` legal/consent placement; `OQ-19`/`OQ-20` provider/functional scope; `OQ-21` failure behaviour.

### 2.2 Flow diagram

```mermaid
flowchart TD
    A["Visitor uses enquiry CTA or opens PUB-09 Booking"] --> B["SYS shows enquiry-only notice + form (fields PENDING OQ-03)"]
    B --> C["Visitor completes fields and submits"]
    C --> D{"Client validation passes? (rules PENDING OQ-03)"}
    D -->|No| E["Inline errors + error summary; focus to summary; input preserved"]
    E --> C
    D -->|Yes| F["Submit control disabled while request in flight"]
    F --> G{"Server accepts enquiry?"}
    G -->|No: server or network error| H["Persistent error state with retry; input preserved"]
    H --> C
    G -->|Yes| I["Enquiry record created - status New Request (confirm OQ-05)"]
    I --> J["PUB-09 success state: enquiry received, NOT a confirmed booking"]
    I --> K["Notification attempts: approved Email / WhatsApp categories (templates PENDING OQ-04, providers PENDING OQ-19/OQ-20)"]
    K -->|Delivery fails| L["Record remains saved; failure surfaced to staff (PENDING OQ-21)"]
    I --> M["Audit event: enquiry.submitted (taxonomy PENDING OQ-08)"]
    J --> N["Visitor continues browsing or ends session"]
```

---

## 3. F-02 — Staff enquiry handling

### 3.1 Specification

| Field | Detail |
| --- | --- |
| Actors | STAFF with enquiry-handling permission (`role names/permissions PENDING OQ-02`); ADMIN (provisional); SYS |
| Entry points | Authenticated CMS shell → enquiry-handling surface (module placement `PENDING OQ-01`); optional staff notification deep link (`PENDING OQ-04`) |
| Preconditions | Staff authenticated and, where enforced, MFA completed (`OQ-06`, `OQ-07`); role permits enquiry viewing/updating (`OQ-02`); enquiry record exists |
| Postconditions | Status updated only per approved transition matrix (`OQ-05`); change recorded with actor/timestamp IST; audit event recorded; notification triggered if configured (`OQ-04`) |

#### Main success path
1. STAFF completes sign-in (F-07) and lands in the CMS shell.
2. STAFF opens the enquiry-handling surface (module/route `PENDING OQ-01`).
3. SYS displays the enquiry list with columns to be confirmed (`PENDING` data model; reference/status/received date IST are candidate columns — not approved fields) and filters/search if included in approved scope (`PENDING OQ-01`/`OQ-11`).
4. STAFF opens an enquiry currently in `New Request`. Detail view shows the submitted information, current status clearly labelled, and the actions allowed by the role (`OQ-02`, `OQ-05`).
5. STAFF reviews details and selects a next status in line with the candidate transition model (`P03-21`; transitions and allowed actors `PENDING OQ-05`).
6. STAFF confirms the change; if a note/reason is required by approved rules (`PENDING OQ-05`), a validation error appears until completed.
7. SYS saves the status change atomically, records from-state, to-state, actor, timestamp (displayed IST), and any note; audit event recorded.
8. If configured (`PENDING OQ-04`), SYS triggers a status notification through approved categories to visitor and/or staff; provider `PENDING OQ-19`/`OQ-20`.
9. The enquiry list and detail view update to show the new status; the "Confirmed" state is only shown after a permitted role explicitly sets it (`02` §2; `01` §7).

#### Alternate paths
- **A1 — Concurrent update:** Another staff member changes the same enquiry between load and save → SYS rejects stale update and shows a conflict message with option to reload current data (`PENDING` concurrency contract).
- **A2 — Note/reason required:** STAFF cannot save without a value (only if approved rules require it).
- **A3 — Notification failure:** Status change is saved; notification failure is surfaced (e.g., on the enquiry detail) without corrupting record (`03` §4; exact behaviour `PENDING OQ-21`).
- **A4 — View-only staff:** If matrix grants read-only access, detail view shows status and allows no edits; controls disabled with explanation (`PENDING OQ-02`).
- **A5 — Bulk actions:** Not assumed; require approved scope and `OQ-05`.
- **A6 — Assignment/ownership of enquiries:** Not in approved sources; not designed. Recorded in `P03-21` unknowns.

#### Validation and error states
- Loading state while records fetch; skeleton/placeholder (`Stage 5`).
- Empty state when no enquiries exist or filters match none (with explanatory copy and clear-filter action where applicable).
- Fetch/server error → error state with retry; no fabricated data shown.
- Record not found/no longer available → not-found state with return to list.
- Validation error on required note/reason (`PENDING OQ-05`).
- Stale update conflict.
- Permission denied (see below).

#### Permission checks
- Entry requires authentication; MFA policy `PENDING OQ-06`.
- View, update, status transitions, and any export/delete capabilities are all `PENDING OQ-02`/`OQ-05`; the UI must not present actions the role lacks, and the server must reject unauthorized requests regardless of UI (`03` §3).
- Unauthorized direct navigation → CMS-A04 access-denied state without exposing enquiry data; denial attempt audit event (candidate, `PENDING OQ-08`).

#### Notifications / integration touchpoints
- Enquiry acknowledgement/status notification templates `PENDING OQ-04`.
- Email/WhatsApp provider scope `PENDING OQ-20`; failure `PENDING OQ-21`.

#### Audit events (candidate taxonomy — `PENDING OQ-08`)
- `enquiry.viewed` (if logging views is approved; minimises PII), `enquiry.status_changed` (from, to, actor, timestamp, note ref), `enquiry.note_added` (if notes exist), `access.denied` (unauthorized attempt), `enquiry.notification_failed`.

**Screen references:** CMS-F02-01 Enquiry list; CMS-F02-02 Enquiry detail/status panel; CMS-A04 Access denied.

**Unknowns:** `OQ-01` module placement; `OQ-02` roles/permissions; `OQ-05` ALLOWED TRANSITIONS (diagram `P03-21` is candidate only), required notes/reasons, assignment/ownership; `OQ-08` audit fields/retention/visibility; `OQ-21` failure UX.

### 3.2 Flow diagram

```mermaid
flowchart TD
    A["STAFF completes sign-in (F-07)"] --> B["Open enquiry-handling surface (module PENDING OQ-01)"]
    B --> C{"Permitted to view enquiries? (OQ-02)"}
    C -->|No| D["CMS-A04 access denied; denial audit event (candidate)"]
    C -->|Yes| E{"Load list succeeds?"}
    E -->|No| F["Error state with retry"]
    E -->|Yes| G{"Enquiries exist?"}
    G -->|No| H["Empty state"]
    G -->|Yes| I["Enquiry list with status counts/labels"]
    I --> J["Open enquiry detail"]
    J --> K["Choose next status from permitted transitions (PENDING OQ-05)"]
    K --> L{"Permitted role action and valid input?"}
    L -->|No, permission| D
    L -->|No, validation| M["Show field/action error; keep previous status"]
    M --> K
    L -->|Stale version| N["Conflict notice + reload option (concurrency contract PENDING)"]
    N --> J
    L -->|Yes| O["Save status change: from, to, actor, timestamp IST"]
    O --> P["Audit event: enquiry.status_changed (candidate, OQ-08)"]
    O --> Q["Trigger configured notification (templates OQ-04, providers OQ-19/OQ-20)"]
    Q -->|Delivery fails| R["Status remains saved; failure surfaced (OQ-21)"]
    O --> S["Updated status shown in list/detail"]
```

---

## 4. F-03 — Content drafting and preview

### 4.1 Specification

| Field | Detail |
| --- | --- |
| Actors | STAFF with content drafting permission (`OQ-02`); SYS |
| Entry points | Authenticated CMS shell → content workspace/editor (module `PENDING OQ-01`); optional "create content" action from content list |
| Preconditions | Staff authenticated; permission to create/edit content (`OQ-02`, pending); content types and fields defined by the approved module register/scope (`OQ-01`, `OQ-11`) |
| Postconditions | Content saved as draft/revision; preview accessible only to authorised staff; submission moves item to `Pending Review` only if transition is approved (`OQ-05`) |

#### Main success path
1. STAFF opens the content workspace (module identity `PENDING OQ-01`).
2. STAFF creates a new content item or opens an existing draft.
3. SYS displays the editor with content fields for the content type (`FIELDS PENDING OQ-01`/`OQ-11`), visible status label `Draft`, and revision context where available.
4. STAFF enters content. SYS saves the draft by the save mechanism approved for implementation (`PENDING` architecture/`OQ-11`; auto-save is NOT assumed).
5. STAFF activates Preview. SYS opens the preview surface (`CMS-F03-03`) showing the draft as it would render, clearly labelled as a preview of unpublished content.
6. STAFF returns to editor; revisions/history entries are captured per approved rules (`PENDING OQ-05`/architecture).
7. STAFF activates Submit for review. If the transition and role permission are confirmed (`OQ-05`), status becomes `Pending Review`; otherwise the action is shown as unavailable/`PENDING` until approved.
8. SYS records audit events for save, preview access (if approved), and submission; notifies reviewers per `PENDING OQ-04`.

#### Alternate paths
- **A1 — Save fails (network/server):** Show persistent error with retry; unsaved changes warning; content retained in the editor state as far as technically possible (`PENDING` architecture).
- **A2 — Validation errors on required content fields:** Inline errors + summary; draft can still be saved if partial drafts are allowed (`PENDING OQ-11`); do not assume partial draft rules.
- **A3 — Preview unavailable/fails:** Error state in preview with return-to-editor action; draft unchanged.
- **A4 — Editing a published or scheduled item:** Whether edits create a new draft/revision and require re-approval is `PENDING OQ-05`. No behaviour assumed.
- **A5 — Concurrent editing:** Whether simultaneous editing is supported or last-write-wins/conflict handling applies is `PENDING` architecture; design assumes conflict notice pattern.
- **A6 — Session expiry while editing:** Redirect to sign-in with return path; preservation of unsaved content `PENDING OQ-07`/`OQ-11`.

#### Validation and error states
- Field-level validation (`rules PENDING OQ-01`/`OQ-11`), error summary, preserved input.
- Unsaved-changes indicator (PROPOSED pattern).
- Editor loading state; content not found; permission-denied; server error on save; preview load failure.

#### Permission checks
- Create/edit requires authenticated staff with permission; whether authors may edit others' drafts, only their own, or publish directly is `PENDING OQ-02`/`OQ-05` (no assumptions).
- Read-only or unpermitted users see disabled/unavailable controls and server rejects unauthorized saves; access-denied state for direct URL access.

#### Notifications / integration touchpoints
- Reviewer notification on submit (`PENDING OQ-04`; channel/provider `PENDING OQ-19`/`OQ-20`).
- Media used in content follows F-06 (no separate integration).

#### Audit events (candidate — `PENDING OQ-08`)
- `content.created`, `content.draft_saved`, `content.previewed` (if approved), `content.submitted_for_review`, `content.save_failed` (if operational logging includes failures).

**Screen references:** CMS-F03-01 Content list/workspace entry; CMS-F03-02 Content editor; CMS-F03-03 Preview surface; CMS-A04.

**Unknowns:** `OQ-01` module/content types; `OQ-02` permissions; `OQ-05` transitions, revision rules, re-approval after edits; `OQ-11` field scope; architecture save/conflict model `D0`.

### 4.2 Flow diagram

```mermaid
flowchart TD
    A["STAFF opens content workspace (module PENDING OQ-01)"] --> B{"Authenticated and permitted? (OQ-02)"}
    B -->|No| C["CMS-A04 access denied"]
    B -->|Yes| D["Create new item or open draft"]
    D --> E["Editor with status label Draft; fields PENDING OQ-01/OQ-11"]
    E --> F["STAFF edits content and saves"]
    F --> G{"Save succeeds and validates?"}
    G -->|Network/server failure| H["Persistent error + retry; unsaved changes preserved/warned"]
    H --> F
    G -->|Field validation error| I["Inline errors + summary; input preserved"]
    I --> F
    G -->|Yes| J["Draft/revision saved (audit: content.draft_saved, candidate)"]
    J --> K["STAFF activates Preview"]
    K --> L{"Preview available and permitted?"}
    L -->|No| M["Preview error state; return to editor"]
    M --> E
    L -->|Yes| N["CMS-F03-03 Preview surface labelled as unpublished preview"]
    N --> O["Return to editor"]
    O --> P["STAFF activates Submit for review"]
    P --> Q{"Transition and role approved? (OQ-05)"}
    Q -->|Not approved| R["Action unavailable or marked PENDING; item stays Draft"]
    Q -->|Yes| S["Status Pending Review; audit + reviewer notification (OQ-04)"]
    S --> T["Continue to F-04 Review"]
```

---

## 5. F-04 — Review and approval

### 5.1 Specification

| Field | Detail |
| --- | --- |
| Actors | STAFF acting as reviewer (`role identity PENDING OQ-02`/`OQ-05`); STAFF author (for return/revise); SYS |
| Entry points | CMS review queue/list (module `PENDING OQ-01`); direct link from reviewer notification (`PENDING OQ-04`); item detail |
| Preconditions | Content in `Pending Review`; reviewer authenticated and authorised to approve/return (pending matrix) |
| Postconditions | Item becomes `Approved` (eligible for scheduling) or is returned to the author with resulting state per `OQ-05`; decision recorded with actor/timestamp IST; notifications/audit recorded |

#### Main success path
1. Reviewer opens the review queue/surface and selects a `Pending Review` item.
2. SYS shows content details, current status, author, submission timestamp (IST), and revision snapshot/preview link.
3. Reviewer opens preview (CMS-F03-03) to review the rendered content.
4. Reviewer chooses **Approve** or **Return for changes** (approved workflow direction: "Approve or return for changes", `02` §3).
5. SYS performs role permission check (pending matrix) and records the decision.
6. If **Approve**: status becomes `Approved`; reviewer identity and timestamp recorded; audit event recorded; item becomes available for scheduling (F-05) only if approved transition allows.
7. If **Return for changes**: item returns to the author for revision; exact resulting status label and required comment/reason are `PENDING OQ-05` (the approved visible-state list has no separate "Returned" label — do not invent one without approval). Author notification triggered if configured (`PENDING OQ-04`).
8. Decision confirmation shown to reviewer; queue updates to remove/relabel item.

#### Alternate paths
- **A1 — Self-review (author approving own content):** Allowed or forbidden `PENDING OQ-05`; no assumption.
- **A2 — Rejection/return without comment:** Whether a comment is required is `PENDING OQ-05`; validation shows error if required.
- **A3 — Simultaneous review decisions:** First saved decision wins; second reviewer receives conflict/state-changed notice.
- **A4 — Content changed after approval:** Re-approval trigger and state handling `PENDING OQ-05`.
- **A5 — Reviewer lacks permission:** Approve/Return controls unavailable; direct attempt rejected server-side and access-denied state shown.

#### Validation and error states
- Empty review queue → empty state explaining no items pending review.
- Load error; item not found/off-list; save error on decision (retry); conflict state; permission denied.
- Comment/reason field validation only per `PENDING OQ-05`.

#### Permission checks
- Approve/return actions only for roles with the approved approval permission (`OQ-02`); server-side enforcement mandatory (`03` §3).
- Reviewer may preview content only if authorised for that content item (`OQ-02`).

#### Notifications / integration touchpoints
- Reviewer notification on submission (from F-03) and author notification on approval/return (`PENDING OQ-04`; channels `PENDING OQ-19`/`OQ-20`).

#### Audit events (candidate — `PENDING OQ-08`)
- `content.approved`, `content.returned_for_changes` (with actor, timestamp, comment reference), `content.approval_attempt_denied` (if denied action attempted).

**Screen references:** CMS-F04-01 Review queue; CMS-F04-02 Review detail/decision panel; CMS-F03-03 Preview; CMS-A04.

**Unknowns:** `OQ-02` reviewer role/permission; `OQ-05` allowed approve/return transitions, resulting state after return, required comments, self-approval rule, post-approval edit rule; `OQ-04` notification; `OQ-08` audit.

### 5.2 Flow diagram

```mermaid
flowchart TD
    A["Reviewer opens review surface (module PENDING OQ-01)"] --> B{"Authenticated and review permission? (OQ-02)"}
    B -->|No| C["CMS-A04 access denied; server rejects action"]
    B -->|Yes| D{"Pending Review items exist?"}
    D -->|No| E["Empty state"]
    D -->|Yes| F["Open item detail: content, status, author, timestamp IST"]
    F --> G["Open preview CMS-F03-03"]
    G --> H{"Decision"}
    H -->|Approve| I{"Approval transition permitted? (OQ-05)"}
    I -->|No| J["Action unavailable / PENDING; item unchanged"]
    I -->|Yes| K["Status Approved; record reviewer + timestamp IST"]
    K --> L["Audit event: content.approved (candidate)"]
    K --> M["Author notification if configured (OQ-04)"]
    M --> N["Eligible for Scheduling F-05"]
    H -->|Return for changes| O{"Return transition permitted and input valid? (OQ-05)"}
    O -->|No| P["Validation error or unavailable action"]
    O -->|Yes| Q["Return to author; resulting state label PENDING OQ-05"]
    Q --> R["Audit event: content.returned_for_changes (candidate)"]
    Q --> S["Author notified if configured; author revises in F-03"]
    K --> T["Concurrent decision conflict? Reload state"]
```

---

## 6. F-05 — Scheduling and publication

### 6.1 Specification

| Field | Detail |
| --- | --- |
| Actors | STAFF with scheduling/publishing permission (`OQ-02`, `OQ-05`); SYS scheduled job behaviour (implementation and scheduler availability `D0`/`OQ-25`) |
| Entry points | Approved content item → scheduling control (module `PENDING OQ-01`); scheduled/published status view |
| Preconditions | Content is `Approved`; staff authorised; scheduling capability verified feasible on zero-budget stack (`OQ-25`— pending verification); timezone conventions defined (`01` §5: IST) |
| Postconditions | Item becomes `Scheduled` with stored publication datetime; at scheduled time SYS publishes it → `Published`; auto-unpublish where configured → `Unpublished`; all outcomes observable and audited |

#### Main success path
1. STAFF opens an approved content item and chooses **Schedule publication** (label proposed).
2. SYS displays scheduling form: publication date/time (IST), optional automatic unpublish date/time "where configured" (approved capability; configuration rules `PENDING OQ-05`).
3. STAFF sets date/time values and confirms.
4. SYS validates: required fields, valid date/time, future publication time, unpublish after publish if both provided (candidate validation rules `PENDING OQ-05`; error shown otherwise).
5. SYS saves the schedule; status becomes `Scheduled`; item appears in scheduled list/view with publication time shown in IST; audit event recorded.
6. At the scheduled time, SYS publishes the item; status becomes `Published`; public page reflects the change; audit event recorded.
7. If auto-unpublish is configured and due, SYS unpublishes the item at the configured time; status becomes `Unpublished`; public page no longer shows the content; audit event recorded.
8. SYS records job outcomes so failures are observable to authorised staff (`05` D6: failed jobs observable and recoverable); alerting channel `PENDING OQ-21`.

#### Alternate paths
- **A1 — Reschedule or cancel scheduled publication:** Whether allowed and which state it returns to is `PENDING OQ-05`; control exists only if approved. Candidate transitions in `P03-21`.
- **A2 — Scheduled job fails:** Item must not silently appear published or unpublished; failure status/message surfaced in CMS; retry path per approved recovery design (`PENDING OQ-05`/architecture); audit event for failure.
- **A3 — Auto-unpublish time reached but content already changed:** Behaviour `PENDING OQ-05`.
- **A4 — Manual publish/unpublish now:** Not explicitly approved; not designed until confirmed (`PENDING OQ-05`).
- **A5 — Scheduling capability not available at zero cost:** Design flags the limitation to owner; do not activate paid scheduler (`01` §6; `OQ-25`).

#### Validation and error states
- Date/time invalid, missing, in the past, or unpublish not after publish → field errors + summary; input preserved.
- Save/permission/server errors with retry; stale/concurrent schedule change conflict.
- Scheduled list empty state; loading; job failure status visible.
- Timezone display: all schedule times and history timestamps shown with IST context; relative wording only alongside absolute IST time (pattern to confirm Stage 5).

#### Permission checks
- Only role(s) authorised to schedule/publish see and use the control (`OQ-02`, `OQ-05`); server rejects unauthorised schedule requests; permission-denied state; denied attempts audited (candidate).
- System scheduled jobs run under server-side authority with secrets not exposed to client (`03` §3).

#### Notifications / integration touchpoints
- Optional staff alerts on publish failure or successful publish/unpublish (`PENDING OQ-04`; provider `PENDING OQ-19`/`OQ-20`); not assumed.
- Calendar integration scope for content scheduling is NOT assumed (`OQ-20`).

#### Audit events (candidate — `PENDING OQ-08`)
- `content.scheduled`, `content.schedule_changed`/`schedule_cancelled` (if allowed), `content.published`, `content.unpublished`, `content.publish_failed`, `content.unpublish_failed`.

**Screen references:** CMS-F05-01 Scheduling panel/dialog; CMS-F05-02 Scheduled/published status view; shared status component.

**Unknowns:** `OQ-05` allowed transitions/reschedule/cancel/reject conditions/auto-unpublish configuration; `OQ-01` module placement; `OQ-25` scheduler/free-tier feasibility; `OQ-08` audit; `OQ-04`/`OQ-21` notifications/failure UX; `OQ-26` architecture plan.

### 6.2 Flow diagram

```mermaid
flowchart TD
    A["STAFF opens Approved content; chooses Schedule publication"] --> B{"Role permitted to schedule? (OQ-02/OQ-05)"}
    B -->|No| C["Control unavailable; direct attempt rejected; CMS-A04 state"]
    B -->|Yes| D["Scheduling panel: publication date/time IST + optional auto-unpublish (rules PENDING OQ-05)"]
    D --> E["STAFF submits schedule"]
    E --> F{"Validation passes? (rules PENDING OQ-05)"}
    F -->|No| G["Field errors + summary; input preserved"]
    G --> D
    F -->|Yes| H{"Save succeeds?"}
    H -->|Server/conflict error| I["Error with retry / reload current state"]
    I --> D
    H -->|Yes| J["Status Scheduled; shown with IST time"]
    J --> K["Audit event: content.scheduled (candidate)"]
    K --> L{"Scheduled time reached?"}
    L -->|Yes| M{"Publish job succeeds?"}
    M -->|No| N["Status not silently changed; failure observable to staff; audit publish_failed (OQ-21)"]
    M -->|Yes| O["Status Published; public page updated"]
    O --> P["Audit event: content.published (candidate)"]
    P --> Q{"Auto-unpublish configured and due?"}
    Q -->|No| R["Remain Published"]
    Q -->|Yes| S{"Unpublish job succeeds?"}
    S -->|No| T["Failure observable; audit unpublish_failed"]
    S -->|Yes| U["Status Unpublished; public page updated"]
    U --> V["Audit event: content.unpublished (candidate)"]
```

---

## 7. F-06 — Media management

### 7.1 Specification

| Field | Detail |
| --- | --- |
| Actors | STAFF with approved media permissions (`role names/permissions PENDING OQ-02`); SYS; storage backend Supabase Storage (approved direction; free-tier limits `PENDING OQ-25`) |
| Entry points | CMS media surface (module `PENDING OQ-01`); upload/select action from content editor (`F-03`) if approved in module design |
| Preconditions | Staff authenticated; upload permission (`OQ-02`); allowed file types/sizes and storage quota verified (`OQ-11`, `OQ-25`) |
| Postconditions | Asset stored, metadata saved (including alt text where required by approved scope), permission and validation enforced, audit event recorded |

#### Main success path
1. STAFF opens media library surface (module `PENDING OQ-01`).
2. SYS displays asset list/grid with loading and empty states.
3. STAFF selects Upload and chooses file(s) from device.
4. SYS validates file type, size, and count against approved limits (`PENDING OQ-11`/`OQ-25`; input validation/upload restrictions are approved requirements `02` §4, `03` §3).
5. SYS uploads with progress indication; on success the asset appears in library with a success confirmation.
6. STAFF opens asset detail and adds/edits required metadata, e.g., alt text (required/optional per approved scope `PENDING OQ-11`), title/caption as approved; saves.
7. SYS validates metadata (e.g., alt text required for meaningful images — `PENDING OQ-11`), saves, and records audit event.
8. STAFF selects asset for use in content via editor integration (if provided by approved module design).

#### Alternate paths
- **A1 — Disallowed file type or size:** Upload rejected before/at validation with accessible error stating allowed types/limits; no partial asset created.
- **A2 — Multiple files, partial failure:** Each file shows individual status; failed ones can be retried; successful ones remain.
- **A3 — Network interruption during upload:** Upload shows failed state with retry/cancel; no broken record assumed in library.
- **A4 — Storage quota/rate limit reached:** Clear limit-reached error; no payment upsell or billing action; report limitation to owner (`01` §6; `OQ-25`).
- **A5 — Delete asset:** Whether allowed and how usage in content is handled is `PENDING OQ-02`/`OQ-05`; if allowed, confirmation dialog and usage check proposed (not assumed).
- **A6 — Replace/edit file:** Whether replacing binary content is supported is `PENDING OQ-11`.
- **A7 — Upload integration failure/backend unavailable:** Error state; no data loss claims; retry.

#### Validation and error states
- Per-file validation errors (type, size, max count) and metadata validation (required alt text, max lengths `PENDING OQ-11`).
- Empty library state; loading; upload progress; per-file success/failure; error with retry; permission-denied.
- No user-facing storage provider error details that could leak infrastructure/secrets; friendly message with retry.

#### Permission checks
- View/upload/edit/delete permissions `PENDING OQ-02`; server and storage access controls enforce (RLS/auth D0); direct URL access to unpermitted actions denied with access-denied state.
- Untrusted uploads validated at trust boundary (`03` §3); file content checking/security scanning capabilities `PENDING` architecture.

#### Notifications / integration touchpoints
- No external integration required for media management; storage is Supabase Storage (`03` §1). Any media optimization/CDN delivery is architecture/D0 and free-tier dependent (`OQ-25`).

#### Audit events (candidate — `PENDING OQ-08`)
- `media.uploaded`, `media.metadata_updated`, `media.deleted` (if allowed), `media.upload_rejected` (security relevant, if approved).

**Screen references:** CMS-F06-01 Media library; CMS-F06-02 Upload dialog/panel; CMS-F06-03 Asset detail/metadata panel.

**Unknowns:** `OQ-01` module placement; `OQ-02` media permissions; `OQ-11` allowed file types/sizes, variants, alt-text rules, delete/replace; `OQ-25` storage/quota feasibility; `OQ-10` rights-approved media supply.

### 7.2 Flow diagram

```mermaid
flowchart TD
    A["STAFF opens media library (module PENDING OQ-01)"] --> B{"Authenticated and permitted? (OQ-02)"}
    B -->|No| C["CMS-A04 access denied"]
    B -->|Yes| D{"Assets exist?"}
    D -->|No| E["Empty state with upload action (if permitted)"]
    D -->|Yes| F["Library grid/list"]
    E --> G["Select files to upload"]
    F --> G
    G --> H{"File type/size/count within approved limits? (PENDING OQ-11/OQ-25)"}
    H -->|No| I["Accessible rejection message per file; no asset created"]
    H -->|Yes| J["Upload with progress"]
    J --> K{"Upload succeeds?"}
    K -->|Network/backend failure| L["Per-file failed state with retry/cancel"]
    L --> J
    K -->|Quota/rate limit| M["Limit reached error; escalate to owner; no paid action"]
    K -->|Yes| N["Asset appears in library; audit media.uploaded (candidate)"]
    N --> O["STAFF edits asset metadata (alt text etc. PENDING OQ-11)"]
    O --> P{"Metadata valid?"}
    P -->|No| Q["Inline validation errors; metadata not saved"]
    Q --> O
    P -->|Yes| R["Metadata saved; audit media.metadata_updated (candidate)"]
    R --> S["Asset available for selection in editor (if approved)"]
```

---

## 8. F-07 — Authentication and MFA

### 8.1 Specification

| Field | Detail |
| --- | --- |
| Actors | Unauthenticated CMS user (staff identity); external identity provider (Google — approved auth option); SYS/Supabase Auth (approved direction); MFA mechanism (`methods PENDING OQ-06`) |
| Entry points | CMS entry URL / protected route redirect; sign-out redirect; session expiry redirect |
| Preconditions | User account provisioned per approved policy (`PENDING OQ-07`); auth providers configured in D0; MFA policy defined (`PENDING OQ-06`) |
| Postconditions | Authenticated session established only after required factors; user lands on appropriate screen per role (`PENDING OQ-02`/`OQ-01`); audit events recorded; sign-out ends session |

#### Main success path — email/password
1. User navigates to CMS. If unauthenticated, SYS redirects to CMS-A01 Sign in with original destination remembered (if approved).
2. User enters email and password and submits.
3. SYS validates input (required fields) and credentials. Invalid credentials show a generic message without revealing whether email or password was wrong (proposed security pattern — confirm in security spec `OQ-07`).
4. On valid credentials, if MFA is required by policy (`OQ-06`), SYS presents CMS-A02 MFA challenge.
5. User completes the approved MFA challenge (method(s) `PENDING OQ-06`).
6. On success, SYS creates a session and redirects to the originally requested CMS page or the role-appropriate landing surface (`OQ-02`/`OQ-01`); sign-in success audit event recorded.
7. User may sign out from account menu (CMS-A06); session ends, sign-out confirmation/redirect, audit event.

#### Main success path — Google
1. User selects "Continue with Google" on CMS-A01.
2. SYS/IdP runs the approved OAuth/OIDC redirect and consent flow.
3. On successful return, SYS authenticates the user according to approved account-matching/domain policy (`PENDING OQ-07`).
4. Whether an MFA step is additionally required for Google sessions is `PENDING OQ-06`; represent the step only per approved policy.
5. Session established; audit event; redirect as above.

#### Alternate paths
- **A1 — Invalid credentials:** Generic inline error; field values preserved except password; rate limiting/lockout policy `PENDING OQ-07`. Do not reveal account existence.
- **A2 — MFA required but user not enrolled:** Enrolment flow per policy `PENDING OQ-06`; if enrolment is required before access, show enrolment screens; otherwise access denied instructions.
- **A3 — Incorrect/expired MFA code:** Error message, retry per policy, attempt limits `PENDING OQ-06`.
- **A4 — Lost MFA device / recovery:** Recovery flow exists only if approved; methods/ownership `PENDING OQ-06`/`OQ-07`.
- **A5 — Google auth cancelled or fails:** Return to sign-in with non-blaming error and retry.
- **A6 — Google email already associated with another sign-in method / account linking:** Policy `PENDING OQ-07`; do not auto-link or expose account data; show generic guidance pending policy.
- **A7 — Authenticated user has no role/permission:** Show account-disabled/access-denied state per policy `PENDING OQ-02`/`OQ-07`; no data exposure.
- **A8 — Session expires during work:** Next action redirects to sign-in with session-expired notice and return path; unsaved-work preservation `PENDING OQ-07`/`OQ-11`.
- **A9 — Network/auth service unavailable:** Error message with retry; no fallback that bypasses MFA/session requirements.
- **A10 — Sign out fails:** Ensure local session cleared; message if server sign-out could not complete (`PENDING` architecture).

#### Validation and error states
- Required email/password validation; malformed email format `PENDING OQ-07`; password field with show/hide option accessible (pattern).
- Loading states during submit/redirect; disabled submit while requests run; error summaries; lockout message per policy; session-expired notice.
- Accessibility: paste allowed in password and one-time-code fields; no cognitive challenge as sole method (`P03-10` §6.2; WCAG 3.3.8 target).

#### Permission checks
- Authentication establishes identity only; authorization comes from the approved role/permission matrix (`OQ-02`).
- No CMS content/enquiry/media data shown before authentication and required MFA complete.
- Protected routes redirect unauthenticated users; server/API enforces session and role checks (`03` §3).

#### Notifications / integration touchpoints
- Google authentication (approved category: Google sign-in); Email integration for transactional auth mail only if approved policy requires (e.g., recovery, security notice) — `PENDING OQ-04`/`OQ-06`/`OQ-19`.
- MFA delivery channel method `PENDING OQ-06` (authenticator app vs other free options; feasibility `OQ-25`).

#### Audit events (candidate — `PENDING OQ-08`)
- `auth.sign_in_succeeded`, `auth.sign_in_failed`, `auth.mfa_challenge_failed`, `auth.account_locked` (if lockout exists), `auth.sign_out`, `auth.session_expired`, `auth.recovery_requested` (if exists). Never record passwords, OTP codes, tokens, or secrets in audit/logs (`03` §3).

**Screen references:** CMS-A01 Sign in; CMS-A02 MFA challenge/enrolment; CMS-A03 recovery (conditional on policy); CMS-A04 access denied; CMS-A05 session-expired/signed-out; CMS-A06 account menu.

**Unknowns:** `OQ-06` MFA methods/enforcement/recovery; `OQ-07` account provisioning, password/lockout/session policy, Google domain restrictions, email verification, recovery ownership; `OQ-02` role landing; `OQ-08` audit; `OQ-25` free-tier MFA/auth feasibility; `OQ-01` module landing.

### 8.2 Flow diagram

```mermaid
flowchart TD
    A["User opens CMS / protected route"] --> B{"Active session?"}
    B -->|Yes| C["Enter CMS shell (permission-aware landing PENDING OQ-01/OQ-02)"]
    B -->|No| D["CMS-A01 Sign in"]
    D --> E{"Sign-in method"}
    E -->|Email + password| F["Enter email/password and submit"]
    E -->|Google| G["Google OAuth redirect via IdP"]
    F --> H{"Credentials valid?"}
    H -->|No| I["Generic error; lockout policy PENDING OQ-07"]
    I --> F
    H -->|Yes| J{"MFA required / enrolled? (PENDING OQ-06)"}
    G --> K{"Google auth success and account permitted? (PENDING OQ-07)"}
    K -->|No or cancelled| L["Return to sign-in with non-blaming error"]
    L --> D
    K -->|Yes| J
    J -->|Enrolment required| M["CMS-A02 enrolment per approved policy (PENDING OQ-06)"]
    M --> N{"MFA challenge passed?"}
    J -->|Challenge required| N
    N -->|No / expired| O["MFA error; retry / recovery only if approved (PENDING OQ-06)"]
    O --> N
    N -->|Yes| P["Session created; audit auth.sign_in_succeeded (candidate)"]
    J -->|Not required by policy| P
    P --> C
    C --> Q{"Session expires during work?"}
    Q -->|Yes| R["Sign-in redirect with session-expired notice (CMS-A05); return path"]
    R --> D
    C --> S["Account menu: Sign out"] --> T["Session ends; audit auth.sign_out (candidate); redirect"]
    C --> U{"User has any approved role/permission? (OQ-02)"}
    U -->|No| V["CMS-A04 / account-disabled state; no data exposed"]
```

---

## 9. F-08 — Administrative access (access management and audit review)

**Existence caveat:** Whether user/role administration and audit-log screens exist as CMS modules, and who may access them, is `PENDING OQ-01`/`OQ-02`/`OQ-08`. This flow defines the **interaction contract only if those surfaces are confirmed**; it does not create modules or assume they are among the 13.

### 9.1 Specification

| Field | Detail |
| --- | --- |
| Actors | ADMIN (provisional group from brief; permission `PENDING OQ-02`); SYS |
| Entry points | Authenticated CMS shell → access-management surface and/or audit/activity view (`IF CONFIRMED` in module register `OQ-01`) |
| Preconditions | ADMIN authenticated + MFA per policy; explicit permission to manage users/roles or view audit activity (`PENDING OQ-02`/`OQ-08`) |
| Postconditions | User/role change saved and audited; audit views read-only; no secrets/PII beyond approved scope displayed |

#### Access management — main success path (if approved in scope)
1. ADMIN opens user-management surface (module placement `PENDING OQ-01`).
2. SYS lists CMS users with only the fields approved for display (`PENDING OQ-02`/privacy spec; minimise PII).
3. ADMIN selects invite/create user or opens an existing user's role assignment. Invitation vs self-registration policy `PENDING OQ-07`.
4. ADMIN selects role(s)/permissions from the approved matrix (`OQ-02`).
5. SYS validates the change and saves; audit event recorded; user notified if approved/configured (`PENDING OQ-04`).
6. UI reflects updated assignments; changes take effect according to session/permission policy (`PENDING` architecture).

#### Audit/activity review — main success path (if approved in scope)
1. Authorised staff opens audit/activity view (`IF CONFIRMED`, `OQ-01`/`OQ-08`).
2. SYS displays activity entries: timestamp (IST), actor, event type, target/summary — fields per approved audit-event spec `PENDING OQ-08`.
3. STAFF filters/searches by approved attributes (date range, actor, event type) `PENDING OQ-08`.
4. STAFF opens an event detail; no passwords, OTP codes, tokens, or unnecessary personal data displayed (`03` §3).
5. Audit entries are read-only in UI; deletion/editing is not offered (`PENDING OQ-08` retention rules).

#### Alternate paths / errors / permission
- Non-admin direct access → CMS-A04 access-denied with no data hints; denied attempt recorded as audit event (candidate).
- Validation errors on role assignment (no role selected, invalid combination); conflict when another admin modified the user; save failure retry.
- **PROPOSED safeguard (not approved):** prevent removing/disabling the last administrator account or role — requires owner approval in `OQ-02` before design relies on it.
- Empty states (no users beyond self / no audit events for filters); loading; fetch error with retry.
- Audit log view failure → error state; never fabricate events.
- Privacy: lists show minimal identity fields; audit views do not expose secrets or unnecessary PII (`03` §3).

#### Notifications / integration touchpoints
- Optional account/role-change notification email if approved (`PENDING OQ-04`; email category `OQ-19`/`OQ-20`).
- No other integration assumed.

#### Audit events (candidate — `PENDING OQ-08`)
- `admin.user_invited_or_created`, `admin.role_assigned`/`removed`, `admin.user_disabled` (if applicable), `access.denied`, `audit.viewed` (if approved), `admin.change_rejected` (validation/conflict operational).

**Screen references:** CMS-F08-01 Users/access list (conditional); CMS-F08-02 User/role assignment panel (conditional); CMS-F08-03 Audit/activity log view (conditional); CMS-A04.

**Unknowns:** `OQ-01` module existence/placement; `OQ-02` admin permission matrix, last-admin safeguard, field visibility; `OQ-07` provisioning/invitation policy; `OQ-08` audit events, viewers, retention, filters; `OQ-04` notifications; privacy retention spec (`03` §3 / D0).

### 9.2 Flow diagram

```mermaid
flowchart TD
    A["ADMIN opens administrative surface (IF CONFIRMED in module register OQ-01)"] --> B{"Authenticated + permitted admin role? (OQ-02)"}
    B -->|No| C["CMS-A04 access denied; access.denied audit event (candidate)"]
    B -->|Yes| D{"Surface"}
    D -->|Access management| E["CMS-F08-01 User list (minimal fields)"]
    E --> F["Invite/create user or edit role assignment (policy PENDING OQ-07)"]
    F --> G{"Input valid and change permitted? (OQ-02)"}
    G -->|No| H["Validation error or conflict; no change saved"]
    H --> F
    G -->|Yes| I{"Proposed last-admin safeguard triggered? (PENDING approval)"}
    I -->|Yes| J["Block change with explanation (requires approved rule)"]
    I -->|No| K["Save change; audit admin.role_assigned (candidate); optional notification (OQ-04)"]
    D -->|Audit review| L["CMS-F08-03 Activity log: filter by approved attributes (OQ-08)"]
    L --> M{"Entries match?"}
    M -->|None| N["Empty state"]
    M -->|Yes| O["Read-only event list and detail (no secrets/tokens displayed)"]
    O --> P["Optional audit.viewed event (candidate)"]
```

---

## 10. Screen-to-flow cross reference

| Screen (see `P03-22`) | Used by flows | Notes |
| --- | --- | --- |
| SHELL (global public shell) | F-01 | Persistent enquiry CTA |
| PUB-09 Booking | F-01 | Default, loading, validation error, server error, success states |
| CMS-A01 Sign in | F-07 | Email/password + Google |
| CMS-A02 MFA | F-07 | Methods/policy `PENDING OQ-06` |
| CMS-A03 Recovery (conditional) | F-07 | Only if approved policy requires |
| CMS-A04 Access denied | F-02, F-04, F-06, F-07, F-08 | Shared system state |
| CMS-A05 Session expired / signed out | F-07 | Shared state |
| CMS-SHELL Authenticated shell | F-02..F-08 | Module nav blocked `OQ-01` |
| CMS-F02-01/02 Enquiry surfaces | F-02 | Module placement `PENDING OQ-01` |
| CMS-F03-01/02/03 Content surfaces | F-03, F-04 | Module placement `PENDING OQ-01` |
| CMS-F04-01/02 Review surfaces | F-04 | Module placement `PENDING OQ-01` |
| CMS-F05-01/02 Scheduling surfaces | F-05 | Module placement `PENDING OQ-01` |
| CMS-F06-01/02/03 Media surfaces | F-06 | Module placement `PENDING OQ-01` |
| CMS-F08-01/02/03 Administrative surfaces | F-08 | Existence/placement `PENDING OQ-01` |

---

## 11. Cross-flow unknowns summary (do not resolve by assumption)

| Unknown | Affects flows | OQ |
| --- | --- | --- |
| Booking fields, validation rules, consent wording | F-01 | OQ-03, OQ-17, OQ-18 |
| Notification templates, channels, recipients | F-01, F-02, F-03, F-04, F-05, F-07, F-08 | OQ-04, OQ-19, OQ-20 |
| Enquiry transition permissions and required notes | F-01, F-02 | OQ-02, OQ-05 |
| Editorial transition permissions, return state, re-approval, reschedule/cancel/manual publish, auto-unpublish rules | F-03, F-04, F-05 | OQ-05 |
| Roles, permission names, last-admin safeguard | F-02..F-08 | OQ-02 |
| MFA methods/enforcement/recovery; account provisioning; Google domain policy; lockout/session policy | F-07, F-08 | OQ-06, OQ-07 |
| CMS module names/existence/placement (all module surfaces) | F-02..F-06, F-08 | OQ-01 |
| Capability scope: analytics/SEO/media fields, file limits, variants, delete/replace | F-03, F-06 | OQ-11 |
| Free-tier feasibility for media storage, scheduler, MFA | F-05, F-06, F-07 | OQ-25 |
| Audit event taxonomy, viewers, retention, filters | all flows | OQ-08 |
| Integration failure UX | F-01, F-02, F-05 | OQ-21 |
| Contact/Events enquiry routing | F-01 | OQ-15 |

---

## 12. Gate 2 stop point

Stage 2 ends with this document, `P03-21_STATE_TRANSITIONS.md`, and `P03-22_SCREEN_INVENTORY_AND_INTERACTION_SPEC.md`. **Stage 3 wireframes (Prompt 4) are NOT started** pending Gate 2 approval of user journeys and interaction behaviour.

### Gate 2 approval requested
1. Approve, amend, or reject the eight flows and their alternate/error/permission paths.
2. Confirm or direct the candidate transition model in `P03-21` (or supply the approved transition/permission tables for `OQ-02`/`OQ-05`).
3. Approve, amend, or reject the interaction conventions in `P03-22` (validation timing, error summary, unsaved-changes warning, status/label conventions, permission presentation, confirmation dialogs).
4. Confirm the screen inventory and conditional administrative surfaces.
5. Confirm Stage 3 wireframes may proceed on the IA and flows as approved, with unresolved items shown as clearly labelled placeholders rather than fabricated content.
