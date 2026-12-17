# Phase 03 — Stage 2 Screen Inventory and Interaction Specification

**Document ID:** GG-P03-SCREEN-001  
**Status:** DRAFT FOR OWNER REVIEW — Gate 2 input (NOT APPROVED)  
**Date:** 2026-12-16  
**Phase / Stage:** Phase 03 — UI/UX Design / Stage 2 — User Journeys and Interaction Flows  
**Task:** Prompt 3 — deliverables: screen inventory and interaction specification (companion to `P03-20_USER_JOURNEYS_AND_FLOWS.md` and `P03-21_STATE_TRANSITIONS.md`)

## Rules for this inventory
- `PUB-xx` = approved public page from the 10-page list; `SHELL` = shared public shell; `PVD-xx` = **PROPOSED** detail view (pending `OQ-13`); `CMS-Axx` = authentication/access screen; `CMS-Fxx-yy` = CMS surface named by **flow function only**.
- **No CMS module names are invented.** Every `CMS-Fxx-yy` surface carries the note `Module placement PENDING OQ-01`. Whether a surface is a standalone screen, tab, drawer, or section inside a module is a Stage 3/design-system decision made after the register is approved.
- `Conditional` surfaces exist only if the approved module register/audit scope requires them (`OQ-01`, `OQ-08`).
- States listed are the required design coverage for Stage 3 wireframes; rules below marked **PROPOSED** require owner confirmation at Gate 2.
- Roles/permissions are `PENDING OQ-02`; fields/validation are `PENDING OQ-03`/per area. No field definitions are invented.

---

## 1. Public surface inventory

| Screen ID | Name / purpose | Flow | Required states to design | Approval / notes |
| --- | --- | --- | --- | --- |
| SHELL | Global public shell: skip link, header/brand, navigation, mobile menu, footer, persistent enquiry CTA | F-01 (entry), all public | Default; mobile menu open/closed; focus states; sticky/scrolled variant (proposed); error-safe rendering; empty footer content placeholder | Navigation grouping PROPOSED at Gate 1; brand assets `PENDING OQ-09`; footer content `PENDING OQ-10`/`OQ-17` |
| PUB-01 | Home | F-01 entry | Default; loading/empty section states if data-driven (`PENDING` architecture); error fallback for failed integration section (e.g., map) | Approved page; sections PROPOSED IA; content `PENDING OQ-10` |
| PUB-02 | About | — | Default; empty content state (if content unavailable) | Approved page; content `PENDING OQ-10` |
| PUB-03 | Rooms | F-01 entry | Default; empty room list (if data-driven); error loading rooms | Approved page; room data `PENDING OQ-10`; detail PVD-01 proposed |
| PUB-04 | Dining | — | Default; empty venues; error loading venues | Approved page; venue data `PENDING OQ-10`; PVD-02 proposed |
| PUB-05 | Events | F-01 entry (pending OQ-15) | Default; empty events; error loading events | Approved page; event data `PENDING OQ-10`; PVD-03 proposed; enquiry route `PENDING OQ-15` |
| PUB-06 | Gallery | — | Default; empty gallery; media load error; lightbox open; missing media fallback | Approved page; media rights `PENDING OQ-10`; PVD-04 proposed |
| PUB-07 | Offers | F-01 entry | Default; empty offers; error loading offers | Approved page; offer data/prices `PENDING OQ-10`; PVD-05 proposed |
| PUB-08 | Contact | — | Default; map integration loading/unavailable fallback; contact form states if in scope (`PENDING OQ-15`); empty content placeholder | Approved page; contacts `PENDING OQ-10`; map provider `PENDING OQ-19`/`OQ-20`; form scope `PENDING OQ-15` |
| PUB-09 | Booking (enquiry form) | F-01 | Default; validation error (inline + summary); submitting/disabled; server/network error; success (enquiry received, not confirmed booking); empty state if fields unavailable in design preview | Approved page; fields/validation `PENDING OQ-03`; templates `PENDING OQ-04`; consent placement `PENDING OQ-17`/`OQ-18` |
| PUB-10 | Reviews | — | Default; empty reviews; error loading reviews; media/review source unavailable | Approved page; source `PENDING OQ-14`; content `PENDING OQ-10` |
| PVD-01 | Room detail (PROPOSED) | F-01 entry | Default; loading; not found; error; image fallback | PROPOSED — pending `OQ-13`; content `PENDING OQ-10` |
| PVD-02 | Dining venue detail (PROPOSED) | — | Same as PVD-01 | PROPOSED — pending `OQ-13`; content `PENDING OQ-10` |
| PVD-03 | Event detail (PROPOSED) | F-01 entry | Same as PVD-01 | PROPOSED — pending `OQ-13`; content `PENDING OQ-10` |
| PVD-04 | Gallery album (PROPOSED) | — | Default; loading; empty album; media load error; lightbox states | PROPOSED — pending `OQ-13`; media `PENDING OQ-10` |
| PVD-05 | Offer detail (PROPOSED) | F-01 entry | Same as PVD-01 | PROPOSED — pending `OQ-13`; content/prices `PENDING OQ-10` |
| SYS-404 / SYS-ERROR | Generic not-found and error states (system states, not top-level pages) | Any | Default not-found; generic error with return path | PROPOSED standard state; not a new top-level page |
| SYS-ENQ-SUCCESS | Booking enquiry success state (part of PUB-09) | F-01 | Success; reference placeholder; "not a confirmed booking" message | Approved requirement for enquiry clarity; exact copy Stage 5/6 |

