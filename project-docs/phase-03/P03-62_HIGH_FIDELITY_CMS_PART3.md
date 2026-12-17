# Phase 03 — Stage 6 High-Fidelity Design: CMS (Part 3)

**Document ID:** GG-P03-HIFI-003  
**Status:** DRAFT FOR OWNER REVIEW — Gate 6 input (NOT APPROVED)  
**Date:** 2026-12-17  
**Phase / Stage:** Phase 03 — UI/UX Design / Stage 6 — High-Fidelity Design  
**Task:** Prompt 7 — high-fidelity CMS shell, auth/access screens, functional CMS surfaces  
**Design system applied:** Direction C — Modern Minimal (`P03-50_DESIGN_SYSTEM.md`)  
**Hard blocker:** CMS module register `PENDING OQ-01` — all CMS surfaces are functional placeholders, no module names invented  
**Companion:** `P03-31_WIREFRAMES_CMS.md`, `P03-32_STAGE3_WIREFRAME_TRACEABILITY.md`

---

## 1. CMS shell — CMS-SHELL-01 (hi-fi)

```text
+----------------------------------------------------------------------------------------------+
| SKIP TO MAIN CONTENT (visually hidden until focused)                                         |
+----------------------------------------------------------------------------------------------+
| [ MARK: bold sans wordmark "SAMPLE" ]   [ Environment indicator (D0) ]     [ Account v ]     |
+----------------+--------------------------------------------------------------------------------+
| PRIMARY NAV    | PAGE CONTENT REGION                                                             |
| (13 slots)     | [BANNER REGION - page-level notification]                                       |
|                |                                                                                 |
| M01 [UNNAMED]  |   Page title (h1, 24px, font-weight 700)                                        |
| M02 [UNNAMED]  |                                                                                 |
| ...            |   Surface content (cards, tables, forms per surface)                             |
| M13 [UNNAMED]  |                                                                                 |
|                |                                                                                 |
+----------------+--------------------------------------------------------------------------------+
| FOOTER/GOVERNANCE STRIP (optional): build/environment info, help hint                          |
+----------------------------------------------------------------------------------------------+
```

**Visual specifics:** shell header `color-bg-shell` very light grey; nav entries `color-text-secondary`, permission-filtered (presentation only; server-side enforcement `INTX-36`); account menu amber accent on active; skip link first focusable.

**Responsive:** desktop — persistent sidebar + content column; tablet/mobile — drawer nav (focus trapped, Escape closes, focus returns), top bar shows account control; no horizontal scroll at 320px.

**Annotations:** module placement `PENDING OQ-01`; landing screen `PENDING OQ-01`/`OQ-02`; environment indicator D0 (no secrets).

---

## 2. CMS-A01 — Sign in (hi-fi)

```text
+----------------------------------------------------------------------------------------------+
| [ MARK: bold sans wordmark "SAMPLE" ]                                                        |
+----------------------------------------------------------------------------------------------+
|   STAFF SIGN IN                                                                              |
|   Only authorised staff may access this system.                                              |
|                                                                                              |
|   [ Email address ........................................ ]                                  |
|   [ Password ........................................... ] [ Show password ]                  |
|                                                                                              |
|   [ Sign in ] — primary amber CTA                                                            |
|                                                                                              |
|   ---------------- or ----------------                                                       |
|   [ Continue with Google ] — secondary outline                                               |
|                                                                                              |
|   [ Help / trouble signing in? ] (only if CMS-A03 exists under approved policy)               |
+----------------------------------------------------------------------------------------------+
| SAMPLE footer text (no support contact facts invented)                                        |
+----------------------------------------------------------------------------------------------+
```

**States:** default; field validation error (inline + summary); submitting/disabled; invalid credentials — generic message (no email-existence disclosure, `INTX-39`); network/auth service error with retry; Google redirect in progress/cancelled/error (generic); account not provisioned only if policy approved (`OQ-07`).

**Annotations:** paste allowed in password (`INTX-08`); visible labels above fields (`INTX-01`); no lockout copy until `OQ-07`; policy details `OQ-06`/`OQ-07`.

---

## 3. CMS-A02 — MFA challenge / enrolment (hi-fi)

```text
+----------------------------------------------------------------------------------------------+
| [ MARK: bold sans wordmark "SAMPLE" ]                                                        |
+----------------------------------------------------------------------------------------------+
|   STEP HEADER: Verify it's you     (step count PENDING OQ-06)                                |
|                                                                                              |
|   SAMPLE instruction: Enter the verification code from your chosen method.                   |
|   (Methods PENDING OQ-06 - no method names assumed)                                          |
|                                                                                              |
|   [ Verification code ....... ]                                                              |
|   [ Verify ] — primary amber CTA                                                             |
|                                                                                              |
|   [ Resend / try another method ] (PENDING OQ-06/OQ-07)   [ Back to sign in ]                |
+----------------------------------------------------------------------------------------------+
```

