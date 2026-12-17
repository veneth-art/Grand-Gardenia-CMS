# Phase 03 — Stage 6 High-Fidelity Design: Public Website (Part 2)

**Document ID:** GG-P03-HIFI-002  
**Status:** DRAFT FOR OWNER REVIEW — Gate 6 input (NOT APPROVED)  
**Date:** 2026-12-17  
**Phase / Stage:** Phase 03 — UI/UX Design / Stage 6 — High-Fidelity Design  
**Task:** Prompt 7 — high-fidelity screens (Part 2: PUB-05..PUB-10, detail template, critical states)  
**Design system applied:** Direction C — Modern Minimal (`P03-50_DESIGN_SYSTEM.md`)  
**Companion:** `P03-60_HIGH_FIDELITY_PUBLIC_PART1.md`, `P03-30_WIREFRAMES_PUBLIC.md`

---

## 7. PUB-05 Events (hi-fi)

```text
+----------------------------------------------------------------------------------------------+
| GLOBAL HEADER                                                                                 |
+----------------------------------------------------------------------------------------------+
| SKIP TO MAIN CONTENT                                                                           |
+----------------------------------------------------------------------------------------------+
| MAIN                                                                                          |
|   PAGE TITLE: Events — h1                                                                     |
|   SAMPLE introduction — CONTENT PENDING OQ-10                                                 |
|                                                                                              |
|   EVENT SPACES / TYPES — cards                                                               |
|   +----------------------------------+  +----------------------------------+                |
|   | ( IMAGE PLACEHOLDER )            |  | ( IMAGE PLACEHOLDER )            |                |
|   | SAMPLE EVENT TYPE / SPACE        |  | SAMPLE EVENT TYPE / SPACE        |                |
|   | SAMPLE capacity / description    |  | SAMPLE capacity / description    |                |
|   | [ View details ] (PVD-03 PROPOSED)| | [ View details ] (PVD-03 PROPOSED)|                |
|   +----------------------------------+  +----------------------------------+                |
|                                                                                              |
|   ENQUIRY CTA — amber tint band, full width                                                  |
|   "SAMPLE: Tell us about your event and we will respond to your enquiry."                     |
|   [ Plan your event ] --> route PENDING OQ-15 (Booking or Contact, not assumed)              |
+----------------------------------------------------------------------------------------------+
| GLOBAL FOOTER                                                                                 |
+----------------------------------------------------------------------------------------------+
```

**Responsive:** tablet — cards 2 per row, CTA banner full width; mobile — stacked cards, CTA full width; no capacity table forced horizontally.

**Annotations:** event capacity/packages/policies `CONTENT PENDING OQ-10`; no online event booking or payment (`BOOK-09` out of scope); enquiry route `PENDING OQ-15`; PVD-03 pending `OQ-13`.

---

## 8. PUB-06 Gallery (hi-fi)

```text
+----------------------------------------------------------------------------------------------+
| GLOBAL HEADER                                                                                 |
+----------------------------------------------------------------------------------------------+
| SKIP TO MAIN CONTENT                                                                           |
+----------------------------------------------------------------------------------------------+
| MAIN                                                                                          |
|   PAGE TITLE: Gallery — h1                                                                    |
|   SAMPLE introduction — CONTENT PENDING OQ-10                                                 |
|                                                                                              |
|   ALBUM GRID — 3 per row desktop, 2 tablet, 1-2 mobile                                        |
|   +-------------+  +-------------+  +-------------+                                           |
|   | ( IMAGE )   |  | ( IMAGE )   |  | ( IMAGE )   |                                           |
|   | SAMPLE ALBUM|  | SAMPLE ALBUM|  | SAMPLE ALBUM|                                           |
|   | [ Open ]    |  | [ Open ]    |  | [ Open ]    |                                           |
|   +-------------+  +-------------+  +-------------+                                           |
|                                                                                              |
|   MEDIA VIEWER (lightbox) — opened state                                                      |
|   +---------------------------------------------------------------------------------------+ |
|   | [X Close]   ( LARGE IMAGE PLACEHOLDER )                                                | |
|   | SAMPLE caption / alt text                                                             | |
|   | [ < Previous ]                                            [ Next > ]                 | |
|   +---------------------------------------------------------------------------------------+ |
+----------------------------------------------------------------------------------------------+
| GLOBAL FOOTER                                                                                 |
+----------------------------------------------------------------------------------------------+
```

