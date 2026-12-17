# Phase 03 — Stage 8 Design Handoff: Part 1 — Screen Inventory, Tokens, Components

**Document ID:** GG-P03-HANDOFF-001  
**Status:** DRAFT FOR OWNER REVIEW — Gate 8 input (NOT APPROVED)  
**Date:** 2026-12-17  
**Phase / Stage:** Phase 03 — UI/UX Design / Stage 8 — Design Handoff  
**Task:** Prompt 9 — implementation handoff: final screen inventory, component specifications, tokens, responsive rules, interaction contracts, accessibility checklist, assets inventory, requirement traceability, unresolved issues  
**Basis:** `P03-50_DESIGN_SYSTEM.md` (Direction C, Gate 5 approved), `P03-60/61/62` (hi-fi, Gate 6 approved), `P03-70_PROTOTYPE_PLAN.md` (Gate 7 approved), `P03-32_STAGE3_WIREFRAME_TRACEABILITY.md`  
**Authorization:** Owner approved Gates 5–7. Design documentation only. No application code, no paid service, no account creation, no database creation, no deployment. Do not begin development.

---

## 1. Final screen inventory

### 1.1 Public website (10 approved pages + shell)

| ID | Screen | Status | Source |
| --- | --- | --- | --- |
| SHELL | Global public header/footer + mobile menu + persistent enquiry CTA | FINAL (Direction C) | P03-60 §2 |
| PUB-01 | Home | FINAL | P03-60 §3 |
| PUB-02 | About | FINAL | P03-60 §4 |
| PUB-03 | Rooms | FINAL | P03-60 §5 |
| PUB-04 | Dining | FINAL | P03-60 §6 |
| PUB-05 | Events | FINAL | P03-61 §7 |
| PUB-06 | Gallery (+ lightbox media viewer) | FINAL | P03-61 §8 |
| PUB-07 | Offers | FINAL | P03-61 §9 |
| PUB-08 | Contact (+ conditional contact form) | FINAL | P03-61 §10 |
| PUB-09 | Booking enquiry (+ validation error + success states) | FINAL | P03-61 §11, §14.1–14.2 |
| PUB-10 | Reviews | FINAL | P03-61 §12 |
| PVD-01..05 | Detail views (PROPOSED, PENDING OQ-13; fallback: in-page section) | PROPOSED | P03-61 §13 |
| SYS-404/ERROR | Generic not-found / error state | FINAL | P03-61 §14.5 |

### 1.2 CMS — authentication and access screens

| ID | Screen | Status | Source |
| --- | --- | --- | --- |
| CMS-A01 | Sign in — email/password + Google | FINAL | P03-62 §2 |
| CMS-A02 | MFA challenge / enrolment | FINAL | P03-62 §3 |
| CMS-A03 | Recovery / account help (CONDITIONAL — OQ-06/OQ-07) | CONDITIONAL | P03-62 §4 |
| CMS-A04 | Access denied / insufficient permission | FINAL | P03-62 §5 |
| CMS-A05 | Session expired / signed out | FINAL | P03-62 §6 |
| CMS-A06 | Account menu: profile, sign out | FINAL | P03-62 §7 |

### 1.3 CMS — authenticated shell + functional surfaces (module placement PENDING OQ-01)

| ID | Screen | Status | Module placement |
| --- | --- | --- | --- |
| CMS-SHELL-01 | Authenticated CMS shell: top bar, unnamed module slots M01–M13, account menu | FINAL | PENDING OQ-01 |
| CMS-F02-01 | Enquiry list | FINAL (functional placeholder) | PENDING OQ-01 |
| CMS-F02-02 | Enquiry detail / status update | FINAL (functional placeholder) | PENDING OQ-01 |
| CMS-F03-01 | Content list / workspace entry | FINAL (functional placeholder) | PENDING OQ-01 |
| CMS-F03-02 | Content editor | FINAL (functional placeholder) | PENDING OQ-01 |
| CMS-F03-03 | Preview surface | FINAL (functional placeholder) | PENDING OQ-01 |
| CMS-F04-01 | Review queue | FINAL (functional placeholder) | PENDING OQ-01 |
| CMS-F04-02 | Review detail / decision panel | FINAL (functional placeholder) | PENDING OQ-01 |
| CMS-F05-01 | Scheduling panel / dialog | FINAL (functional placeholder) | PENDING OQ-01 |
| CMS-F05-02 | Scheduled / published status view | FINAL (functional placeholder) | PENDING OQ-01 |
| CMS-F06-01 | Media library | FINAL (functional placeholder) | PENDING OQ-01 |
| CMS-F06-02 | Upload dialog / panel | FINAL (functional placeholder) | PENDING OQ-01 |
| CMS-F06-03 | Asset detail / metadata panel | FINAL (functional placeholder) | PENDING OQ-01 |
| CMS-F08-01 | User / access list (CONDITIONAL — OQ-01/OQ-02) | CONDITIONAL | PENDING OQ-01 |
| CMS-F08-02 | User / role assignment panel (CONDITIONAL — OQ-01/OQ-02) | CONDITIONAL | PENDING OQ-01 |
| CMS-F08-03 | Audit / activity log view (CONDITIONAL — OQ-01/OQ-08) | CONDITIONAL | PENDING OQ-01 |