**Public states not assumed:** search bar, cookie banner, chat widget, pop-ups, payment UI, visitor login, status-tracking page. None may be added without approval.

---

## 2. Authentication and access screen inventory

| Screen ID | Name | Flow | Required states | Status / unknowns |
| --- | --- | --- | --- | --- |
| CMS-A01 | Sign in — email/password + Google option | F-07 | Default; field validation; submitting/disabled; invalid credentials (generic); network/auth service error; redirect/loading; Google redirect in progress | Required auth options approved; layout/fields/copy PROPOSED; policy `PENDING OQ-06`/`OQ-07` |
| CMS-A02 | MFA challenge and enrolment | F-07 | Challenge default; code validation error; expired/incorrect code; retry/lockout state (policy pending); enrolment steps (method pending); network error; success | MFA approved; methods/sequence/recovery `PENDING OQ-06` |
| CMS-A03 | Recovery / account help (CONDITIONAL) | F-07 | Default; submitted; invalid/expired link; error; success | Exists only if approved policy requires (`OQ-06`, `OQ-07`) |
| CMS-A04 | Access denied / insufficient permission | F-02, F-04, F-06, F-07, F-08 | Default; return-to-permitted-area action; signed-in context where applicable | Required by fail-safe rule (`03` §3); role contexts `PENDING OQ-02` |
| CMS-A05 | Session expired / signed out | F-07 | Expired notice; signed-out confirmation; re-authenticate action | Session policy `PENDING OQ-07` |
| CMS-A06 | Account menu / sign-out control | F-07 | Default; open; sign-out confirmation if approved; focus/hover states | Structural PROPOSED; no extra settings scope assumed |

---

## 3. CMS surface inventory (functional placeholders only — NO module names)

> **Every ID in this section has `Module placement PENDING OQ-01` and `Roles/permissions PENDING OQ-02`.** Functional names describe only the flow they support; they must not be read as approved module names.

