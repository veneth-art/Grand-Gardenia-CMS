# Phase 03 — Stage 8 Design Handoff: Part 2 — Responsive Rules, Interaction Contracts, Accessibility Checklist

**Document ID:** GG-P03-HANDOFF-002  
**Status:** DRAFT FOR OWNER REVIEW — Gate 8 input (NOT APPROVED)  
**Date:** 2026-12-17  
**Phase / Stage:** Phase 03 — UI/UX Design / Stage 8 — Design Handoff  
**Task:** Prompt 9 — handoff deliverables (Part 2)  
**Basis:** `P03-50_DESIGN_SYSTEM.md`, `P03-60/61/62`, `P03-70_PROTOTYPE_PLAN.md`, `P03-22_SCREEN_INVENTORY_AND_INTERACTION_SPEC.md`  
**Authorization:** Design documentation only. No code, no paid services, no deployment. Do not begin development.

---

## 4. Responsive rules (applied to all screens)

| Breakpoint | Width | Public site behavior | CMS shell behavior |
| --- | --- | --- | --- |
| Mobile | 320–767px | Single column; hero text stacks above image; cards full width; CTA buttons full width; navigation drawer; footer stacked; highlights single column | Drawer navigation; content full width; forms single column; tables → stacked cards or scroll-with-affordance; top bar shows account control |
| Tablet | 768–1023px | 2–3 column grids; hero max-width constrained; highlights 2 per row; condensed gutters | Sidebar may persist or drawer; 2–3 column data grids |
| Desktop | 1024px+ | Up to 4-column grids; persistent header navigation; side-by-side sections where useful | Persistent sidebar with unnamed module slots M01–M13; dense data tables |

**Universal rules (INTX-48, INTX-51):**
- Mobile is never a compressed desktop; layouts designed intentionally at all three breakpoints.
- No horizontal page scroll at 320 CSS px; reflow intent at 400% zoom (WCAG 1.4.10).
- No dependence on hover for access to navigation or critical information.
- All 10 approved pages remain reachable at every breakpoint: desktop header → mobile drawer + persistent CTA.
- Dense CMS tables have a defined small-screen strategy: priority columns, stacked cards, or horizontal scroll with explicit keyboard-operable affordance (specific choice per surface once module register identifies data density — `OQ-01`).
- Sticky headers/CTAs must not obscure focused form fields or essential content (WCAG 2.2 2.4.11 — `INTX-22`).
- Touch targets meet WCAG 2.2 AA minimum 24×24 CSS px; project-preferred 44×44 on mobile controls (`INTX-24`).

---

## 5. Interaction contracts

### 5.1 Forms (INTX-01..09)
- Every form control has a persistent visible label; placeholder text is never the only label.
- Required vs optional indicated in text near the field (not asterisk/colour alone).
- Validate on blur and on submit; after first submit attempt, re-validate on change.
- On failed submit: error summary at top of form with links to invalid fields; focus moved to summary; inline messages programmatically associated (`aria-describedby`/`aria-invalid`).
- User input preserved on validation or server error; passwords not prefilled after reload.
- During submission: submit control shows progress + disabled; fields remain visible; on error controls re-enable and input remains.
- Server errors mapped to plain-language field/form messages with retry path; no stack traces, tokens, infrastructure detail.
- Paste allowed in password and one-time-code fields; no cognitive-function test as sole authentication mechanism.
- Field lengths, formats, required fields, consent checkboxes NOT defined here — `PENDING OQ-03` / area-specific.

### 5.2 Errors, notifications, feedback (INTX-10..15)
- Error, warning, success feedback never by colour alone; text + icon/shape used.
- Form field errors persistent until resolved/corrected; transient toasts not the only error channel.
- Transient success toasts auto-dismiss only after sufficient reading time, announced via live region; critical confirmations remain visible until dismissed or user leaves.
- Destructive/irreversible actions require explicit confirmation dialog with clear action/cancel wording; destructive action not styled as default focus.
- Confirmation dialogs name the specific object/action; no generic "Are you sure?" without context.
- Notification banners sit near affected content/section; page-level alerts at top of main; focus not forcibly stolen for non-critical toasts.

