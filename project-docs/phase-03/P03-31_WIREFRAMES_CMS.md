# Phase 03 — Stage 3 Low-Fidelity Wireframes: CMS and Access Surfaces

**Document ID:** GG-P03-WF-CMS-001  
**Status:** DRAFT FOR OWNER REVIEW — Gate 3 input (NOT APPROVED)  
**Date:** 2026-12-16  
**Phase / Stage:** Phase 03 — UI/UX Design / Stage 3 — Wireframes  
**Task:** Prompt 4 — low-fidelity wireframes for the CMS shell, authentication/access screens, and flow-functional CMS surfaces  
**Companion document:** `P03-30_WIREFRAMES_PUBLIC.md` (public website wireframes) and `P03-32_STAGE3_WIREFRAME_TRACEABILITY.md` (screen-to-requirement traceability)  
**Authorization:** The project owner instructed "next continue" after the Stage 2 Gate 2 package. This is recorded as authorization to proceed to Stage 3 wireframing on the Stage 1–2 deliverables as drafted, with all unresolved items still open. Stages 4–8 remain NOT authorized until Gate 3 approval.

**Hard blocker — `OQ-01` (13 CMS module register):** The authoritative names, definitions, order, and grouping of the 13 CMS modules have not been supplied. Therefore:

- No module-named navigation, landing module, module sub-navigation, or module inventory screen is designed in this document.
- The 13 module slots are shown only as `M01`…`M13 [UNNAMED — PENDING OQ-01]`.
- Every CMS surface below is named by **flow function only** (`CMS-Fxx-yy` from `P03-22`) and carries `Module placement PENDING OQ-01`. These are layout/state shapes for owner review, not proposed module names or an approved screen list.
- The complete CMS wireframe deliverable cannot pass Gate 3 until `OQ-01` is answered. See §10.

**Other pending decisions:** roles/permissions `PENDING OQ-02`; enquiry fields/validation `PENDING OQ-03`; notification templates `PENDING OQ-04`; transitions and actors `PENDING OQ-05`; MFA/session policy `PENDING OQ-06`/`OQ-07`; audit scope `PENDING OQ-08`; media limits/metadata `PENDING OQ-11`/`OQ-25`; integration providers and scope `PENDING OQ-19`/`OQ-20`.

**Content rule:** every placeholder is labelled `SAMPLE`, `PENDING OQ-xx`, or `NOT APPROVED`. No real personal data, hotel facts, role names, status transitions, field rules, or module names are invented. `SAMPLE` records exist only to show layout behaviour and must never appear in a real UI.

---

## 1. Conventions and legend

The legend in `P03-30_WIREFRAMES_PUBLIC.md` §1 applies, with these CMS additions:

| Element | Meaning |
| --- | --- |
| `[NAV ITEM]` | Primary navigation entry; label blocked until `OQ-01` |
| `[ STATUS: Pending Review ]` | Status label combining text + shape/colour; approved vocabulary only |
| `( SAMPLE RECORD )` | Row/card placeholder; no real record data |
| `[ Read only ]` / `(disabled)` | Permission or state restriction shown with explanation text |
| `BANNER:` | Page-level notification region (live region, see `INTX-12`, `INTX-15`) |
| `[icon]` | Icon-only control placeholder; must have an accessible name in implementation |
| `MODULE PLACEMENT PENDING OQ-01` | Recurring annotation on every CMS surface in this document |

**Low-fidelity scope:** structure, hierarchy, states, and responsive intent only. Typography, colour, spacing tokens, icon set, and component styling belong to Stage 4/5. Nothing here is application code.

---

## 2. Authenticated CMS shell — `CMS-SHELL-01`

### 2.1 Desktop wireframe

```text
+----------------------------------------------------------------------------------------------+
| SKIP LINK (visually hidden until focused)                                                     |
+----------------------------------------------------------------------------------------------+
| [ PRODUCT MARK SAMPLE ]     [ Environment indicator (D0) ]          [ Account v ]             |
+----------------+------------------------------------------------------------------------------+
| PRIMARY NAV    | PAGE CONTENT REGION (surface-specific)                                        |
| (13 slots)     | [BANNER REGION - page-level notification]                                     |
|                |                                                                              |
| M01 [UNNAMED]  |   Page title (h1)                                                            |
| M02 [UNNAMED]  |                                                                              |
| ...            |   Surface content                                                            |
| M13 [UNNAMED]  |                                                                              |
|                |                                                                              |
| (scroll/nav    |                                                                              |
|  shows only    |                                                                              |
|  permitted     |                                                                              |
|  entries)      |                                                                              |
+----------------+------------------------------------------------------------------------------+
| FOOTER/GOVERNANCE STRIP (optional, only if approved): build/environment info, help hint       |
+----------------------------------------------------------------------------------------------+
```

### 2.2 Tablet and mobile wireframes