| Screen ID | Functional surface | Flow | Required states to design | Conditional / notes |
| --- | --- | --- | --- | --- |
| CMS-SHELL-01 | Authenticated CMS shell: top bar, primary navigation with unnamed module slots, account menu, utility area | F-02..F-08 | Default; loading session; permission-filtered navigation; collapsed/expanded mobile navigation; session-expired transition | Navigation items `PENDING OQ-01`; landing screen `PENDING OQ-01`/`OQ-02`; environment indicator is D0 concern |
| CMS-F02-01 | Enquiry list | F-02 | Loading; populated; empty (no enquiries); empty (no filter matches — if filters approved); error with retry; permission-denied; pagination/loading-more if approved | Columns/filters `PENDING OQ-01`/`OQ-05` |
| CMS-F02-02 | Enquiry detail and status update panel | F-02 | Default; loading; not found; error; status-change validation error (note/reason `PENDING OQ-05`); saving/disabled; stale conflict; success confirmation; read-only (if matrix has view-only); permission-denied | Transition options come only from approved matrix (`OQ-05`); field content `PENDING OQ-03`/`OQ-05` |
| CMS-F03-01 | Content list / workspace entry | F-03 | Loading; populated; empty (nothing created yet); empty filter results; error; permission-denied | Content types and list columns `PENDING OQ-01`/`OQ-11` |
| CMS-F03-02 | Content editor | F-03, F-04 (revise after return) | Default; unsaved-changes indicator; saving/disabled; field validation errors; save error with retry; preview launching; preview unavailable; read-only; permission-denied; conflict (if concurrent editing possible) | Fields `PENDING OQ-01`/`OQ-11`; save mechanism `PENDING` architecture; workflow action buttons per `OQ-05` |
| CMS-F03-03 | Preview surface | F-03, F-04 | Loading; rendered preview with persistent preview label; render error; return-to-editor; permission-denied | Must be clearly distinguished from public published view; preview route/rendering D0 |
| CMS-F04-01 | Review queue / list | F-04 | Loading; populated with `Pending Review` items; empty (none pending); filter empty; error; permission-denied | `PENDING OQ-01`, `OQ-02` |
| CMS-F04-02 | Review detail / decision panel | F-04 | Default; loading; not found; error; validation error (required comment if approved); decision saving/disabled; conflict (already decided); success (Approved/Returned); permission-denied | Approve/Return actions per `OQ-05`; resulting state after return `PENDING OQ-05` |
| CMS-F05-01 | Scheduling panel / dialog | F-05 | Default; date/time field validation errors; saving/disabled; server error; conflict (schedule changed elsewhere); permission-denied; success (scheduled) | All date/time rules `PENDING OQ-05`; display in IST; cancel/reschedule only if approved |
| CMS-F05-02 | Scheduled / published status view | F-05 | Loading; populated; empty; error; job-failure state (observable); permission-denied | Job-failure presentation `PENDING OQ-05`/architecture; may be part of content detail rather than standalone (`Stage 3`) |
| CMS-F06-01 | Media library | F-06 | Loading; populated grid/list; empty library; empty filter results; load error; upload in progress; permission-denied | `PENDING OQ-01`; grid/list choice Stage 3 |
| CMS-F06-02 | Upload dialog / panel | F-06 | Default; drag-over (with keyboard-accessible button alternative); per-file validation error (type/size/count); upload progress per file; partial failure; retry; quota/limit reached; success; permission-denied | Limits `PENDING OQ-11`/`OQ-25` |
| CMS-F06-03 | Asset detail / metadata panel | F-06 | Default; metadata validation errors (e.g., alt text requirement `PENDING OQ-11`); saving/disabled; save error; success; delete confirmation (if deletion approved); permission-denied | Metadata fields `PENDING OQ-11` |
| CMS-F08-01 | User / access list (CONDITIONAL) | F-08 | Loading; populated; empty (only self); error; permission-denied | Existence/placement `PENDING OQ-01`; admin permission `PENDING OQ-02` |
| CMS-F08-02 | User / role assignment panel (CONDITIONAL) | F-08 | Default; validation error; saving/disabled; conflict; last-admin safeguard state if approved; success; permission-denied | Roles/provisioning `PENDING OQ-02`/`OQ-07` |
| CMS-F08-03 | Audit / activity log view (CONDITIONAL) | F-08 | Loading; populated; empty (no events / no filter matches); error; event detail; permission-denied | Existence/module placement `PENDING OQ-01`; fields/retention/viewers `PENDING OQ-08`; read-only only |