**Enrolment variant:** heading `SAMPLE: Set up verification`; method selector (approved methods only, `PENDING OQ-06`); code/confirmation; `[ Continue ]`.

**States:** default; code format error; incorrect/expired code; retry/lockout (copy `PENDING OQ-06`/`OQ-07`); resend confirmation; network error; success → redirect.

**Annotations:** paste permitted in code fields (`INTX-08`); enrolment sequence NOT defined (`OQ-06`).

---

## 4. CMS-A03 — Recovery / account help (CONDITIONAL — OQ-06/OQ-07)

```text
+----------------------------------------------------------------------------------------------+
| [ MARK: bold sans wordmark "SAMPLE" ]                                                        |
+----------------------------------------------------------------------------------------------+
|   ACCOUNT HELP / RECOVERY (exists only if approved policy requires)                           |
|   SAMPLE instruction (owner-approved wording required)                                         |
|   [ Email address ........................................ ]                                  |
|   [ Continue ] — primary amber CTA                                                           |
|   [ Back to sign in ]                                                                        |
+----------------------------------------------------------------------------------------------+
```

**States:** default; submitted confirmation (generic, no account-existence disclosure); invalid/expired link; network error; success → return to sign-in.

**Annotations:** entire screen NOT designed unless `OQ-06`/`OQ-07` requires it.

---

## 5. CMS-A04 — Access denied / insufficient permission (hi-fi)

```text
+----------------------------------------------------------------------------------------------+
| [ MARK ]                                                [ Account v ]                        |
+----------------------------------------------------------------------------------------------+
|   ACCESS DENIED                                                                              |
|   Your account does not have permission to view this area.                                   |
|   (Generic wording; does not reveal whether restricted records exist - INTX-38)              |
|                                                                                              |
|   [ Go to your permitted start page ]   [ Sign out ]                                         |
+----------------------------------------------------------------------------------------------+
```

**States:** default; direct URL attempt after permission change; role lacking any CMS area (message + sign out only).

**Annotations:** message never names unpermitted resource or its existence; server-side rejection on direct URL/API (`INTX-36`).

---

## 6. CMS-A05 — Session expired / signed out (hi-fi)

```text
+----------------------------------------------------------------------------------------------+
| [ MARK: bold sans wordmark "SAMPLE" ]                                                        |
+----------------------------------------------------------------------------------------------+
|   SESSION EXPIRED                                                                            |
|   Your session ended for security. Sign in again to continue.                                |
|   (Whether unsaved work is preserved is PENDING OQ-07/OQ-11)                                  |
|   [ Sign in again ] — primary amber CTA                                                      |
+----------------------------------------------------------------------------------------------+
```

**States:** expired notice; signed-out confirmation; return to intended page only if approved (`INTX-40`).

---

## 7. CMS-A06 — Account menu (hi-fi)

```text
+--------------------------------------+
| [ (SAMPLE) Name / email ]            |
| [ Role label (PENDING OQ-02) ]       |
+--------------------------------------+
| Profile (read-only placeholder)      |
| [ Sign out ]                         |
+--------------------------------------+
```

**States:** default; open; sign-out confirmation only if approved; keyboard Enter/Space/Escape per `INTX-19`.

**Annotations:** no extra settings scope assumed; never displays passwords/tokens/OTP.

---

## 8. CMS-F02-01 — Enquiry list (functional placeholder, hi-fi)

```text
+----------------+------------------------------------------------------------------------------+
| PRIMARY NAV    | Enquiry list                                                                   |
|                | [BANNER: SAMPLE status updated — amber confirmation banner]                   |
|                | [ Search SAMPLE ] [ Filter: Status v ] [ Filter: Date range v ] (scope PENDING)|
|                |                                                                              |
|                | +------+------------+------------+------------+--------------+------------+  |
|                | | Ref  | SAMPLE name| SAMPLE recd| STATUS       | SAMPLE last  | [ Open ]   |  |
|                | | S-01 | SAMPLE     | IST date | Pending      | SAMPLE       | [ View ]   |  |
|                | |      |            |          | Review       |              |            |  |
|                | | S-02 | SAMPLE     | IST date | New Request  | SAMPLE       | [ View ]   |  |
|                | +------+------------+------------+------------+--------------+------------+  |
|                | [ Pagination / load more - only if approved ]                                 |
+----------------+------------------------------------------------------------------------------+
```

**States:** loading (skeleton non-actionable); populated; empty — no enquiries; empty — no filter match; error with retry; permission-denied; read-only variant if matrix defines one.