```text
TABLET
+--------------------------------------------------------------+
| [ Mark ]   [ Environment? ]                    [ Account v ]  |
+--------------------------------------------------------------+
| [=] Menu                                                       |
+--------------------------------------------------------------+
| [BANNER REGION]                                                |
| PAGE CONTENT (single main column)                              |
+--------------------------------------------------------------+

MOBILE
+--------------------------------------+
| [ Mark ]                  [ Account ]|
| [=] Menu                             |
+--------------------------------------+
| [BANNER REGION]                      |
| PAGE CONTENT (single column)         |
+--------------------------------------+
```

### 2.3 Mobile navigation drawer (open state)

```text
+--------------------------------------+
| [ Mark ]                        [X]  |
+--------------------------------------+
| PRIMARY NAV                          |
| M01 [UNNAMED — PENDING OQ-01]        |
| M02 [UNNAMED — PENDING OQ-01]        |
| ...                                  |
| M13 [UNNAMED — PENDING OQ-01]        |
| (only entries permitted for the      |
|  signed-in user's approved role)     |
+--------------------------------------+
| Account menu: profile SAMPLE         |
| [ Sign out ]                         |
+--------------------------------------+
```

### 2.4 Shell annotations

- The navigation area renders only permitted entries; this is presentation only and never the authorization control (`INTX-36`). Server/database enforcement is annotated on every restricted surface.
- Drawer/dialog behaviour follows `INTX-19`: accessible name, trapped focus, Escape closes, focus returns to trigger, background inert.
- Account menu (`CMS-A06`) holds profile/sign-out only; no extra settings scope is assumed.
- Environment indicator is a D0 build decision; it must not display secrets or internal hostnames (`03` §3).
- Landing screen after sign-in depends on role matrix `PENDING OQ-02` and the module register `PENDING OQ-01`; no default dashboard is assumed.

#### Responsive behaviour

| Breakpoint | Behaviour |
| --- | --- |
| Desktop | Persistent sidebar navigation plus content column; sidebar scrolls independently if needed; skip link first focusable |
| Tablet | Sidebar collapses to a Menu trigger with drawer; content full width |
| Mobile | Same drawer pattern as tablet; top bar shows account control; content single column; no horizontal page scroll at 320 CSS px; dense data surfaces use card/list transformation as specified per surface |
| Zoom/reflow | At 400% zoom (equivalent to ~320 CSS px), navigation collapses to drawer and tables reflow to stacked rows/cards (`INTX-51`) |

**States:** default; loading session; permission-filtered navigation (fewer entries, with explanation if an entry was requested directly); session-expired transition (`CMS-A05`); service error showing safe fallback with retry; read-only role variant if matrix defines one (`PENDING OQ-02`).

---

## 3. Authentication and access screens (`CMS-A01`–`CMS-A06`)

### 3.1 `CMS-A01` — Sign in (email/password and Google)

```text
+----------------------------------------------------------------------------------------------+
| [ PRODUCT MARK SAMPLE ]                                                                       |
+----------------------------------------------------------------------------------------------+
|                                                                                              |
|   STAFF SIGN IN                                                                               |
|   Only authorised staff may access this system.                                               |
|                                                                                              |
|   [ Email address ................................ ]                                           |
|   [ Password ..................................... ]  [ Show password ]                        |
|                                                                                              |
|   [ Sign in ]                                                                                 |
|                                                                                              |
|   ---------------- or ----------------                                                        |
|   [ Continue with Google ]                                                                    |
|                                                                                              |
|   [ Help / trouble signing in? ]  (only if CMS-A03 exists under approved policy)               |
+----------------------------------------------------------------------------------------------+
| SAMPLE footer text (no support contact facts invented)                                        |
+----------------------------------------------------------------------------------------------+
```

| Breakpoint | Behaviour |
| --- | --- |
| Desktop | Centered card of constrained width; single column of fields; visible labels above fields |
| Tablet/mobile | Card becomes full-width with page margins; controls full width; touch targets at least 44×44 CSS px preferred; sign-in button remains visible after the last field without scrolling if the viewport allows |

**States:** default; field validation error (inline + summary, `INTX-04`); submitting/disabled (`INTX-06`); invalid credentials — generic message that does not reveal whether the email exists (`INTX-39`); network/auth service error with retry; Google redirect in progress; Google auth cancelled/returned error (generic); account not provisioned message only if policy approved (`OQ-07`). Password managers/paste allowed (`INTX-08`). No lockout copy or thresholds until `OQ-07`.

### 3.2 `CMS-A02` — MFA challenge and enrolment

```text
+----------------------------------------------------------------------------------------------+
| [ PRODUCT MARK SAMPLE ]                                                                       |
+----------------------------------------------------------------------------------------------+
|   STEP HEADER: Verify it's you      (step count depends on approved method sequence)           |
|                                                                                              |
|   SAMPLE instruction: Enter the verification code from your chosen method.                     |
|   (Methods PENDING OQ-06 - no method names assumed)                                            |
|                                                                                              |
|   [ Verification code ....... ]                                                               |
|   [ Verify ]                                                                                  |
|                                                                                              |
|   [ Resend / try another method ]   (PENDING OQ-06 / OQ-07)                                   |
|   [ Back to sign in ]                                                                         |
+----------------------------------------------------------------------------------------------+
```