### 5.3 Navigation, dialogs, layout (INTX-16..27)
- First focusable element is "Skip to main content" link; landmark regions header/nav/main/footer used.
- After client-side navigation, focus moves to new page heading/main landmark; page title updates.
- Current page/section indicated with text/visual + programmatic cue (`aria-current`), not colour alone.
- Mobile menu/dialogs/drawers: focus trapped while open, Escape closes, focus returns to trigger, background not interactable, scroll locked; accessible name provided.
- Unsaved-changes warning when navigating away from dirty editor/form (where technically feasible); draft auto-save NOT assumed.
- External links/new-window not forced without need; if used, indicated accessibly.
- Sticky header/mobile CTA does not obscure focused form fields or essential content.
- Long/wide tables have accessible caption/headers and responsive strategy defined before sign-off; sorting/filtering scope requires module approval.
- Touch targets meet WCAG 2.2 AA minimum; larger preferred on mobile.
- Loading indicators appear for waits beyond brief threshold; skeletons do not mimic actionable controls.
- Empty states explain why empty and offer a permitted next action; no fake placeholder records.

### 5.4 Content, status, formatting (INTX-28..35)
- Status labels use exactly approved vocabulary (six enquiry statuses; six editorial visible states).
- Status presentations combine text label with colour/icon; colour never sole differentiator.
- Status changes not shown optimistically; new status appears only after server confirmation; failed saves leave old status visible with error.
- Dates/times use IST context with explicit timezone labelling where scheduling/audit depends on it.
- Prices/amounts use INR where displayed; sample values clearly labelled `SAMPLE`.
- Placeholder hotel content labelled `SAMPLE`/`CONTENT PENDING`; production UI uses only owner-approved content.
- Booking UI always uses enquiry language; success view states enquiry is not confirmed booking; CTAs do not promise confirmation or availability.
- Preview surfaces carry persistent preview label, visually distinct from published view.

### 5.5 Permissions and security UX (INTX-36..42)
- UI reflects user's approved role/permissions but never sole authorization control; server/database enforcement annotated for every restricted action.
- For actions user lacks permission: controls hidden or shown disabled with explanation; direct URL/API attempts produce access-denied state and server-side rejection. Hidden vs disabled per case decided with Stage 6 annotations.
- Access-denied states do not reveal whether restricted records exist; give safe way back to permitted areas.
- Sign-in errors generic (do not disclose whether email exists); passwords/OTP/tokens never in logs, audit UI, or summaries.
- Session expiry redirects to sign-in with clear explanation; return to intended page where approved; unsaved work handling `PENDING OQ-07`/`OQ-11`.
- Audit/activity views never display passwords, OTP codes, session tokens, service keys, or unnecessary personal data.
- Integration failure messages do not block core records from being saved/visible.

### 5.6 Media and upload (INTX-43..47)
- File upload always has keyboard-operable "choose files" button as primary path; drag-and-drop enhancement only.
- Uploads show per-file progress/status, accessible text status, retry/cancel where supported.
- Rejection messages state the approved limit exceeded (type/size/count) in plain language; exact limits `PENDING OQ-11`/`OQ-25`.
- Alt text entry available in asset metadata for meaningful images; requirement/limits `PENDING OQ-11`.
- Quota/limit errors never prompt for payment or upgrade (zero-budget project); explain limitation and next step.

### 5.7 Responsive and accessibility baseline (INTX-48..52)
- Layouts at desktop/tablet/mobile with intentional mobile patterns.
- Keyboard access, visible focus, semantic structure, labels, contrast, readable typography, accessible errors, touch-friendly controls across every screen.
- Accessibility validated against WCAG 2.2 AA as design/QA target; never described as certification.
- Respect text resizing/zoom (200% text, 400% zoom reflow intent); avoid hover-only functionality.
- Motion purposeful and optional; reduced-motion preference respected.

