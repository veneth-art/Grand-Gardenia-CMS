# Phase 03 — Stage 6 High-Fidelity Design: Public Website (Part 1)

**Document ID:** GG-P03-HIFI-001  
**Status:** DRAFT FOR OWNER REVIEW — Gate 6 input (NOT APPROVED)  
**Date:** 2026-12-17  
**Phase / Stage:** Phase 03 — UI/UX Design / Stage 6 — High-Fidelity Design  
**Task:** Prompt 7 — high-fidelity screens for approved public pages, critical states, responsive layouts, interaction/permission/validation/content annotations  
**Design system applied:** Direction C — Modern Minimal (`P03-50_DESIGN_SYSTEM.md`, Gate 5 approved)  
**Companions:** `P03-30_WIREFRAMES_PUBLIC.md`, `P03-32_STAGE3_WIREFRAME_TRACEABILITY.md`, `P03-50_DESIGN_SYSTEM.md`  
**Authorization:** Owner approved Gate 5. Continuing design documentation only. No application code, no paid service, no account creation, no database creation, no deployment. No hotel facts invented; every placeholder is `SAMPLE` or `CONTENT PENDING`.

---

## 1. Conventions

- **Hi-fi means visual specifics now defined:** exact Direction C tokens (color, typography, spacing, radius, border) from `P03-50` are applied; layouts are concrete; states are fully specified.
- **Still not code:** ASCII annotated screens remain the zero-budget artefact format (`OQ-12`). Implementation occurs in a later development stage with separate authorization.
- **Still no invented facts:** `SAMPLE` / `CONTENT PENDING` labels throughout; no real hotel names, prices, contact details, reviews, or role names.
- **Annotations:** interactions, permissions (`PENDING OQ-02`), validation (`PENDING OQ-03`), consent (`PENDING OQ-17`/`OQ-18`), content source (`PENDING OQ-10`), map provider (`PENDING OQ-19`/`OQ-20`).

### 1.1 Direction C token recap (applied in this document)