**Enrolment variant:** heading `SAMPLE: Set up verification`, instruction, method selector (only approved methods, `PENDING OQ-06`), code/confirmation field, `[ Continue ]`. Exact enrolment sequence is NOT defined (`OQ-06`).

| Breakpoint | Behaviour |
| --- | --- |
| Desktop | Centered card, same width as sign-in |
| Tablet/mobile | Full-width card, code field uses appropriate numeric/text input, single column, no forced time limit in UI |

**States:** default; code format validation error; incorrect code; expired challenge; retry/lockout state (copy `PENDING OQ-06`/`OQ-07`); resend confirmation; network error; success → redirect; paste permitted in code fields (`INTX-08`).

### 3.3 `CMS-A03` — Recovery / account help (CONDITIONAL — `OQ-06`, `OQ-07`)

```text
+----------------------------------------------------------------------------------------------+
| [ PRODUCT MARK SAMPLE ]                                                                       |
+----------------------------------------------------------------------------------------------+
|   ACCOUNT HELP / RECOVERY (exists only if approved policy requires)                            |
|   SAMPLE instruction (owner-approved wording required)                                         |
|   [ Email address ................................ ]                                           |
|   [ Continue ]                                                                                 |
|   [ Back to sign in ]                                                                          |
+----------------------------------------------------------------------------------------------+
```

**States:** default; submitted confirmation (generic, does not confirm whether an account exists); invalid/expired link; network error; success with return to sign-in. Entire screen NOT designed unless `OQ-06`/`OQ-07` requires it.

### 3.4 `CMS-A04` — Access denied / insufficient permission

```text
+----------------------------------------------------------------------------------------------+
| [ PRODUCT MARK SAMPLE ]                                            [ Account v ]               |
+----------------------------------------------------------------------------------------------+
|                                                                                              |
|   ACCESS DENIED                                                                               |
|   Your account does not have permission to view this area.                                    |
|   (Generic wording; does not reveal whether restricted records exist - INTX-38)               |
|                                                                                              |
|   [ Go to your permitted start page ]   [ Sign out ]                                          |
+----------------------------------------------------------------------------------------------+
```

**States:** default; direct URL attempt after permission change; role lacking any CMS area (message + sign out only). Message never names the unpermitted resource or its existence.

### 3.5 `CMS-A05` — Session expired / signed out confirmation

```text
+----------------------------------------------------------------------------------------------+
| [ PRODUCT MARK SAMPLE ]                                                                       |
+----------------------------------------------------------------------------------------------+
|   SESSION EXPIRED                                                                             |
|   Your session ended for security. Sign in again to continue.                                |
|   (Whether unsaved work is preserved is PENDING OQ-07/OQ-11)                                   |
|   [ Sign in again ]                                                                           |
+----------------------------------------------------------------------------------------------+
```

**States:** expired notice; signed-out confirmation (intentional sign-out); return path to intended page only if approved (`INTX-40`).

### 3.6 `CMS-A06` — Account menu

```text
+--------------------------------------+
| [ (SAMPLE) Name / email ]            |
| [ Role label (PENDING OQ-02) ]       |
+--------------------------------------+
| Profile (read-only placeholder)      |
| [ Sign out ]                         |
+--------------------------------------+
```

**States:** default; open; focus returned on close; sign-out confirmation only if approved (otherwise immediate sign-out). Keyboard: Enter/Space opens, arrow keys/Escape per `INTX-19`.

---

## 4. Enquiry-handling surfaces (functional placeholders — `MODULE PLACEMENT PENDING OQ-01`)

### 4.1 `CMS-F02-01` — Enquiry list

```text
+----------------+------------------------------------------------------------------------------+
| PRIMARY NAV    | Enquiry list                                        [ New enquiry? N/A ]       |
| (13 slots)     |                                                                              |
|                | [BANNER: action result, e.g. "Status updated for SAMPLE-REF"]                 |
|                | [ Search SAMPLE ] [ Filter: Status v ] [ Filter: Date range v ] (scope PENDING)|
|                |                                                                              |
|                | +------+------------+------------+------------+--------------+------------+  |
|                | | Ref  | SAMPLE name| SAMPLE recd| STATUS     | SAMPLE last  | [ Open ]   |  |
|                | | S-01 | SAMPLE     | SAMPLE     | Pending    | SAMPLE       | [ View ]   |  |
|                | |      |            |            | Review     |              |            |  |
|                | | S-02 | SAMPLE     | SAMPLE     | New        | SAMPLE       | [ View ]   |  |
|                | |      |            |            | Request    |              |            |  |
|                | +------+------------+------------+------------+--------------+------------+  |
|                | [ Pagination / load more - only if approved ]                                 |
+----------------+------------------------------------------------------------------------------+
```