---

## 6. Accessibility checklist (WCAG 2.2 AA target — quality target, not certification)

| # | Check | Applies to | Source |
| --- | --- | --- | --- |
| A1 | One h1 per page; logical heading hierarchy, no skipped levels | All pages | `02` §8; P03-10 §6.1 |
| A2 | Landmark regions: header/banner, primary nav, main, contentinfo/footer | All pages | P03-10 §6.1 |
| A3 | Skip-to-main link as first focusable element | All pages | INTX-16 |
| A4 | Every page reachable by keyboard; focus order follows visual order; focus always visible | All pages | `02` §8; INTX-49 |
| A5 | Current page/section in navigation by more than colour (`aria-current` + visual) | All nav | INTX-18 |
| A6 | Mobile menu: accessible name, expanded state, focus trapped, Escape closes, focus returns, no keyboard trap when closed | Mobile drawer | INTX-19 |
| A7 | Touch targets ≥ 24×24 CSS px (AA); 44×44 preferred mobile | All controls | INTX-24 |
| A8 | Sticky headers/elements do not obscure focused elements | Sticky header/CTA | INTX-22; WCAG 2.4.11 |
| A9 | Navigation labels descriptive and consistent across header, mobile menu, footer | All nav | P03-10 §6.1 |
| A10 | No horizontal scrolling at 320 CSS px or 400% zoom (reflow intent) | All layouts | INTX-51; WCAG 1.4.10 |
| A11 | Text spacing and zoom do not clip or overlap content | All pages | P03-10 §6.1 |
| A12 | Booking enquiry fields: persistent visible labels, instructions, error messages programmatically associated | PUB-09, PUB-08 form | INTX-01, INTX-04 |
| A13 | Error summary + field-level errors use text + icon, not colour alone | All forms | INTX-10, INTX-04 |
| A14 | Required vs optional fields indicated in text | All forms | INTX-02 |
| A15 | Status badges pair colour with text label; not colour alone | All status displays | INTX-28, INTX-29 |
| A16 | Enquiry success state clearly states "enquiry", placed predictably; no time-limited success alone | PUB-09 success | INTX-34 |
| A17 | No redundant entry where reasonably possible | Forms | P03-10 §6.2 |
| A18 | Accessible authentication: no cognitive-function test as sole login; paste allowed in password/OTP; alternative MFA per approved policy | CMS-A01, A02 | INTX-08; `OQ-06`/`OQ-07` |
| A19 | Alternative content/description for meaningful media (alt text fields in media management) | CMS-F06-03 | `OQ-11` |
| A20 | Language attribute English; page titles unique and descriptive | All pages | `01` §5; `OQ-11` |
| A21 | Contrast sufficient (amber/accent verified AA on white and near-black) | Direction C tokens | `P03-50` §2.1 |
| A22 | Readable typography (sans-serif ≥ 16px body, line-height 1.5, no thin weights < 400) | All text | `P03-50` §2.2 |
| A23 | Focus rings visible, thick, high-contrast on all controls | All controls | INTX-49; `P03-50` §2.1 |
| A24 | Skip link, focus management after route changes, dialog focus trap | All navigation | INTX-16, INTX-17, INTX-19 |
| A25 | Status changes not optimistic; server confirmation required | CMS-F02-02, F04-02 | INTX-30 |
| A26 | Sign-in errors generic; no email-existence disclosure; no passwords/OTP/tokens in logs/audit | CMS-A01, CMS-F08-03 | INTX-39, INTX-41 |
| A27 | Integration failures do not block core records | All integration touchpoints | INTX-42 |
| A28 | Motion optional; respects prefers-reduced-motion | All motion | INTX-52 |

---

**End of Part 2.** Continuing with Part 3: assets inventory, requirement traceability, unresolved issues, Gate 8 statement. Confirm to proceed.