**Responsive:** tablet — album grid 2–3 per row, lightbox keyboard-reachable; mobile — albums 1–2 per row, lightbox full-screen with close/previous/next controls; swipe optional, not sole method.

**Annotations:** media rights `CONTENT PENDING OQ-10`; storage limits `PENDING OQ-25`; album detail PVD-04 pending `OQ-13` (fallback: inline expand); lightbox focus trap + Escape + return focus (`INTX-19`); alt text required.

---

## 9. PUB-07 Offers (hi-fi)

```text
+----------------------------------------------------------------------------------------------+
| GLOBAL HEADER                                                                                 |
+----------------------------------------------------------------------------------------------+
| SKIP TO MAIN CONTENT                                                                           |
+----------------------------------------------------------------------------------------------+
| MAIN                                                                                          |
|   PAGE TITLE: Offers — h1                                                                     |
|   SAMPLE introduction — CONTENT PENDING OQ-10                                                 |
|                                                                                              |
|   OFFER LIST — cards                                                                          |
|   +----------------------------------+  +----------------------------------+                |
|   | ( IMAGE PLACEHOLDER )            |  | ( IMAGE PLACEHOLDER )            |                |
|   | SAMPLE OFFER TITLE               |  | SAMPLE OFFER TITLE               |                |
|   | SAMPLE validity / price basis    |  | SAMPLE validity / price basis    |                |
|   | SAMPLE terms summary             |  | SAMPLE terms summary             |                |
|   | INR where shown (LOC-02)         |  | INR where shown (LOC-02)         |                |
|   | [ View offer ] (PVD-05 PROPOSED) |  | [ View offer ] (PVD-05 PROPOSED) |                |
|   | [ Enquire about this offer ]     |  | [ Enquire about this offer ]     |                |
|   +----------------------------------+  +----------------------------------+                |
|                                                                                              |
|   NOTE — all offers are enquiries; no online purchase or payment.                             |
+----------------------------------------------------------------------------------------------+
| GLOBAL FOOTER                                                                                 |
+----------------------------------------------------------------------------------------------+
```

**Responsive:** tablet — offer cards 2 per row, terms summary clamped with "read more" if approved; mobile — cards stacked, validity/price wrap, buttons full width.

**States:** default; empty offers; loading; error; expired offers hidden or labelled `PENDING OQ-05`.

**Annotations:** prices/validity/terms `CONTENT PENDING OQ-10`; INR currency (`LOC-02`); no payment or discount code redemption; all offers enquiries only (`BOOK-01`, `BOOK-02`, `INTX-34`); PVD-05 pending `OQ-13`.

---

## 10. PUB-08 Contact (hi-fi)

```text
+----------------------------------------------------------------------------------------------+
| GLOBAL HEADER                                                                                 |
+----------------------------------------------------------------------------------------------+
| SKIP TO MAIN CONTENT                                                                           |
+----------------------------------------------------------------------------------------------+
| MAIN                                                                                          |
|   PAGE TITLE: Contact — h1                                                                    |
|   SAMPLE introduction — CONTENT PENDING OQ-10                                                 |
|                                                                                              |
|   +--------------------------------------+  +---------------------------------------------+ |
|   | CONTACT DETAILS                      |  | MAP PLACEHOLDER                             | |
|   | Address: SAMPLE                      |  | ( provider PENDING OQ-19 / scope OQ-20 )   | |
|   | Phone: SAMPLE                        |  | If unavailable: show address + directions   | |
|   | Email: SAMPLE                        |  | link                                        | |
|   | Social: SAMPLE                       |  |                                             | |
|   +--------------------------------------+  +---------------------------------------------+ |
|                                                                                              |
|   CONTACT / ENQUIRY FORM AREA (scope PENDING OQ-15)                                          |
|   If approved:                                                                               |
|   [ Name ]  [ Email ]  [ Phone ]  [ Message ]                                                |
|   [ Send message ]                                                                           |
|   Else: "SAMPLE: Use the booking enquiry form" [ Submit an enquiry ] --> PUB-09              |
+----------------------------------------------------------------------------------------------+
| GLOBAL FOOTER                                                                                 |
+----------------------------------------------------------------------------------------------+
```

**Responsive:** tablet — contact details beside map, form below full width; mobile — details stacked, map below address (or address + link if embed unavailable), form fields full width.

**States:** default; map loading/unavailable; form validation/error/success only if form approved (`OQ-15`); empty contact details placeholder.

**Annotations:** contact facts `CONTENT PENDING OQ-10`; no response-time promises unless approved; form fields labels visible (`INTX-01`); consent placement `PENDING OQ-17`/`OQ-18`.