**States:** loading (skeleton rows that are not actionable, `INTX-27`); populated; empty — no enquiries yet (explain why and offer next step only if permitted, `INTX-26`); empty — no results for filter; error with retry; permission-denied (`CMS-A04` region); read-only variant if matrix defines one.

**Responsive:** tablet hides low-priority columns or converts rows to two-line list; mobile converts each row to a stacked card (Ref + status on first line, name/date beneath, full-width `[ View ]`). No horizontal page scroll at 320 px; any horizontal scroll inside a table is a deliberate, keyboard-operable alternative only after Stage 5 testing. Columns/filters depend on `OQ-01`/`OQ-05`.

### 4.2 `CMS-F02-02` — Enquiry detail and status update panel

```text
+----------------+------------------------------------------------------------------------------+
| PRIMARY NAV    | Enquiry SAMPLE-REF-0001                                  [ Back to list ]    |
|                |                                                                              |
|                | +------------------------------------------+  +-----------------------------+  |
|                | | ENQUIRY DETAIL                          |  | STATUS AND ACTIONS          |  |
|                | | Submitted: SAMPLE date/time (IST)       |  | Current: New Request        |  |
|                | | Fields: SAMPLE per approved schema      |  | (label text + shape)        |  |
|                | | (field list PENDING OQ-03)              |  |                             |  |
|                | | [ values shown in text, no secrets ]    |  | Allowed next statuses:      |  |
|                | |                                         |  | [ PENDING OQ-05 matrix ]    |  |
|                | | Message: SAMPLE                         |  | [ Change status v ]         |  |
|                | +------------------------------------------+  | [ Reason/note field ]       |  |
|                |                                               | [ Save status change ]      |  |
|                | NOT A CONFIRMED BOOKING (banner requirement)  +-----------------------------+  |
|                | +------------------------------------------+  | Audit/activity snippet      |  |
|                | | Internal notes (only if approved)       |  | (only if audit scope exists) |  |
|                | +------------------------------------------+  +-----------------------------+  |
+----------------+------------------------------------------------------------------------------+
```

**States:** default; loading; not found; error; saving/disabled; status-change validation error; conflict/stale (record changed since load — reload prompt); success confirmation banner (`INTX-30`, no optimistic status); read-only (view-only or no permitted transitions — controls hidden or disabled with explanation per `INTX-37`); permission-denied.

**Annotations:** transition choices come only from the approved matrix (`OQ-05`); status labels use approved vocabulary; dates in IST; no payment or availability status is implied.

**Responsive:** tablet stacks the side panel below the detail; mobile single column with status/actions card directly beneath the summary, buttons full width, status control sticky only if it does not obscure focused fields (`INTX-22`).

---

## 5. Editorial surfaces (functional placeholders — `MODULE PLACEMENT PENDING OQ-01`)

### 5.1 `CMS-F03-01` — Content list / workspace entry

```text
+----------------+------------------------------------------------------------------------------+
| PRIMARY NAV    | Content                                         [ Create new item ]          |
|                | [ Search SAMPLE ] [ Filter: Content type v ] [ Filter: Status v ]             |
|                | +------------+--------------+------------------+--------------+------------+ |
|                | | Title      | Type (SAMPLE)| STATUS           | Last edited  | Actions    | |
|                | | SAMPLE     | SAMPLE       | Draft            | SAMPLE       | [ Open ]   | |
|                | | SAMPLE     | SAMPLE       | Pending Review   | SAMPLE       | [ Open ]   | |
|                | | SAMPLE     | SAMPLE       | Published        | SAMPLE       | [ Open ]   | |
|                | +------------+--------------+------------------+--------------+------------+ |
+----------------+------------------------------------------------------------------------------+
```

**States:** loading; populated; empty (nothing created yet — with create action only if role permits); empty filter results; error with retry; permission-denied. Content types/columns `PENDING OQ-01`/`OQ-11`.

**Responsive:** tablet compacts actions; mobile converts each item to a card with title, status label, last edited; create button remains reachable without scrolling past the list? No — button placement at top stays; sticky bottom action bar not assumed.

### 5.2 `CMS-F03-02` — Content editor

```text
+----------------+------------------------------------------------------------------------------+
| PRIMARY NAV    | Edit: SAMPLE TITLE                                    [ Preview ] [ Save ]   |
|                | Unsaved changes indicator: SAMPLE status text                                  |
|                | +------------------------------------------------+  +---------------------------+ |
|                | | FIELD: Title (required-ness per OQ-11)        |  | STATUS AND WORKFLOW       | |
|                | | [ SAMPLE .................................... ] |  | Current: Draft            | |
|                | | FIELD: SAMPLE field (PENDING OQ-01/OQ-11)     |  | (visible text label)      | |
|                | | [ SAMPLE text area ......................... ] |  | Workflow actions:         | |
|                | |                                                |  | [ PENDING OQ-05 matrix ]  | |
|                | | FIELD: Body / block area                      |  | [ Submit for review? ]    | |
|                | | [ SAMPLE .................................... ] |  | [ Save draft ]            | |
|                | | [ Add block ] (only if block editor approved)  |  +---------------------------+ |
|                | |                                                |  | SEO metadata (field scope | |
|                | |                                                |  | PENDING OQ-11)            | |
|                | |                                                |  | [ SAMPLE field ]          | |
|                | +------------------------------------------------+  +---------------------------+ |
+----------------+------------------------------------------------------------------------------+
```

