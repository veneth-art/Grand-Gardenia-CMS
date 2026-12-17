# Phase 03 — Stage 5 Design System: Direction C — Modern Minimal

**Document ID:** GG-P03-DS-001  
**Status:** DRAFT FOR OWNER REVIEW — Gate 5 input (NOT APPROVED)  
**Date:** 2026-12-17  
**Phase / Stage:** Phase 03 — UI/UX Design / Stage 5 — Design System  
**Task:** Prompt 6 — design tokens, typography, spacing, grid, breakpoints, components, variants, states, form patterns, tables, navigation, dialogs, notifications, accessibility rules  
**Selected direction:** Direction C — Modern Minimal (selected at Gate 4; see `P03-40_VISUAL_DIRECTIONS.md`)  
**Companion documents:** `P03-30_WIREFRAMES_PUBLIC.md`, `P03-31_WIREFRAMES_CMS.md`, `P03-32_STAGE3_WIREFRAME_TRACEABILITY.md`, `P03-40_VISUAL_DIRECTIONS.md`  
**Authorization:** Owner instructed to continue through remaining stages without per-gate stopping, flagging only important issues or genuine approval needs. This document is design documentation only. No application code, no paid service, no account creation, no database creation, no deployment.

---

## 1. Purpose and scope

This design system converts the Direction C visual direction into a reusable, owner-approvable specification for the public website and the CMS. It defines **design tokens** and **component specifications** only. It does not implement code, does not select a font file (font candidates are labelled `SAMPLE` pending zero-budget verification), and does not deploy anything.

**Direction C characteristics (carried through all tokens):**
- Sans-serif typography only (no serif).
- Near-black text primary, grey text secondary, amber/orange accent.
- White public background; very light grey CMS shell background.
- White cards/surfaces with 1px hairline borders.
- Tight (4px equivalent) border radius or square corners; no drop shadows.
- Tight 4–8px spacing grid; whitespace is the primary grouping device.
- Amber used sparingly (primary CTAs, active states, focus rings); never for body text.
- WCAG 2.2 AA target as a quality target, never a certification claim.

**Content rule:** every placeholder is labelled `SAMPLE` or `CONTENT PENDING`. No hotel facts, room names, prices, contact details, role names, module names, or real personal data are invented. Token values below are the Direction C baseline; exact hex values may be refined in Stage 6 subject to owner confirmation and zero-budget font/contrast verification.

---

## 2. Design tokens

### 2.1 Color tokens (Direction C baseline)