---

## 4. State coverage summary matrix

Legend: ✔ = required by this spec; ◐ = applicable only under stated condition; — = not applicable.

| Screen group | Default | Loading | Empty | Validation error | System error | Success | Disabled/in-flight | Permission-denied |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SHELL / static public pages (PUB-01, 02) | ✔ | ◐ data-driven sections | ◐ content unavailable | — | ◐ integration section | — | — | — |
| Public listing pages (PUB-03, 04, 05, 06, 07, 10) | ✔ | ◐ data-driven | ✔ | — | ✔ load failure | — | — | — |
| PUB-08 Contact | ✔ | ◐ map | ◐ content missing | ◐ if form in scope | ◐ map/form failure | ◐ if form in scope | ◐ if form in scope | — |
| PUB-09 Booking | ✔ | ◐ as applicable | — | ✔ | ✔ client + server/network | ✔ | ✔ | — |
| PVD-01..05 (PROPOSED) | ✔ | ✔ | ◐ album/empty | — | ✔ | — | — | — |
| CMS-A01..A06 | ✔ | ✔ | — | ✔ where forms | ✔ | ✔ where actions | ✔ | ✔ CMS-A04 |
| CMS list/queue surfaces (F02-01, F03-01, F04-01, F05-02, F06-01, F08-01, F08-03) | ✔ | ✔ | ✔ | — | ✔ | ◐ after actions | ◐ | ✔ |
| CMS detail/editor surfaces (F02-02, F03-02, F04-02, F05-01, F06-02, F06-03, F08-02) | ✔ | ✔ | — | ✔ where forms | ✔ | ✔ where actions | ✔ | ✔ |
| Preview surface (F03-03) | ✔ | ✔ | — | — | ✔ | — | — | ✔ |

---

## 5. Interaction specification

Each rule has an ID and a status: `APPROVED` (directly required by approved docs), `PROPOSED` (design proposal for Gate 2 confirmation), or `PENDING` (depends on an open question/architecture).

### 5.1 Forms and validation

| ID | Rule | Status |
| --- | --- | --- |
| INTX-01 | Every form control has a persistent visible label; placeholder text is never the only label. Inputs use appropriate types and autocomplete tokens where applicable. | APPROVED basis (`02` §8 accessible labels) + PROPOSED detail |
| INTX-02 | Required vs optional is indicated in text near the field (e.g., "optional"), not by asterisk/colour alone. Exact convention decided Stage 5. | PROPOSED |
| INTX-03 | Client-side validation timing: validate on blur and on submit; after first submit attempt, re-validate on change. Business validation rules come only from approved specification (`OQ-03` or area-specific). | PROPOSED pattern; rules PENDING |
| INTX-04 | On failed submit, show an error summary at the top of the form with links to each invalid field, move focus to the summary, and show inline messages associated programmatically with their fields (`aria-describedby`/`aria-invalid`). | APPROVED basis (`02` §8) + PROPOSED implementation |
| INTX-05 | User input is preserved on validation or server error; passwords are not prefilled after reload. | PROPOSED |
| INTX-06 | During submission, the submit control shows progress and is disabled to prevent duplicate submission; form fields remain visible (read-only or editable per flow rules). On error, controls re-enable and input remains. | PROPOSED |
| INTX-07 | Server-side errors are mapped to field-level or form-level messages with plain-language guidance and a retry path where appropriate; no stack traces, tokens, or infrastructure detail. | PROPOSED + APPROVED security rule (`03` §3) |
| INTX-08 | Paste is allowed in password and one-time-code fields; no cognitive-function test is the sole authentication mechanism (WCAG 3.3.8 target). | PROPOSED aligned to `02` §8 |
| INTX-09 | Field lengths, formats, required fields, consent checkboxes, and content rules are NOT defined here; they must come from owner-approved specifications. | PENDING (`OQ-03`, `OQ-05`, `OQ-11`, `OQ-17`, `OQ-18`) |