**Annotations:** module placement `PENDING OQ-01`; columns/filters `PENDING OQ-01`/`OQ-05`; status labels approved vocabulary + shape/colour (`INTX-28`/`INTX-29`); dates IST (`INTX-31`).

---

## 9. CMS-F02-02 — Enquiry detail / status update (functional placeholder, hi-fi)

```text
+----------------+------------------------------------------------------------------------------+
| PRIMARY NAV    | Enquiry SAMPLE-REF-0001                                  [ Back to list ]    |
|                |                                                                              |
|                | +------------------------------------------+  +-----------------------------+  |
|                | | ENQUIRY DETAIL                          |  | STATUS AND ACTIONS          |  |
|                | | Submitted: SAMPLE date/time (IST)       |  | Current: New Request        |  |
|                | | Fields: SAMPLE per approved schema      |  | (label text + shape)        |  |
|                | | (field list PENDING OQ-03)              |  |                             |  |
|                | | values shown in text, no secrets        |  | Allowed next statuses:      |  |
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

**States:** default; loading; not found; error; saving/disabled; status-change validation error; conflict/stale; success confirmation banner; read-only; permission-denied.

**Annotations:** transitions only from approved matrix (`OQ-05`); no optimistic status (`INTX-30`); NOT A CONFIRMED BOOKING banner; dates IST.

---

## 10. CMS-F03-01 — Content list / workspace entry (functional placeholder, hi-fi)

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

**States:** loading; populated; empty (nothing created yet — create action only if role permits); empty filter results; error; permission-denied.

**Annotations:** content types/columns `PENDING OQ-01`/`OQ-11`; module placement `PENDING OQ-01`.

---

## 11. CMS-F03-02 — Content editor (functional placeholder, hi-fi)

```text
+----------------+------------------------------------------------------------------------------+
| PRIMARY NAV    | Edit: SAMPLE TITLE                                    [ Preview ] [ Save ]   |
|                | Unsaved-changes indicator: SAMPLE status text                                  |
|                | +------------------------------------------------+  +---------------------------+ |
|                | | FIELD: Title (required-ness per OQ-11)        |  | STATUS AND WORKFLOW       | |
|                | | [ SAMPLE .................................... ] |  | Current: Draft            | |
|                | | FIELD: SAMPLE field (PENDING OQ-01/OQ-11)     |  | (visible text label)      | |
|                | | [ SAMPLE text area ...................... ] |  | Workflow actions:           | |
|                | |                                                |  | [ PENDING OQ-05 matrix ]  | |
|                | | FIELD: Body / block area                      |  | [ Submit for review? ]    | |
|                | | [ SAMPLE .................................... ] |  | [ Save draft ]            | |
|                | | [ Add block ] (only if block editor approved)  |  +---------------------------+ |
|                | |                                                |  | SEO metadata (field scope | |
|                | |                                                |  | PENDING OQ-11)            | |
|                | +------------------------------------------------+  | [ SAMPLE field ]          | |
+----------------+------------------------------------------------------------------------------+
```

**States:** default; unsaved-changes indicator; dirty-navigation warning (`INTX-20`, mechanism pending architecture); saving/disabled; field validation errors (inline + summary); save error with retry; preview launching/unavailable; conflict; read-only; permission-denied.

**Annotations:** draft auto-save NOT assumed; workflow buttons only when matrix permits (`OQ-05`); fields `PENDING OQ-01`/`OQ-11`; save mechanism D0/architecture.

---

## 12. CMS-F03-03 — Preview surface (functional placeholder, hi-fi)

```text
+----------------------------------------------------------------------------------------------+
| PREVIEW BAR: "Preview — not published"   [ Back to editor ]   [ Device: Desktop | Mobile ]   |
+----------------------------------------------------------------------------------------------+
|                                                                                              |
|  SAMPLE RENDERED PAGE CONTENT (mirrors target public page layout where applicable)          |
|  SAMPLE heading / body / image placeholder                                                    |
|                                                                                              |
+----------------------------------------------------------------------------------------------+
```

**States:** loading; rendered preview; render error with return to editor; permission-denied.

**Annotations:** preview distinctly labelled + visually separated from published view (`INTX-35`); not publicly indexable (D0 annotation); rendering route D0 (`ARCH-04`).

---

## 13. CMS-F04-01 — Review queue (functional placeholder, hi-fi)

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

**States:** loading; populated (only `Pending Review` items); empty (nothing awaiting review — explain + link to permitted area); error; permission-denied.

**Annotations:** module placement `PENDING OQ-01`; permissions `PENDING OQ-02`.

---

## 14. CMS-F04-02 — Review detail / decision panel (functional placeholder, hi-fi)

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
|                | | [ Open preview ]                           |  +-----------------------------+ |
|                | +--------------------------------------------+                                | |
+----------------+------------------------------------------------------------------------------+
```