**States:** default; unsaved-changes indicator; dirty-navigation warning (`INTX-20`, mechanism pending architecture); saving/disabled; field validation errors (inline + summary); save error with retry; preview launching/preview unavailable; conflict if concurrent editing possible; read-only (view-only permission or item locked in review); permission-denied. Workflow buttons shown only when the approved matrix permits (`OQ-05`). Draft auto-save NOT assumed.

**Responsive:** tablet main column with side panel below; mobile single column, side panel (`STATUS`, `Save`) rendered above the fields if the platform cannot keep actions reachable without obscuring focused controls; fields full width; no horizontal scroll for sample text areas.

### 5.3 `CMS-F03-03` — Preview surface

```text
+----------------------------------------------------------------------------------------------+
| PREVIEW BAR: "Preview — not published"   [ Back to editor ]   [ Device: Desktop | Mobile ]    |
+----------------------------------------------------------------------------------------------+
|                                                                                              |
|  SAMPLE RENDERED PAGE CONTENT (mirrors the target public page layout where applicable)        |
|  SAMPLE heading / body / image placeholder                                                    |
|                                                                                              |
+----------------------------------------------------------------------------------------------+
```

**States:** loading; rendered preview; render error with return to editor; permission-denied. Preview is distinctly labelled and visually separated from the published site (`INTX-35`); preview must not be publicly indexable (D0 annotation).

**Responsive:** the preview surface itself adapts; the previewed content is shown at the device width chosen in the preview bar; preview bar does not stick over focused controls (`INTX-22`).

### 5.4 `CMS-F04-01` — Review queue

```text
+----------------+------------------------------------------------------------------------------+
| PRIMARY NAV    | Pending Review queue                                                            |
|                | [ Filter: Content type v ] [ Sort v ] (scope PENDING)                         |
|                | +------------+--------------+---------------+--------------+------------------+ |
|                | | Title      | Type (SAMPLE)| Submitted by   | Submitted at | Action           | |
|                | | SAMPLE     | SAMPLE       | SAMPLE        | IST SAMPLE   | [ Review ]       | |
|                | +------------+--------------+---------------+--------------+------------------+ |
+----------------+------------------------------------------------------------------------------+
```

**States:** loading; populated with only `Pending Review` items; empty (nothing awaiting review — explain and link only to permitted area); error; permission-denied.

### 5.5 `CMS-F04-02` — Review detail and decision panel

```text
+----------------+------------------------------------------------------------------------------+
| PRIMARY NAV    | Review: SAMPLE TITLE                                        [ Back to queue ] |
|                | +--------------------------------------------+  +-----------------------------+ |
|                | | CONTENT SUMMARY / DIFF (if available)      |  | DECISION                    | |
|                | | SAMPLE rendered content or changed fields  |  | Current status: Pending     | |
|                | |                                            |  | Review                      | |
|                | |                                            |  | [ Approve ]  [ Return ]     | |
|                | |                                            |  | Comment field (required    | |
|                | |                                            |  | only if approved OQ-05)     | |
|                | |                                            |  | [ Confirm decision ]        | |
|                | |                                            |  +-----------------------------+ |
|                | | [ Open preview ]                           |                                | |
|                | +--------------------------------------------+                                | |
+----------------+------------------------------------------------------------------------------+
```

**States:** default; loading; not found; error; validation error (required comment if approved); saving/disabled; conflict (already decided by another user — refresh prompt); success (Visible status becomes `Approved` or `Returned` per approved matrix — result state wording `PENDING OQ-05`); permission-denied. Destructive/irreversible consequences require confirmation naming the item (`INTX-13`, `INTX-14`).

**Responsive:** tablet decision panel moves beneath content; mobile single column, decision buttons full width, confirmation dialog fits viewport.

### 5.6 `CMS-F05-01` — Scheduling panel / dialog

```text
+----------------------------------------------------------+
| Schedule publication — SAMPLE TITLE                 [X]  |
+----------------------------------------------------------+
| Publication date  [ SAMPLE date picker ]                 |
| Publication time  [ SAMPLE time picker ]  Timezone: IST  |
| NOTE: date/time rules PENDING OQ-05                      |
|                                                          |
| [ Cancel ]                         [ Schedule / Save ]   |
+----------------------------------------------------------+
```

**States:** default; date/time validation errors (inline + summary); saving/disabled; conflict (schedule changed elsewhere); server error; success (`Scheduled` status confirmed from server); permission-denied. Whether future or past times are allowed, timezone handling, cancel/reschedule, and automatic unpublish behaviour all `PENDING OQ-05`. No optimistic status update (`INTX-30`).