| Category | Applied value |
| --- | --- |
| Color bg body / shell | White / very light grey (CMS only) |
| Color surface | White cards, 1px hairline `color-border` |
| Color text primary | Near-black (#111827 family) |
| Color text secondary | Grey (#4B5563 family) |
| Color accent | Amber/orange (#D97706 family) — CTAs, active, focus |
| Typography | Sans-serif only; 16px body; 20px section headings; 24px h1; line-height 1.5; font-weight 400/700 |
| Spacing | Tight 4–8px grid; `space-4` (16px) card padding |
| Radius | `radius-tight` (4px) or square |
| Elevation | None; borders + whitespace only |
| Focus ring | Amber thick high-contrast ring |

---

## 2. SHELL — global public header / footer (hi-fi)

### 2.1 Desktop header

```text
+----------------------------------------------------------------------------------------------+
| [ MARK: bold sans wordmark "SAMPLE" ]   Rooms   Dining   Events   Gallery   Offers   About   |
|                                     Reviews  Contact                                            |
|                                                              [ Submit an enquiry ]            |
+----------------------------------------------------------------------------------------------+
| SKIP TO MAIN CONTENT (visually hidden until focused)                                          |
+----------------------------------------------------------------------------------------------+
| MAIN CONTENT (page-specific)                                                                  |
+----------------------------------------------------------------------------------------------+
| FOOTER                                                                                       |
| [ Pages: Home About Rooms Dining Events Gallery Offers Contact Booking Reviews ]            |
| Address: SAMPLE      Phone: SAMPLE      Email: SAMPLE      Social: SAMPLE                    |
| Privacy  Terms  Consent/Accessibility info (placement PENDING OQ-17)                          |
| (c) SAMPLE YEAR SAMPLE HOTEL NAME                                                             |
+----------------------------------------------------------------------------------------------+
```

**Visual specifics:** header `color-surface` white with 1px `color-border` bottom; nav links `color-text-secondary`, hover `color-text-primary`; current page `aria-current` + amber underline; `[ Submit an enquiry ]` primary CTA — amber fill (`color-accent`), white text, `radius-tight`; skip link hidden until focused with `color-border-focus` ring.

### 2.2 Mobile header + drawer (open)

```text
+--------------------------------------+
| [ MARK SAMPLE ]                 [=]  |
+--------------------------------------+
| DRAWER (open, focus trapped)         |
| Home                                 |
| About                                |
| Rooms                                |
| Dining                               |
| Events                               |
| Gallery                              |
| Offers                               |
| Contact                              |
| Reviews                              |
| [ Submit an enquiry ]                |
+--------------------------------------+
```

Drawer backdrop inert, scroll locked; Escape closes; focus returns to trigger; trigger accessible name "Menu", expanded state communicated.

---

## 3. PUB-01 Home (hi-fi)

```text
+----------------------------------------------------------------------------------------------+
| GLOBAL HEADER (as §2)                                                                         |
+----------------------------------------------------------------------------------------------+
| SKIP TO MAIN CONTENT                                                                           |
+----------------------------------------------------------------------------------------------+
| MAIN                                                                                          |
|   HERO (full width, color-bg-body white)                                                      |
|   ( HERO MEDIA PLACEHOLDER - owner-approved image, bold crop )                               |
|                                                                                              |
|   SAMPLE HEADLINE — h1, 24px, font-weight 700, line-height 1.25                              |
|   SAMPLE supporting sentence — 16px, color-text-secondary                                     |
|                                                                                              |
|   [ Explore Rooms ]        [ Submit an enquiry ]                                             |
|   ( secondary outline  |  primary amber fill )                                               |
|                                                                                              |
|   HIGHLIGHTS — 4 cards, space-4 gap, radius-tight, hairline border                           |
|   +----------------+  +----------------+  +----------------+  +----------------+              |
|   | ( IMAGE )      |  | ( IMAGE )      |  | ( IMAGE )      |  | ( IMAGE )      |              |
|   | SAMPLE Rooms   |  | SAMPLE Dining  |  | SAMPLE Events  |  | SAMPLE Offers  |              |
|   | [ View ]       |  | [ View ]       |  | [ View ]       |  | [ View ]       |              |
|   +----------------+  +----------------+  +----------------+  +----------------+              |
|                                                                                              |
|   ENQUIRY CALLOUT — amber tint band (color-status-bg light), full width                       |
|   "SAMPLE: Send us a booking enquiry. This is a request, not a confirmed booking."            |
|   [ Submit an enquiry ]                                                                       |
|                                                                                              |
|   LOCATION / CONTACT SUMMARY — map only if integration approved (PENDING OQ-19/OQ-20)        |
|   Address: SAMPLE   [ Map placeholder - provider PENDING ]   --> PUB-08 Contact               |
+----------------------------------------------------------------------------------------------+
| GLOBAL FOOTER (as §2)                                                                         |
+----------------------------------------------------------------------------------------------+
```

**Responsive:** tablet — hero max-width constrained, highlights 2 per row; mobile — hero text stacks, image scales, highlights single column, CTA buttons full width.

**Annotations:** content `CONTENT PENDING OQ-10`; map `PENDING OQ-19`/`OQ-20`; no payment UI; enquiry-only CTA wording (`INTX-34`).

---

## 4. PUB-02 About (hi-fi)

```text
+----------------------------------------------------------------------------------------------+
| GLOBAL HEADER                                                                                 |
+----------------------------------------------------------------------------------------------+
| SKIP TO MAIN CONTENT                                                                           |
+----------------------------------------------------------------------------------------------+
| MAIN                                                                                          |
|   PAGE TITLE: About — h1, 24px, font-weight 700                                               |
|   SAMPLE introduction paragraph — 16px, color-text-primary, line-height 1.5                   |
|   ( owner-approved copy required; CONTENT PENDING OQ-10 )                                    |
|                                                                                              |
|   +----------------------------------+  +--------------------------------------------------+ |
|   | ( IMAGE PLACEHOLDER )            |   | SAMPLE STORY / EXPERIENCE CONTENT              | |
|   | radius-tight, hairline border    |   | Owner-approved copy required                   | |
|   +----------------------------------+  +--------------------------------------------------+ |
|                                                                                              |
|   MEDIA STRIP (optional) — 3 images, hairline borders                                        |
|   [ ( Image ) ]  [ ( Image ) ]  [ ( Image ) ]                                                |
|                                                                                              |
|   CTA ROW: [ Contact us ] --> PUB-08    [ Submit an enquiry ] --> PUB-09                     |
|   ( secondary outline  |  primary amber fill )                                              |
+----------------------------------------------------------------------------------------------+
| GLOBAL FOOTER                                                                                 |
+----------------------------------------------------------------------------------------------+
```

**Responsive:** tablet — two-column intro collapses to stacked image above text; media strip 2 per row. Mobile — single column, CTA buttons full width, media strip horizontal scroll with labels.

**Annotations:** no reviews or awards invented; content `CONTENT PENDING OQ-10`; image alt text required in implementation.

---

## 5. PUB-03 Rooms (hi-fi)

```text
+----------------------------------------------------------------------------------------------+
| GLOBAL HEADER                                                                                 |
+----------------------------------------------------------------------------------------------+
| SKIP TO MAIN CONTENT                                                                           |
+----------------------------------------------------------------------------------------------+
| MAIN                                                                                          |
|   PAGE TITLE: Rooms — h1                                                                        |
|   SAMPLE introduction — CONTENT PENDING OQ-10                                                 |
|                                                                                              |
|   ROOM / SUITE LIST — cards 2 per row desktop/tablet, 1 per row mobile                        |
|   +----------------------------------+  +----------------------------------+                |
|   | ( IMAGE PLACEHOLDER )            |  | ( IMAGE PLACEHOLDER )            |                |
|   | SAMPLE ROOM NAME                 |  | SAMPLE ROOM NAME                 |                |
|   | SAMPLE short description         |  | SAMPLE short description         |                |
|   | SAMPLE occupancy / price basis   |  | SAMPLE occupancy / price basis   |                |
|   | INR where shown (LOC-02)         |  | INR where shown (LOC-02)         |                |
|   | [ View details ] (PVD-01 PROPOSED)| | [ View details ] (PVD-01 PROPOSED)|                |
|   +----------------------------------+  +----------------------------------+                |
|                                                                                              |
|   [ Enquire about a stay ] --> PUB-09  (primary amber CTA, full width mobile)                |
+----------------------------------------------------------------------------------------------+
| GLOBAL FOOTER                                                                                 |
+----------------------------------------------------------------------------------------------+
```

**States:** default; empty room list ("SAMPLE: room information is being updated" — owner-approved wording); loading skeleton (non-actionable); load error with retry.

**Annotations:** all room data `CONTENT PENDING OQ-10`; detail view PVD-01 pending `OQ-13` (fallback: in-page section); no payment or availability-guarantee CTA (`INTX-34`).

---

## 6. PUB-04 Dining (hi-fi)

```text
+----------------------------------------------------------------------------------------------+
| GLOBAL HEADER                                                                                 |
+----------------------------------------------------------------------------------------------+
| SKIP TO MAIN CONTENT                                                                           |
+----------------------------------------------------------------------------------------------+
| MAIN                                                                                          |
|   PAGE TITLE: Dining — h1                                                                      |
|   SAMPLE introduction — CONTENT PENDING OQ-10                                                 |
|                                                                                              |
|   VENUE LIST                                                                                  |
|   +----------------------------------+  +----------------------------------+                |
|   | ( IMAGE PLACEHOLDER )            |  | ( IMAGE PLACEHOLDER )            |                |
|   | SAMPLE VENUE NAME                |  | SAMPLE VENUE NAME                |                |
|   | SAMPLE cuisine / hours           |  | SAMPLE cuisine / hours           |                |
|   | [ View venue ] (PVD-02 PROPOSED) |  | [ View venue ] (PVD-02 PROPOSED) |                |
|   +----------------------------------+  +----------------------------------+                |
|                                                                                              |
|   CTA ROW: [ Contact us ] --> PUB-08    (enquiry routing PENDING OQ-15)                      |
+----------------------------------------------------------------------------------------------+
| GLOBAL FOOTER                                                                                 |
+----------------------------------------------------------------------------------------------+
```

**Responsive:** tablet — 2-column venue cards, intro max-width constrained; mobile — stacked cards, hours wrap, full-width link.

**Annotations:** venue names/hours/menus `CONTENT PENDING OQ-10`; no table-booking capability implied; enquiry route `PENDING OQ-15`; PVD-02 pending `OQ-13`.

---

**End of Part 1.** Continuing with Part 2 (PUB-05 through PUB-10, detail template, critical states) in the next message — confirm to proceed.