**States:** default; loading; not found; error; validation error (required comment if approved); saving/disabled; conflict (already decided); success (Approved/Returned per matrix — result wording `PENDING OQ-05`); permission-denied.

**Annotations:** confirmations name specific object/action (`INTX-14`); destructive not default focus (`INTX-13`); transitions per `OQ-05`.

---

## 15. CMS-F05-01 — Scheduling panel / dialog (functional placeholder, hi-fi)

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

**States:** default; date/time validation errors; saving/disabled; conflict; server error; success (`Scheduled` from server); permission-denied.

**Annotations:** no optimistic status (`INTX-30`); schedule rules `PENDING OQ-05`; IST timezone (`INTX-31`, `LOC-03`).

---

## 16. CMS-F05-02 — Scheduled / published status view (functional placeholder, hi-fi)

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

**States:** loading; populated; empty; error; job-failure state observable with safe retry/contact path if exposed (`GG-TR-PUB-09`, `OQ-05`); permission-denied.

**Annotations:** may be section of content detail rather than standalone (Stage 5/6 decision, pending `OQ-01`); job-failure presentation `PENDING OQ-05`.

---

## 17. CMS-F06-01 — Media library (functional placeholder, hi-fi)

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

**States:** loading; populated grid/list; empty library; empty filter results; load error with retry; upload in progress; permission-denied.

**Annotations:** grid/list choice Stage 5; limits/types `PENDING OQ-11`/`OQ-25`; module placement `PENDING OQ-01`.

---

## 18. CMS-F06-02 — Upload dialog / panel (functional placeholder, hi-fi)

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

**States:** default; drag-over (enhancement only); per-file type/size/count validation error stating approved limit (`INTX-45`); per-file progress; partial failure; retry; quota/limit reached (no payment/upgrade prompt — `INTX-47`); success; permission-denied.

**Annotations:** `[ Choose files ]` always works (`INTX-43`); rejection messages state approved limit in plain language; alt text entry `PENDING OQ-11` (`INTX-46`).

---

## 19. CMS-F06-03 — Asset detail / metadata panel (functional placeholder, hi-fi)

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

**States:** default; metadata validation errors; saving/disabled; save error; success banner; delete confirmation naming asset + consequences (`INTX-13`/`INTX-14`); missing preview fallback; permission-denied.

**Annotations:** metadata fields/alt-text requirement/delete rules `PENDING OQ-11`/`OQ-25`; never display secrets (`SEC-02`).

---

## 20. Conditional administrative surfaces (CMS-F08-01/02/03 — OQ-01/OQ-08)

Shown only to avoid unplanned screens; NOT proposed as approved modules.

**CMS-F08-01 User/access list:** table of SAMPLE name/email/role/status; roles `PENDING OQ-02`; existence `PENDING OQ-01`.
**CMS-F08-02 User/role assignment:** role selector `PENDING OQ-02`; last-admin safeguard `PENDING OQ-02`; never displays passwords/tokens.
**CMS-F08-03 Audit/activity log:** table of date/time/actor/action/target; read-only only; event fields/retention/viewers `PENDING OQ-08`; never displays passwords/OTP/tokens/service keys (`INTX-41`).

---

## 21. Shared CMS states (hi-fi)

Same state catalogue as public (loading, empty, error, success, disabled/in-flight, permission-denied, conflict) applied to all CMS surfaces, with `color-border-focus` focus rings, amber confirmation banners, generic error wording without stack traces (`INTX-07`), integration failures not blocking core records (`INTX-42`).

---

## 22. Stage 6 Gate 6 stop point and approval request

**Stage 6 deliverable is complete:** hi-fi screens for the 10 approved public pages (PUB-01..PUB-10), the proposed detail-view template (PVD-01..05), all critical public states, the CMS shell, the six auth/access screens (CMS-A01..A06), flow-functional CMS surfaces (CMS-F02..F06, conditional F08), and shared CMS states — all in Direction C — Modern Minimal, with full interaction/permission/validation/content annotations.

**All `SAMPLE`/`CONTENT PENDING` labels retained; no hotel facts invented; no application code written; no paid service used.**

**Approval requested at Gate 6**
1. Approve, amend, or reject the Direction C high-fidelity designs as the basis for Stage 7 prototype.
2. Confirm artefact format (ASCII annotated screens in Markdown) remains acceptable.
3. Confirm any hi-fi screens needing amendment before prototype.

**Stop point:** Stage 7 prototype (Prompt 8 — clickable prototype of critical journeys with sample data, no production services, no real customer data, no deploy) is NOT started until Gate 6 approval. Stage 8 handoff remains downstream. Development requires separate explicit authorization.