**Total:** 11 public screens + 6 auth screens + 1 shell + 13 CMS functional surfaces + 3 conditional surfaces = 34 screen specifications. All CMS module placement `PENDING OQ-01`; no module names invented.

---

## 2. Design tokens summary (Direction C — Modern Minimal)

Full token definitions in `P03-50_DESIGN_SYSTEM.md` §2. Summary for handoff:

| Token family | Key values (illustrative SAMPLE; exact hex refinement Stage 6/owner confirmation) |
| --- | --- |
| Color bg body / shell | White / very light grey |
| Color surface | White cards, 1px hairline border |
| Color text primary | Near-black (#111827 family) |
| Color text secondary | Grey (#4B5563 family) |
| Color text inverse | White |
| Color accent | Amber/orange (#D97706 family) — CTAs, active, focus |
| Color accent hover | Darker amber |
| Color border | Light grey (1px hairline) |
| Color border focus | Amber thick high-contrast ring |
| Color status bg / text | Light tint + darker hue; text + shape, never colour alone |
| Color error / success / warning | Red / green / amber family; paired with icon + text |
| Color link | Amber/orange, underlined in body copy |
| Font family | Sans-serif only (candidate SAMPLE; zero-budget verification pending) |
| Font weights | 400 regular / 700 bold |
| Font sizes | 12 / 14 / 16 / 20 / 24 px equivalent |
| Line heights | 1.25 headings / 1.5 body |
| Spacing | 4–8px tight grid (space-1..8) |
| Container max width | 1200px equivalent (desktop) |
| Breakpoints | Mobile 320–767 / tablet 768–1023 / desktop 1024+ |
| Border radius | 0 (square) / 4px equivalent (tight) |
| Elevation | None; borders + whitespace only |
| Focus ring | Amber thick high-contrast ring |
| Motion | 150ms micro / 250ms drawer-dialog; respect prefers-reduced-motion |

---

## 3. Component specifications summary

Full specs in `P03-50_DESIGN_SYSTEM.md` §3–§9. Summary for handoff:

| Component | States | Variants | Key accessibility rules |
| --- | --- | --- | --- |
| Button | default, hover, focus, active, disabled, loading | primary filled, secondary outline, ghost text, danger outline | visible focus ring; accessible name; not icon-only without text; touch ≥ 24×24 CSS px (44×44 preferred mobile) |
| Form field (input/textarea/select) | default, focused, filled, invalid, disabled, readonly | text, textarea, select | persistent visible label; label programmatically associated; aria-describedby to helper/error; required vs optional in text; paste allowed in password/OTP |
| Label / helper / error | default, error | — | error text never colour alone; error summary + inline + focus on submit fail |
| Checkbox / radio | unchecked, checked, indeterminate, disabled, invalid | — | visible focus; accessible name; keyboard operable |
| Status badge | default | per approved vocabulary (New Request, Pending Review, Draft, Published, etc.) | text + shape + colour; never colour alone |
| Nav header (public) | default, current page, mobile drawer open/closed | desktop row / drawer | skip link first focusable; aria-current + visual cue; sticky header must not obscure focused fields |
| CMS shell header | default, loading session, permission-filtered | M01–M13 unnamed slots | presentation-only filtering; server-side enforcement annotated |
| Mobile drawer | open, closed | — | focus trapped; Escape closes; focus returns to trigger; background inert; scroll locked |
| Footer | default | stacked mobile / 2–3 col desktop | 10 approved page links; policy links placement PENDING OQ-17 |
| Card | default | highlight, listing, review, media thumbnail | action control accessible name; media alt text placeholder |
| Table / data surface | default, loading, empty, error | enquiry list, content list, media library, review queue, status view, user list (conditional) | caption + programmatic headers; responsive small-screen strategy per surface; no horizontal scroll at 320px without keyboard alternative |
| Dialog / modal | default, open, confirmation | confirmation, upload, asset detail, review decision, scheduling | focus trapped; Escape closes; focus returns; destructive not default focus; confirmation names object/action |
| Notification banner / toast | default, dismiss | page-level alert, section banner, transient toast | critical confirmations remain visible; errors never toast-only; live region announced |
| Skip link | hidden until focused | — | first focusable element; targets main landmark |
| Breadcrumb | default | PROPOSED for detail views only (PENDING OQ-13) | — |

---

**End of Part 1.** Continuing with Part 2: responsive rules, interaction contracts, accessibility checklist. Confirm to proceed.