---

## 11. PUB-09 Booking enquiry (hi-fi)

```text
+----------------------------------------------------------------------------------------------+
| GLOBAL HEADER                                                                                 |
+----------------------------------------------------------------------------------------------+
| SKIP TO MAIN CONTENT                                                                           |
+----------------------------------------------------------------------------------------------+
| MAIN                                                                                          |
|   PAGE TITLE: Booking enquiry — h1                                                            |
|                                                                                              |
|   +---------------------------------------------------------------------------------------+ |
|   | ! IMPORTANT: This is an enquiry, not a confirmed booking. No payment is taken online. | |
|   +---------------------------------------------------------------------------------------+ |
|                                                                                              |
|   FORM — fields PENDING OQ-03 (generic placeholders only)                                    |
|   [ Name ................ ]        [ Email ............... ]                                  |
|   [ Phone ............... ]        [ Preferred dates ..... ]                                  |
|   [ Guests .............. ]        [ Room interest ....... ]                                  |
|   [ Message / requirements ........................................................ ]          |
|                                                                                              |
|   Consent / privacy area (PENDING OQ-17, OQ-18)                                              |
|   [ ] I agree to the privacy notice (SAMPLE wording; not approved)                            |
|                                                                                              |
|   [ Submit enquiry ] — primary amber CTA                                                     |
|                                                                                              |
|   "We will respond to your enquiry. Submitting does not confirm a booking."                   |
+----------------------------------------------------------------------------------------------+
| GLOBAL FOOTER                                                                                 |
+----------------------------------------------------------------------------------------------+
```

**Responsive:** tablet — two-column field pairs where space allows; labels above fields; mobile — single column, full-width controls, native date pickers where available, submit visible after last field.

**States:** default; validation error (inline + summary); submitting/disabled; server/network error; success → §12.

**Annotations:** fields/required rules `PENDING OQ-03`; consent wording `PENDING OQ-17`/`OQ-18`; messages/templates `PENDING OQ-04`; no payment fields (`BOOK-09` out); no availability guarantee (`INTX-34`); input preserved on error (`INTX-05`); error summary + inline + focus (`INTX-04`).

---

## 12. PUB-10 Reviews (hi-fi)

```text
+----------------------------------------------------------------------------------------------+
| GLOBAL HEADER                                                                                 |
+----------------------------------------------------------------------------------------------+
| SKIP TO MAIN CONTENT                                                                           |
+----------------------------------------------------------------------------------------------+
| MAIN                                                                                          |
|   PAGE TITLE: Reviews — h1                                                                    |
|   SAMPLE introduction — CONTENT PENDING OQ-10                                                 |
|                                                                                              |
|   REVIEW LIST — source PENDING OQ-14                                                          |
|   +-----------------------------------------------------------------------------------+     |
|   | "SAMPLE REVIEW TEXT"                                             - SAMPLE NAME     |     |
|   | SAMPLE date / source attribution (only if approved)                               |     |
|   +-----------------------------------------------------------------------------------+     |
|   +-----------------------------------------------------------------------------------+     |
|   | "SAMPLE REVIEW TEXT"                                             - SAMPLE NAME     |     |
|   +-----------------------------------------------------------------------------------+     |
|                                                                                              |
|   SOURCE / ATTRIBUTION NOTE (only if approved)                                                |
+----------------------------------------------------------------------------------------------+
| GLOBAL FOOTER                                                                                 |
+----------------------------------------------------------------------------------------------+
```

**Responsive:** tablet — review cards full width, readable line length, attribution aligned; mobile — stacked cards, no horizontal scroll, long reviews wrap.

**States:** default; empty reviews; loading; error; source unavailable.

**Annotations:** reviews/names/ratings/dates `CONTENT PENDING OQ-10`; source `PENDING OQ-14`; no visitor review submission or moderation UI assumed.

---

## 13. Proposed detail-view template (PVD-01..05, pending OQ-13)