### 5.7 `CMS-F05-02` — Scheduled / published status view

```text
+----------------+------------------------------------------------------------------------------+
| PRIMARY NAV    | Publication status                                                             |
|                | +------------+--------------+------------------+------------------+---------+ |
|                | | Title      | STATUS       | Scheduled for    | Last published   | Action  | |
|                | | SAMPLE     | Scheduled    | SAMPLE IST       | SAMPLE           | [ Open ]| |
|                | | SAMPLE     | Published    | —                | SAMPLE IST       | [ Open ]| |
|                | | SAMPLE     | Unpublished  | —                | SAMPLE IST       | [ Open ]| |
|                | +------------+--------------+------------------+------------------+---------+ |
+----------------+------------------------------------------------------------------------------+
```

**States:** loading; populated; empty; error; job-failure state observable with a safe retry/contact path if the architecture exposes it (`GG-TR-PUB-09`, `OQ-05`); permission-denied. May be a section of the content detail rather than a standalone surface — decision at Stage 5/6 and pending `OQ-01`.

---

## 6. Media surfaces (functional placeholders — `MODULE PLACEMENT PENDING OQ-01`)

### 6.1 `CMS-F06-01` — Media library

```text
+----------------+------------------------------------------------------------------------------+
| PRIMARY NAV    | Media library                                                  [ Upload ]     |
|                | [ Search SAMPLE ] [ Filter: Type v ] (scope PENDING OQ-11)                    |
|                | +---------------+  +---------------+  +---------------+  +---------------+      |
|                | | ( THUMB )     |  | ( THUMB )     |  | ( THUMB )     |  | ( THUMB )     |      |
|                | | SAMPLE name   |  | SAMPLE name   |  | SAMPLE name   |  | SAMPLE name   |      |
|                | | SAMPLE meta   |  | SAMPLE meta   |  | SAMPLE meta   |  | SAMPLE meta   |      |
|                | +---------------+  +---------------+  +---------------+  +---------------+      |
|                | [ Pagination / load more - only if approved ]                                 |
+----------------+------------------------------------------------------------------------------+
```

**States:** loading; populated grid (or list if chosen at Stage 5); empty library (explain and offer upload only if role permits); empty filter results; load error with retry; upload in progress indicator (for background uploads); permission-denied. Grid/list choice is a Stage 3/5 decision; limits and file types `PENDING OQ-11`/`OQ-25`.

**Responsive:** tablet 3–4 thumbnails per row; mobile 2 per row or single-column list depending on Stage 5 testing; metadata wraps; selection/action controls reachable without hover.

### 6.2 `CMS-F06-02` — Upload dialog / panel

```text
+----------------------------------------------------------+
| Upload files                                        [X]  |
+----------------------------------------------------------+
| +------------------------------------------------------+ |
| |   SAMPLE instruction: Choose files or drop here      | |
| |   [ Choose files ]   (keyboard primary path)         | |
| +------------------------------------------------------+ |
| Allowed types/sizes: SAMPLE PENDING OQ-11/OQ-25          |
|                                                          |
| File: SAMPLE-image-01.jpg                                |
| [ progress bar SAMPLE ]  Uploading...                    |
| File: SAMPLE-image-02.png                                |
| ! SAMPLE error: file exceeds the allowed size (limit    |
|   value PENDING OQ-11)             [ Retry ] [ Remove ]  |
|                                                          |
| [ Cancel ]                         [ Done / Upload ]     |
+----------------------------------------------------------+
```

**States:** default; drag-over (enhancement only; `[ Choose files ]` always works, `INTX-43`); per-file type/size/count validation error stating the approved limit (`INTX-45`); upload progress per file; partial failure; retry; quota/limit reached (no payment or upgrade prompt — `INTX-47`); success; permission-denied.

**Responsive:** tablet dialog constrained width; mobile full-screen sheet, `[ Choose files ]` full width, file list stacks, cancel/done remain reachable; native file picker used where available.

### 6.3 `CMS-F06-03` — Asset detail / metadata panel

```text
+----------------+------------------------------------------------------------------------------+
| PRIMARY NAV    | Asset: SAMPLE-file-name.jpg                             [ Back to library ] |
|                | +----------------------------+  +-------------------------------------------+ |
|                | | ( LARGE PREVIEW PLACEHOLDER )| | METADATA                                  | |
|                | |                            |  | File name: SAMPLE (read-only)              | |
|                | |                            |  | Type/size: SAMPLE (PENDING OQ-11)          | |
|                | |                            |  | Alt text: [ SAMPLE .................... ]  | |
|                | |                            |  | Caption:  [ SAMPLE .................... ]  | |
|                | |                            |  | [ Save metadata ]                          | |
|                | |                            |  | [ Delete asset ] (only if approved OQ-11)  | |
|                | +----------------------------+  +-------------------------------------------+ |
+----------------+------------------------------------------------------------------------------+
```