### 5.2 Errors, notifications, and feedback

| ID | Rule | Status |
| --- | --- | --- |
| INTX-10 | Error, warning, and success feedback are never conveyed by colour alone; text + icon/shape are used. | APPROVED basis (`02` §8 contrast/accessible errors) + PROPOSED detail |
| INTX-11 | Form field errors are persistent until resolved/corrected; transient toasts are not used as the only place an error is reported. | PROPOSED |
| INTX-12 | Transient success toasts auto-dismiss only after sufficient reading time and are announced via an accessible live region; critical confirmations (e.g., enquiry success, status change saved) remain visible in context until the user leaves or acts. | PROPOSED |
| INTX-13 | Destructive/irreversible actions (e.g., delete media asset, sign out with a safeguard if approved, changing confirmed status if approved) require an explicit confirmation dialog with clear action/cancel wording; destructive action is not styled as default focus. | PROPOSED pattern; which actions exist depends on `OQ-02`/`OQ-05`/`OQ-11` |
| INTX-14 | Confirmation dialogs name the specific object/action; no generic "Are you sure?" without context. | PROPOSED |
| INTX-15 | Notification banners sit near the affected content/section; page-level alerts at top of main; focus not forcibly stolen for non-critical toasts. | PROPOSED |

### 5.3 Navigation, dialogs, and layout behaviour

| ID | Rule | Status |
| --- | --- | --- |
| INTX-16 | First focusable element on public and CMS pages is a "Skip to main content" link; landmark regions header/nav/main/footer are used. | PROPOSED aligned with `02` §8 |
| INTX-17 | After client-side navigation, focus moves to the new page heading or main landmark and page title updates; route/focus management is re-verified in Stage 7 prototype. | PROPOSED |
| INTX-18 | Current page/section is indicated in navigation with a text/visual + programmatic cue (`aria-current`), not colour alone. | PROPOSED |
| INTX-19 | Mobile menu/dialogs/drawers: focus trapped within while open, Escape closes, focus returns to trigger, background not interactable, scroll locked; accessible name provided. | PROPOSED aligned with `02` §8 |
| INTX-20 | Unsaved-changes warning appears when navigating away from a dirty editor/form (where technically feasible); browser-native confirmation may be used. Draft auto-save is NOT assumed. | PROPOSED (`PENDING` architecture) |
| INTX-21 | External links/new-window opening are not forced without need; if used, indicated accessibly. | PROPOSED |
| INTX-22 | Sticky header/mobile CTA does not obscure focused form fields or essential content (WCAG 2.2 2.4.11 target). | PROPOSED aligned to `02` §8 |
| INTX-23 | Long/wide tables have accessible caption/headers and responsive strategy defined before wireframe sign-off; sorting/filtering scope requires module approval. | PROPOSED; scope PENDING (`OQ-01`, `OQ-11`) |
| INTX-24 | Touch targets meet WCAG 2.2 AA minimum (2.5.8) with larger project-preferred targets for mobile controls; spacing around controls preserved. | PROPOSED aligned to `02` §8 |
| INTX-25 | Loading indicators appear for waits beyond a brief threshold; exact skeletons/spinners are decided in Stage 5. Long-wait or timeout copy is PENDING architecture. | PROPOSED; threshold PENDING Stage 5 |
| INTX-26 | Empty states explain why the area is empty and offer a permitted next action (e.g., "Upload media" if permitted); no fake placeholder records ever appear in real UI. | PROPOSED |
| INTX-27 | Skeleton/loading placeholders do not mimic actionable controls. | PROPOSED |

### 5.4 Content, status, and formatting display