```text
+----------------------------------------------------------------------------------------------+
| GLOBAL HEADER                                                                                 |
+----------------------------------------------------------------------------------------------+
| SKIP TO MAIN CONTENT                                                                           |
+----------------------------------------------------------------------------------------------+
| MAIN                                                                                          |
|   Home > Rooms > SAMPLE DETAIL NAME      (breadcrumb PROPOSED)                               |
|   PAGE TITLE: SAMPLE DETAIL NAME — h1                                                           |
|                                                                                              |
|   +----------------------------------+  +--------------------------------------------------+ |
|   | ( PRIMARY IMAGE )                |   | SAMPLE summary / key facts                      | |
|   | [ thumbnail ] [ thumbnail ]      |   | (fields depend on content type - OQ-10)         | |
|   +----------------------------------+  +--------------------------------------------------+ |
|                                                                                              |
|   SAMPLE DETAIL CONTENT — description, features, terms (owner-approved content required)     |
|                                                                                              |
|   CTA: [ Submit an enquiry ] --> PUB-09    [ Back to parent page ]                            |
+----------------------------------------------------------------------------------------------+
| GLOBAL FOOTER                                                                                 |
+----------------------------------------------------------------------------------------------+
```

**Responsive:** tablet — two columns collapse to stacked media then content; mobile — single column, media first, facts wrapped, CTA full width.

**States:** default; loading; not found; error; missing media fallback.

**Annotations:** applies only if `OQ-13` approved; otherwise content becomes sections inside parent page. Not a new top-level page (`PAGE-11`).

---

## 14. Critical state wireframes (public, hi-fi)

### 14.1 PUB-09 validation error

```text
+----------------------------------------------------------------------------------------------+
| GLOBAL HEADER                                                                                 |
+----------------------------------------------------------------------------------------------+
| PAGE TITLE: Booking enquiry                                                                   |
+----------------------------------------------------------------------------------------------+
| +------------------------------------------------------------------------------------------+ |
| | ERROR SUMMARY                                                                             | |
| | Please correct the following:                                                             | |
| |  - Enter your name                                                                         | |
| |  - Enter a valid email address                                                            | |
| +------------------------------------------------------------------------------------------+ |
| [ Name ................ ]  <-- "Enter your name"                                             |
| [ Email ............... ]  <-- "Enter a valid email address"                                 |
| ... entered values preserved ...                                                              |
| [ Submit enquiry ]                                                                            |
+----------------------------------------------------------------------------------------------+
```

### 14.2 PUB-09 success (enquiry received, not confirmed booking)

```text
+----------------------------------------------------------------------------------------------+
| GLOBAL HEADER                                                                                 |
+----------------------------------------------------------------------------------------------+
| PAGE TITLE: Enquiry received                                                                  |
+----------------------------------------------------------------------------------------------+
| +------------------------------------------------------------------------------------------+ |
| | ENQUIRY RECEIVED                                                                          | |
| | Reference: SAMPLE-REF-0001 (format pending architecture)                                   | |
| |                                                                                            | |
| | This is NOT a confirmed booking. No payment has been taken.                               | |
| | A member of staff will review your enquiry.                                               | |
| +------------------------------------------------------------------------------------------+ |
| [ Back to Home ]   [ Submit another enquiry ]                                                 |
+----------------------------------------------------------------------------------------------+
| GLOBAL FOOTER                                                                                 |
+----------------------------------------------------------------------------------------------+
```

### 14.3 Listing page empty state (Rooms, Offers, Gallery, Reviews)

```text
+----------------------------------------------------------------------------------------------+
| GLOBAL HEADER                                                                                 |
+----------------------------------------------------------------------------------------------+
| PAGE TITLE                                                                                    |
+----------------------------------------------------------------------------------------------+
|                                                                                              |
|              SAMPLE: No items are available right now.                                        |
|              (Owner-approved wording required; no fake items shown.)                           |
|                                                                                              |
+----------------------------------------------------------------------------------------------+
| GLOBAL FOOTER                                                                                 |
+----------------------------------------------------------------------------------------------+
```

### 14.4 Contact map — integration unavailable

```text
+----------------------------------------------+
| MAP UNAVAILABLE                              |
| SAMPLE: We could not load the map.           |
| Address: SAMPLE                              |
| [ Open directions in maps ]                  |
+----------------------------------------------+
```

### 14.5 Generic not-found / error state

```text
+----------------------------------------------------------------------------------------------+
| GLOBAL HEADER                                                                                 |
+----------------------------------------------------------------------------------------------+
| PAGE TITLE: Page not found                                                                    |
| The page you requested is unavailable.                                                        |
| [ Return to Home ]                                                                            |
+----------------------------------------------------------------------------------------------+
| GLOBAL FOOTER                                                                                 |
+----------------------------------------------------------------------------------------------+
```

---

**End of Part 2.** Next: CMS hi-fi screens (CMS-A01..A06, CMS shell, CMS functional surfaces). Confirm to proceed.