**States:** default; metadata validation errors; saving/disabled; save error; success banner; delete confirmation dialog naming the asset and consequences (if deletion approved, `INTX-13`/`INTX-14`); missing preview fallback; permission-denied. Metadata fields, alt-text requirement, replace/revert, and retention `PENDING OQ-11`/`OQ-25`.

---

## 7. Conditional administrative surfaces (`OQ-01`, `OQ-08`)

These exist only if the approved 13-module register and audit scope require them. They are shown to avoid unplanned screens appearing later; they are NOT proposed as approved modules.

### 7.1 `CMS-F08-01` — User / access list (CONDITIONAL)

```text
+----------------+------------------------------------------------------------------------------+
| PRIMARY NAV    | Users and access (CONDITIONAL — OQ-01/OQ-02)                    [ Add user ]  |
|                | +----------------+----------------------+------------------+--------------+ |
|                | | SAMPLE name    | SAMPLE email         | Role (PENDING)   | Status       | |
|                | | SAMPLE         | SAMPLE               | SAMPLE           | Active       | |
|                | +----------------+----------------------+------------------+--------------+ |
+----------------+------------------------------------------------------------------------------+
```

**States:** loading; populated; empty (only self); error; permission-denied; read-only variant. Roles and provisioning policy `PENDING OQ-02`/`OQ-07`.

### 7.2 `CMS-F08-02` — User / role assignment panel (CONDITIONAL)

```text
+----------------------------------------------------------+
| Edit access — SAMPLE user                           [X]  |
+----------------------------------------------------------+
| SAMPLE name / email (read-only)                          |
| Role [ SAMPLE — options PENDING OQ-02 ]                  |
| [ Save changes ]                                         |
+----------------------------------------------------------+
```

**States:** default; validation error; saving/disabled; conflict; last-admin safeguard state if approved (policy `PENDING OQ-02`); success; permission-denied. Never displays passwords, tokens, or OTP codes.

### 7.3 `CMS-F08-03` — Audit / activity log view (CONDITIONAL)

```text
+----------------+------------------------------------------------------------------------------+
| PRIMARY NAV    | Activity log (CONDITIONAL — OQ-01/OQ-08)  [ Filter: date v ] [ Filter: actor v ] |
|                | +-------------+--------------+----------------+---------------+--------------+ |
|                | | Date/time   | SAMPLE actor | SAMPLE action  | SAMPLE target | [ Detail ]   | |
|                | | IST SAMPLE  | SAMPLE       | SAMPLE         | SAMPLE        | [ View ]     | |
|                | +-------------+--------------+----------------+---------------+--------------+ |
+----------------+------------------------------------------------------------------------------+
```

**States:** loading; populated; empty (no events or no filter matches); error; event detail; permission-denied. Read-only only; never displays passwords, OTPs, session tokens, service keys, or unnecessary personal data (`INTX-41`). Event names/fields/retention/viewers `PENDING OQ-08`.

---

## 8. Shared CMS state wireframes

### 8.1 Loading state (list/table)

```text
+----------------+------------------------------------------------------------------------------+
| PRIMARY NAV    | Page title                                                                     |
|                | [ skeleton bar ]  [ skeleton bar ]                                             |
|                | +------------+--------------+------------------+--------------+------------+ |
|                | | ░░░░░░░░   | ░░░░░░░░     | ░░░░░░░░░░░░     | ░░░░░░░░     | ░░░░░░░░   | |
|                | | ░░░░░░░░   | ░░░░░░░░     | ░░░░░░░░░░░░     | ░░░░░░░░     | ░░░░░░░░   | |
|                | +------------+--------------+------------------+--------------+------------+ |
+----------------+------------------------------------------------------------------------------+
```

Skeletons are announced politely, do not look like actionable controls (`INTX-27`), and are replaced by content or an error state. Loading indicator appears for waits beyond a brief threshold (`INTX-25`; threshold Stage 5).

### 8.2 Empty state (generic)

```text
+----------------+------------------------------------------------------------------------------+
| PRIMARY NAV    | Page title                                                                     |
|                |                                                                              |
|                |            SAMPLE: Nothing here yet.                                           |
|                |            SAMPLE explanation (owner-approved wording; no fake records)        |
|                |            [ Permitted next action, only if the role allows it ]               |
|                |                                                                              |
+----------------+------------------------------------------------------------------------------+
```

### 8.3 Error state (generic)

```text
+----------------+------------------------------------------------------------------------------+
| PRIMARY NAV    | Page title                                                                     |
|                | +--------------------------------------------------------------------------+ | |
|                | | ! SAMPLE: Something went wrong and this could not be loaded.             | | |
|                | |   Your saved data is not affected. (safe wording, no technical detail)   | | |
|                | |   [ Try again ]                                                           | | |
|                | +--------------------------------------------------------------------------+ | |
+----------------+------------------------------------------------------------------------------+
```

No stack traces, tokens, or infrastructure details (`INTX-07`). Integration failures must not prevent core records from remaining visible/saveable (`INTX-42`).

### 8.4 Success feedback (banner + toast pattern)