| ID | Rule | Status |
| --- | --- | --- |
| INTX-28 | Status labels use exactly the approved vocabulary: six enquiry statuses and the six editorial visible states where applicable. No invented statuses. | APPROVED vocabulary (`02` §2, §3) |
| INTX-29 | Status presentations combine text label with colour/icon; colour is never the only differentiator. | PROPOSED aligned `02` §8 |
| INTX-30 | Status changes are not shown optimistically; the new status appears only after server confirmation. Failed saves leave the old status visible with an error. | PROPOSED |
| INTX-31 | All dates/times shown to users use IST context with explicit timezone labelling where a scheduling or audit decision depends on it. Format string decided Stage 5. | APPROVED timezone (`01` §5) + PROPOSED presentation |
| INTX-32 | Where prices/amounts are displayed (e.g., approved offer/room content), currency is INR; sample price values in design artefacts must be clearly labelled `SAMPLE`. | APPROVED currency (`01` §5); sample-labelling rule (`06` §6) |
| INTX-33 | In design artefacts, any placeholder hotel content is labelled `SAMPLE`/`CONTENT PENDING`; production UI uses only owner-approved content. | APPROVED rule (`06` §6) |
| INTX-34 | Booking UI always uses enquiry language; success view states the enquiry is not a confirmed booking; booking CTAs do not promise confirmation or availability. | APPROVED requirement (`02` §2; `01` §7) + PROPOSED wording |
| INTX-35 | Preview surfaces carry a persistent preview label and are visually distinct from the published view. | APPROVED workflow direction + PROPOSED presentation |

### 5.5 Permissions and security UX

| ID | Rule | Status |
| --- | --- | --- |
| INTX-36 | UI reflects the user's approved role/permissions but never serves as the sole authorization control; annotations state server/database enforcement for every restricted action. | APPROVED security rule (`03` §3) |
| INTX-37 | For actions a user lacks permission to perform: controls are not offered (hidden) or shown disabled with explanation; direct URL/API attempts produce the access-denied state and server-side rejection. Which of hidden vs disabled per case is decided with Stage 6 annotations. | PROPOSED |
| INTX-38 | Access-denied states do not reveal whether restricted records exist and give a safe way back to permitted areas. | PROPOSED |
| INTX-39 | Sign-in errors are generic and do not disclose whether an email exists; password/OTP/token values are never displayed in logs, audit UI, or summaries. | PROPOSED aligned to `03` §3; policy PENDING `OQ-07` |
| INTX-40 | Session expiry redirects to sign-in with a clear explanation and, where approved, returns the user to the intended page; unsaved work handling PENDING `OQ-07`/`OQ-11`. | PROPOSED |
| INTX-41 | Audit/activity views never display passwords, OTP codes, session tokens, service keys, or unnecessary personal data. | APPROVED basis (`03` §3) |
| INTX-42 | Integration failure messages do not block core records from being saved/visible (content/enquiry records remain intact). | APPROVED rule (`03` §4) + PROPOSED UX |

### 5.6 Media and upload interactions

| ID | Rule | Status |
| --- | --- | --- |
| INTX-43 | File upload always has a keyboard-operable "choose files" button as the primary path; drag-and-drop may be added as an enhancement with visible instructions. | PROPOSED aligned `02` §8 |
| INTX-44 | Uploads show per-file progress/status, accessible text status, and retry/cancel where technically supported. | PROPOSED |
| INTX-45 | Rejection messages state the approved limit that was exceeded (file type/size/count) in plain language. Exact limits PENDING `OQ-11`/`OQ-25`. | PROPOSED; limits PENDING |
| INTX-46 | Alt text entry is available in asset metadata for meaningful images; requirement/limits PENDING `OQ-11`. | PROPOSED; scope PENDING |
| INTX-47 | Quota/limit errors never prompt for payment or upgrade in a zero-budget project; they explain the limitation and next step (contact owner). | PROPOSED aligned `01` §6 |