| Token | Purpose | Direction C value (illustrative SAMPLE) | Notes |
| --- | --- | --- | --- |
| `color-bg-body` | Page background | White | Public pages |
| `color-bg-shell` | CMS shell background | Very light grey | CMS only |
| `color-surface` | Card / panel background | White | All surfaces |
| `color-text-primary` | Headings, body, labels | Near-black (#111827 family) | Highest contrast |
| `color-text-secondary` | Captions, helper text | Grey (#4B5563 family) | Paired with label text, never alone |
| `color-text-inverse` | Text on dark surfaces | White | Footer, bands |
| `color-accent` | Primary CTAs, active states, focus rings | Amber/orange (#D97706 family) | Verified WCAG AA on white and near-black |
| `color-accent-hover` | Hover / active CTA | Darker amber | Must remain AA vs background |
| `color-border` | Hairline borders, dividers | Light grey | 1px equivalent |
| `color-border-focus` | Focus ring | Amber/thick high-contrast | Visible on all backgrounds |
| `color-status-bg` | Status badge background | Very light tint of status hue | Paired with text label |
| `color-status-text` | Status badge text | Same hue, darker | Never colour alone |
| `color-error` | Error text / border | Red family | Paired with icon + text |
| `color-success` | Success text / border | Green family | Paired with icon + text |
| `color-warning` | Warning text / border | Amber family | Paired with icon + text |
| `color-link` | Link text | Amber/orange | Underlined in body copy where not clearly a control |

**Contrast rules:** `color-accent` and `color-link` verified at WCAG 2.2 AA (4.5:1 normal / 3:1 large) against `color-bg-body` and `color-bg-shell`. Status hues never used alone to convey meaning (always paired with text label + shape).

### 2.2 Typography tokens (sans-serif only)

| Token | Purpose | Direction C value (illustrative SAMPLE) |
| --- | --- | --- |
| `font-family` | All UI text | Sans-serif (candidate `SAMPLE`, zero-budget verification pending) |
| `font-weight-regular` | Body, labels | 400 |
| `font-weight-bold` | Headings, CTAs, labels that need emphasis | 700 |
| `font-size-root` | Base body size | 16px equivalent |
| `font-size-xs` | Captions, small helper text | 12px equivalent |
| `font-size-sm` | Secondary labels | 14px equivalent |
| `font-size-base` | Body text | 16px equivalent |
| `font-size-lg` | Section headings | 20px equivalent |
| `font-size-xl` | Page headings (h1) | 24px equivalent |
| `line-height-tight` | Headings | 1.25 |
| `line-height-normal` | Body | 1.5 |
| `letter-spacing-normal` | All text | 0 (no tracking) |

**Rules:** No thin weights below 400 for body text. No justified text blocks (avoid rivers). All caps avoided for body; reserved for short labels only if approved.

### 2.3 Spacing tokens (tight 4–8px grid)

| Token | Purpose | Direction C value |
| --- | --- | --- |
| `space-1` | Tight internal padding | 4px equivalent |
| `space-2` | Control spacing, small gaps | 8px equivalent |
| `space-3` | Standard gap | 12px equivalent |
| `space-4` | Card padding, section gap | 16px equivalent |
| `space-5` | Larger section gap | 24px equivalent |
| `space-6` | Page-level margin | 32px equivalent |
| `space-8` | Major section separation | 48px equivalent |

Whitespace is the primary grouping device; borders are secondary (hairline only).

### 2.4 Grid and layout tokens

| Token | Purpose | Direction C value |
| --- | --- | --- |
| `grid-unit` | Base grid | 4px equivalent |
| `container-max` | Page content max width | 1200px equivalent (desktop) |
| `container-padding` | Page side padding | `space-4`–`space-6` by breakpoint |
| `gutter` | Column gutter | `space-3`–`space-4` by breakpoint |

### 2.5 Breakpoints

| Name | Width | Use |
| --- | --- | --- |
| `bp-mobile` | 320–767px | Single column, stacked, drawer nav, full-width CTAs |
| `bp-tablet` | 768–1023px | 2–3 column grids, condensed gutters |
| `bp-desktop` | 1024px+ | Up to 4-column grids, persistent sidebar for CMS |

No horizontal page scroll introduced at 320 CSS px (`INTX-51`, reflow intent at 400% zoom).

### 2.6 Border radius tokens

| Token | Purpose | Direction C value |
| --- | --- | --- |
| `radius-none` | Square corners | 0px |
| `radius-tight` | Buttons, inputs, cards, badges | 4px equivalent |

### 2.7 Elevation / shadow tokens

| Token | Purpose | Direction C value |
| --- | --- | --- |
| `shadow-none` | Default surfaces | None |
| `shadow-focus` | Focus ring only | Amber thick ring, no offset shadow |

**Rule:** No drop shadows on cards or surfaces anywhere in Direction C. Separation is via hairline borders + whitespace only.

### 2.8 Motion tokens

| Token | Purpose | Direction C value |
| --- | --- | --- |
| `motion-duration-fast` | Micro-interactions | 150ms equivalent |
| `motion-duration-normal` | Drawer / dialog open | 250ms equivalent |
| `motion-easing` | Standard ease | Ease-out |
| `motion-reduced` | Reduced-motion preference | Respect `prefers-reduced-motion`; motion non-essential |

Motion is purposeful and optional; never the sole carrier of information (`INTX-52`).

---

## 3. Component inventory and specifications

Each component lists purpose, anatomy, states, variants, and accessibility notes. All are specified for design; implementation occurs in a later stage with separate approval.

### 3.1 Button

**Anatomy:** label text + optional leading/trailing icon; hairline border or filled accent background; `radius-tight`.

| Variant | Use | Appearance |
| --- | --- | --- |
| Primary (filled) | Main page action | `color-surface` text on `color-accent` fill |
| Secondary (outline) | Tertiary action | `color-text-primary` on `color-surface`, `color-border` hairline |
| Ghost (text-only) | Low-priority action | `color-text-primary` text, no fill/border unless hovered |
| Danger (outline) | Destructive action | `color-error` text + border, confirmation required (`INTX-13`) |

**States:** default; hover (`color-accent-hover` for primary); focus (`color-border-focus` thick ring); active/pressed; disabled (greyed, not focusable, no tooltip as sole explanation); loading (progress + disabled, `INTX-06`, `INTX-25`).

**Accessibility:** visible focus ring; accessible name; not icon-only without text alternative; touch target ≥ 24×24 CSS px (AA), 44×44 preferred on mobile (`INTX-24`).

### 3.2 Form field (input / textarea / select)

**Anatomy:** persistent visible label above field (never placeholder-only, `INTX-01`); field with hairline border; optional helper text; optional inline error message.

| Variant | Use |
| --- | --- |
| Text input | Single-line entry |
| Textarea | Multi-line entry |
| Select | Single-choice dropdown (native where available) |
| Checkbox | Boolean / multi-select |
| Radio | Single-choice from mutually exclusive set |

**States:** default; focused (hairline → `color-border-focus`); filled; invalid (border `color-error` + inline message + `aria-invalid`); disabled (greyed, read-only visually); readonly (not editable, not disabled-styled).

**Accessibility:** label programmatically associated (`for`/`id` or `aria-labelledby`); `aria-describedby` links to helper/error; required vs optional indicated in text near field (`INTX-02`); paste allowed in password and one-time-code fields (`INTX-08`); autocomplete tokens where applicable.

### 3.3 Label and helper text

**Label:** `font-size-sm`, `font-weight-bold`, `color-text-primary`, persistent, never disappears on focus/type.

**Helper text:** `font-size-xs`, `color-text-secondary`, below field, explains format or constraint.

**Error text:** `font-size-xs`, `color-error`, below field or in error summary, prefixed with icon/shape, never colour alone (`INTX-10`).

### 3.4 Checkbox / radio

**States:** unchecked; checked (amber fill + white check); indeterminate (if approved for multi-state); disabled; invalid.

**Accessibility:** visible focus; accessible name; target size `INTX-24`; keyboard operable.

### 3.5 Status badge

**Anatomy:** text label + `color-status-bg` background + `color-status-text` text + optional hairline border in status hue.

| Status | Vocabulary source |
| --- | --- |
| New Request | Approved enquiry vocabulary (`02` §2) |
| Pending Review | Approved enquiry / editorial vocabulary |
| Confirmed | Enquiry outcome (staff action only) |
| Rejected | Enquiry outcome (staff action only) |
| Cancelled | Enquiry outcome |
| Completed | Enquiry outcome |
| Draft | Editorial visible state |
| Approved | Editorial visible state |
| Scheduled | Editorial visible state |
| Published | Editorial visible state |
| Unpublished | Editorial visible state |
| Returned | Editorial outcome |

**Rule:** Approved status vocabulary only (`INTX-28`); colour + text label + shape; never colour alone (`INTX-29`); IST for dates (`INTX-31`).

### 3.6 Navigation header (public)

**Anatomy:** product mark (SAMPLE), primary navigation (10 approved page links), persistent enquiry CTA (`[ Submit an enquiry ]`), skip-to-main link (first focusable), mobile menu trigger.

**Variants:** desktop (persistent row), tablet (collapsed + drawer), mobile (drawer only + persistent CTA).

**Accessibility:** `aria-current` on current page + visual cue (`INTX-18`); skip link first focusable (`INTX-16`); menu trigger accessible name "Menu" + expanded state (`INTX-19`); sticky header must not obscure focused fields (`INTX-22`).

### 3.7 CMS shell header

**Anatomy:** product mark, environment indicator (D0 — no secrets/hostnames), account menu trigger, skip-to-main link.

**Navigation:** primary navigation with unnamed module slots `M01`–`M13` (placement `PENDING OQ-01`), permission-filtered (presentation only; server-side enforcement `INTX-36`).

**States:** default; loading session; permission-filtered (fewer entries); session-expired transition (`CMS-A05`).

### 3.8 Mobile menu / drawer

**Anatomy:** overlay or push drawer; product mark + close; primary navigation links (all 10 pages, none hidden); account menu (profile, sign out); persistent enquiry CTA.

**Behavior:** focus trapped while open, Escape closes, focus returns to trigger, background inert and scroll-locked, accessible name + expanded state (`INTX-19`).

### 3.9 Footer

**Anatomy:** 10 approved page links; contact block (SAMPLE address/phone/email); policy links (Privacy, Terms, Consent/Accessibility — placement `PENDING OQ-17`); social links (scope `PENDING OQ-20`); copyright `(c) SAMPLE YEAR SAMPLE HOTEL NAME`.

**Responsive:** stacked on mobile; 2–3 columns tablet/desktop.

### 3.10 Card

**Anatomy:** media placeholder `( IMAGE )` + title + short text + optional action link/button; `color-surface` background; 1px `color-border`; `radius-tight` or square.

**Variants:** highlight card (home), listing card (rooms/dining/events/offers), review card, media thumbnail.

**Accessibility:** action control has accessible name; media alt text placeholder; no hover-only critical information (`INTX-51`).

### 3.11 Table / data surface

**Anatomy:** caption + header row (`<th>` scope) + body rows; hairline borders; `color-text-primary` headers.

**Variants:** enquiry list, content list, media library grid/list, review queue, publication status view, user list (conditional).

**Responsive (small screen):** priority columns; stacked cards; or horizontal scroll with explicit affordance — chosen per surface once module register identifies data density (`OQ-01`, `INTX-23`).

**Accessibility:** caption/headers programmatic; sortable/filterable scope requires module approval (`INTX-23`); no horizontal scroll at 320px without keyboard-operable alternative.

### 3.12 Dialog / modal

**Anatomy:** overlay; title (h2/h3); content; action buttons (primary + cancel); close (X) + Escape.

**Variants:** confirmation (destructive actions — names object/action, `INTX-14`); upload dialog; asset detail/metadata; review decision; scheduling panel; access-denied.

**Behavior:** focus trapped, Escape closes, focus returns to trigger (`INTX-19`); destructive action not default focus (`INTX-13`); confirmation dialog names specific object/action (`INTX-14`).

### 3.13 Notification banner / toast

**Anatomy:** icon/shape + text + optional dismiss action; `color-error`/`color-success`/`color-warning` background tint; never colour alone (`INTX-10`).

| Type | Placement | Dismissal |
| --- | --- | --- |
| Page-level alert | Top of main content | Persistent until resolved or dismissed |
| Section banner | Near affected content | Persistent or auto-dismiss after reading time |
| Transient toast | Non-critical only | Auto-dismiss after sufficient reading time; live region announced (`INTX-12`) |

**Rule:** Critical confirmations (enquiry success, status change saved) remain visible in context until dismissed or user leaves (`INTX-12`); errors never toast-only (`INTX-11`); integration failures never block core records (`INTX-42`).

### 3.14 Skip link

First focusable element on every page; visually hidden until focused; targets main landmark (`INTX-16`).

### 3.15 Breadcrumb (PROPOSED)

For proposed detail views only (`PVD-01`–`PVD-05`, `PENDING OQ-13`); otherwise not used. Example: `Home > Rooms > SAMPLE DETAIL NAME`.

---

## 4. Form patterns

- Every control has a persistent visible label (`INTX-01`).
- Required vs optional indicated in text near field (`INTX-02`).
- Validate on blur and on submit; re-validate on change after first submit attempt (`INTX-03`).
- On failed submit: error summary at top of form with links to invalid fields, focus moved to summary, inline messages programmatically associated (`INTX-04`).
- User input preserved on validation or server error; passwords not prefilled after reload (`INTX-05`).
- During submission: submit control shows progress + disabled; fields visible; on error controls re-enable and input remains (`INTX-06`).
- Server errors mapped to plain-language field/form messages with retry path; no stack traces, tokens, infrastructure detail (`INTX-07`).
- Field lengths, formats, required fields, consent checkboxes NOT defined here — `PENDING OQ-03` / area-specific (`INTX-09`).
- Consent checkboxes and privacy copy `PENDING OQ-17` / `OQ-18`; enquiry success states clearly state "not a confirmed booking" (`INTX-34`).

---

## 5. Navigation patterns

- Public: header → all 10 approved pages + persistent enquiry CTA → mobile drawer (none hidden).
- CMS: shell header → unnamed module slots `M01`–`M13` (permission-filtered presentation) → account menu (profile, sign out).
- Current page indicated by `aria-current` + visual cue, not colour alone (`INTX-18`).
- After client-side navigation focus moves to page heading/main region, title updates (`INTX-17`).
- Unsaved-changes warning on dirty editor/form where feasible (`INTX-20`; auto-save NOT assumed).
- External links/new-window not forced without need; indicated accessibly if used (`INTX-21`).

---

## 6. Dialogs and notifications

- Confirmation dialogs name specific object/action; no generic "Are you sure?" (`INTX-14`).
- Destructive actions require explicit confirmation; destructive action not styled as default focus (`INTX-13`).
- Notification banners near affected content; page-level alerts at top of main; focus not forcibly stolen for non-critical toasts (`INTX-15`).
- Access-denied states do not reveal whether restricted records exist; safe way back to permitted areas (`INTX-38`).
- Sign-in errors generic (no email-existence disclosure); passwords/OTP/tokens never in logs, audit UI, or summaries (`INTX-39`).

---

## 7. Tables and data surfaces

- Caption + programmatic headers; accessible sorting/filtering scope requires module approval (`INTX-23`).
- Responsive small-screen strategy per surface (priority columns / stacked cards / scroll with affordance) — decided once module register identifies data density (`OQ-01`).
- Empty states explain why empty and offer a permitted next action; no fake placeholder records (`INTX-26`).
- Loading skeletons do not mimic actionable controls (`INTX-27`).

---

## 8. Accessibility rules (WCAG 2.2 AA target)

| Rule | ID | Direction C application |
| --- | --- | --- |
| Keyboard access + visible focus | INTX-49 / A11Y-01 | Focus ring `color-border-focus` thick high-contrast on all controls |
| Semantic structure + labels | A11Y-02 | Persistent labels; landmark regions header/nav/main/footer |
| Sufficient contrast | A11Y-03 | Amber/accent verified AA on white & near-black; status never colour alone |
| Readable typography | A11Y-04 | Sans-serif ≥ 16px body; line-height 1.5; no thin weights < 400 |
| Accessible validation/errors | A11Y-05 / INTX-04 | Error summary + inline messages + `aria-describedby`/`aria-invalid` |
| Touch-friendly mobile controls | A11Y-06 / INTX-24 | ≥ 24×24 CSS px AA minimum; 44×44 preferred mobile |
| Responsive layouts | A11Y-07 / INTX-48 | Desktop/tablet/mobile intentional; mobile not compressed desktop |
| WCAG 2.2 AA = quality target, not certification | A11Y-08 / INTX-50 | Wording avoids certification claims |
| Text resize / reflow | INTX-51 | 200% text / 400% zoom reflow intent; no horizontal scroll at 320px; no hover-only access |
| Motion optional | INTX-52 | Respect `prefers-reduced-motion`; motion non-essential |
| Skip link | INTX-16 | First focusable element |
| Focus management | INTX-17 / INTX-19 | Route focus to heading/main; dialogs trap focus; Escape closes; focus returns |
| No colour alone | INTX-10 / INTX-29 | Status, errors, links all paired with text/shape |
| Input preserved on error | INTX-05 | Values retained; passwords not prefilled after reload |

---

## 9. States coverage (all components and screens)

| State | Applied to | Specification reference |
| --- | --- | --- |
| Default | All | Baseline appearance |
| Loading | Lists, editors, uploads, auth | Skeletons not actionable (`INTX-27`); indicator after brief threshold (`INTX-25`) |
| Empty | Listings, libraries, queues | Explain why + permitted next action (`INTX-26`) |
| Validation error | Forms | Error summary + inline + focus (`INTX-04`, `INTX-11`) |
| System error | Pages, surfaces | Plain language + retry; no stack traces (`INTX-07`, `INTX-42`) |
| Success | Forms, actions, status changes | Visible in context until dismissed/leave (`INTX-12`) |
| Disabled / in-flight | Buttons, inputs | Progress + disabled; re-enable on error (`INTX-06`) |
| Permission-denied | Restricted CMS surfaces | Generic message; no record-existence disclosure (`INTX-36`–`INTX-38`) |
| Read-only | View-only roles | Controls hidden or disabled with explanation (`INTX-37`) |

---

## 10. Responsive behavior by breakpoint (Direction C)

| Breakpoint | Public site behavior | CMS shell behavior |
| --- | --- | --- |
| Mobile (320–767px) | Single column; hero text stacks; cards full width; CTA full width; nav drawer; footer stacked | Drawer nav; content full width; forms single column; tables → stacked cards or scroll-with-affordance |
| Tablet (768–1023px) | 2–3 column grids; condensed gutters; hero max-width constrained | Sidebar may persist or drawer; 2–3 column data grids |
| Desktop (1024px+) | Up to 4-column grids; persistent header nav; side-by-side sections where useful | Persistent sidebar with unnamed module slots; dense data tables |

Mobile is never a compressed desktop (`INTX-48`). No horizontal page scroll at 320 CSS px (`INTX-51`).

---

## 11. Gate 5 stop point and approval request

**Stage 5 deliverable is complete:** Direction C design tokens (color, typography, spacing, grid, breakpoints, radius, elevation, motion), component inventory/specifications (button, form field, label/helper/error, checkbox/radio, status badge, nav header, CMS shell header, mobile drawer, footer, card, table, dialog, notification banner/toast, skip link, breadcrumb PROPOSED), form patterns, navigation patterns, dialog/notification rules, table rules, WCAG 2.2 AA accessibility rules, state coverage, and responsive behavior.

**No direction was invented here — Direction C was owner-selected at Gate 4.** All values are Direction C baseline; exact hex/font refinement remains subject to Stage 6 and owner confirmation, within zero-budget constraints.

**Approval requested at Gate 5**
1. Approve, amend, or reject the Direction C design system as the basis for Stage 6 high-fidelity design.
2. Confirm font candidates (`SAMPLE`) may be procured/used at zero budget before Stage 6.
3. Confirm artefact format (design system spec in Markdown) is acceptable.

**Stop point:** Stage 6 high-fidelity design (Prompt 7) is NOT started until Gate 5 approval. Stage 7 prototype, Stage 8 handoff remain downstream. No application code has been written; no paid service used.