```text
+----------------------------------------------------------------------------------------------+
| [BANNER] SAMPLE: Status updated for SAMPLE-REF-0001.                          [ Dismiss ]    |
+----------------------------------------------------------------------------------------------+
```

Critical confirmations (status saved, article approved, upload complete) stay visible in context until dismissed or the user leaves (`INTX-12`); transient toasts announce via live region and are never the only error channel (`INTX-11`).

### 8.5 Saving / disabled state and conflict state

```text
SAVING
[ Save ]  -->  [ Saving... (disabled) ]     fields remain visible; duplicate submit prevented

CONFLICT
+--------------------------------------------------------------------------------------------+
| ! SAMPLE: This record changed since you opened it.                                         |
|   [ Reload latest version ]   [ Keep my view - read-only placeholder ]                     |
+--------------------------------------------------------------------------------------------+
```

Status changes are never shown optimistically; on failure the old status remains with an error (`INTX-30`).

### 8.6 Permission-denied state (in context)

```text
+----------------+------------------------------------------------------------------------------+
| PRIMARY NAV    | Page title                                                                     |
|                | [ Your account cannot view this area. (generic, no record-level detail) ]     |
|                | [ Go to your permitted start page ]                                            |
+----------------+------------------------------------------------------------------------------+
```

Direct URL access and API attempts both resolve to safe denial (`INTX-36`–`INTX-38`); UI hiding is never the sole control.

---

## 9. Responsive and accessibility annotations (CMS)

- Every surface is designed for desktop, tablet, and mobile; mobile is not a compressed desktop (`INTX-48`).
- All dense tables need a defined small-screen strategy: priority columns, horizontal scroll with explicit affordance, or stacked cards. The specific choice per surface is finalized once the module register identifies real data density (`OQ-01`).
- First focusable element on every CMS page is a skip link to main content; landmark regions header/nav/main/footer are present (`INTX-16`).
- Focus is visible on all controls; after route changes focus moves to the page `h1` or main region (`INTX-17`).
- Dialogs/drawers follow `INTX-19`; unsaved-change warnings follow `INTX-20`.
- Status labels always pair text with shape/colour (`INTX-29`), and dates/times are annotated as IST (`INTX-31`).
- Permission-controlled actions are hidden or disabled with explanation according to the approved role matrix (`INTX-37`); annotations state server/database enforcement (`INTX-36`).
- Alt-text entry is available in asset metadata if approved (`INTX-46`).
- Touch targets meet WCAG 2.2 AA minimums with larger preferred targets on mobile (`INTX-24`).
- All text/places shown as `SAMPLE` are placeholders; implementation uses only owner-approved content (`INTX-33`).

---

## 10. Gate 3 CMS approval request and blocked scope

### 10.1 What is ready for review

- The authenticated shell structure (`CMS-SHELL-01`) including responsive navigation and account menu.
- The six authentication/access screens (`CMS-A01`–`CMS-A06`), with conditional recovery flagged.
- Flow-functional CMS surfaces (`CMS-F02`–`CMS-F06`, conditional `CMS-F08`) as **layout and state shapes only**, with module placement explicitly pending.
- Shared CMS states (§8) and responsive/accessibility annotations (§9).

### 10.2 What remains BLOCKED for Stage 3 CMS wireframes

| Blocked item | Reason | Open question |
| --- | --- | --- |
| Named module navigation, sidebar groups, module landing screens | 13-module register missing | `OQ-01` |
| Role-specific navigation sets, landing screens, hidden-vs-disabled rules | Role/permission matrix missing | `OQ-02` |
| Enquiry field-level detail and validation | Enquiry field specification missing | `OQ-03` |
| Notification preference/template screens (if any) | Notification policy missing | `OQ-04` |
| Transition options and actor permissions in workflow panels | Transition rules missing | `OQ-05` |
| MFA method/enrolment sequence and recovery policy | MFA policy missing | `OQ-06` |
| Session policy, account provisioning, Google domain restrictions | Auth/account policy missing | `OQ-07` |
| Audit log existence, fields, viewers, retention | Audit scope missing | `OQ-08` |
| Media limits, formats, alt-text rules, deletion/replace/retention | Media capability scope missing | `OQ-11`, `OQ-25` |
| Exact admin screens (user list, audit view, etc.) | Depend on module register and audit scope | `OQ-01`, `OQ-08` |

### 10.3 Approval requested

1. Approve, amend, or reject the CMS shell and auth/access wireframes.
2. Approve, amend, or reject the flow-functional CMS surface shapes and shared states, acknowledging that all module placement is `PENDING OQ-01`.
3. Confirm whether the CMS wireframe deliverable may be accepted as **PARTIAL — shell and functional patterns only**, or whether Gate 3 for the CMS is withheld until `OQ-01` (and related questions) are answered and module-level wireframes can be produced.
4. Confirm the artefact format (ASCII in Markdown) is acceptable, consistent with `P03-30`.

**Stop point:** Stage 4 visual directions (Prompt 5) are NOT started until Gate 3 approval. No application code has been written.