### 5.7 Responsive and accessibility baseline (applies to all surfaces)

| ID | Rule | Status |
| --- | --- | --- |
| INTX-48 | Layouts must be designed at desktop, tablet, and mobile, with intentional mobile interaction patterns (not compressed desktop). Full breakpoint definitions come in Stage 5. | APPROVED responsive requirement (`02` §8; `04` quality checks) |
| INTX-49 | Keyboard access, visible focus, semantic structure, labels, contrast, readable typography, accessible error messages, touch-friendly controls are required qualities across every screen. | APPROVED (`02` §8) |
| INTX-50 | Accessibility is validated against WCAG 2.2 AA as a design/QA target and never described as a certification claim. | APPROVED (`02` §8) |
| INTX-51 | Respect user text resizing/zoom (200% text, 400% zoom reflow intent) and avoid hover-only functionality. | PROPOSED aligned `02` §8 / WCAG 2.2 AA target |
| INTX-52 | Motion/animation is purposeful and kept optional/non-essential; reduced-motion preference respected where motion is introduced (Stage 5/6). | PROPOSED |

---

## 6. Interactions explicitly NOT defined yet (do not assume)

| Interaction / detail | Status / reference |
| --- | --- |
| Booking field list, formats, consent checkboxes, validation messages | PENDING `OQ-03`, `OQ-17`, `OQ-18` |
| Notification templates, channels, recipients, timing | PENDING `OQ-04`, `OQ-19`, `OQ-20` |
| Allowed status transitions and actors | PENDING `OQ-02`, `OQ-05` |
| Exact role names, permission sets, hidden vs disabled per action | PENDING `OQ-02` |
| MFA methods, enrolment sequence, recovery, lockout thresholds, session timeout | PENDING `OQ-06`, `OQ-07` |
| Google account domain restriction/account linking policy | PENDING `OQ-07` |
| Password policy, reset flow existence | PENDING `OQ-07` |
| CMS module names, navigation, screen composition | PENDING `OQ-01` |
| Media allowed formats/sizes, alt-text rules, delete/replace, variants, retention | PENDING `OQ-11`, `OQ-25` |
| Analytics/SEO field scope, dashboard contents | PENDING `OQ-01`, `OQ-11` |
| Audit event names, fields, filters, viewers, retention | PENDING `OQ-08` |
| Filters/sorting/pagination/bulk actions in CMS lists | PENDING `OQ-01`, `OQ-05`, `OQ-11` |
| Content of Contact/Events enquiry paths | PENDING `OQ-15` |
| Public search, social feeds, map embed placement, cookie consent UI | PENDING `OQ-14`, `OQ-18`, `OQ-19`, `OQ-20` |
| Design tokens, exact breakpoints, type scale, motion durations, component visuals | Stage 5 (not yet authorized) |

---

## 7. Gate 2 approval request

Stage 2 delivers three review artefacts:
1. `P03-20_USER_JOURNEYS_AND_FLOWS.md` — eight flows with all path types.
2. `P03-21_STATE_TRANSITIONS.md` — candidate enquiry/editorial/auth state models.
3. `P03-22_SCREEN_INVENTORY_AND_INTERACTION_SPEC.md` — this inventory and the 52 interaction rules.

### Requested decisions
- Approve, amend, or reject the screen inventory (public, auth, CMS functional surfaces, conditional surfaces).
- Approve, amend, or reject the proposed interaction rules (INTX-01 to INTX-52), noting which require Stage 3/5/6 definition.
- Confirm or correct the candidate transitions in `P03-21`, especially `OQ-05` items.
- Confirm whether Stage 3 wireframes (Prompt 4) may start with unresolved details shown as clearly labelled `SAMPLE` / `PENDING` placeholders and with CMS surfaces marked `Module placement PENDING OQ-01`.

**Stop point:** Stage 3 wireframes are NOT started until Gate 2 approval.
