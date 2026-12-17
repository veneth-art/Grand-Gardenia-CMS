# Phase 03 — Stage 3 Low-Fidelity Wireframes: Public Website

**Document ID:** GG-P03-WF-PUB-001  
**Status:** DRAFT FOR OWNER REVIEW — Gate 3 input (NOT APPROVED)  
**Date:** 2026-12-16  
**Phase / Stage:** Phase 03 — UI/UX Design / Stage 3 — Wireframes  
**Task:** Prompt 4 — low-fidelity wireframes for approved public pages, with responsive behaviour and required states  
**Authorization:** The project owner instructed "next continue" after the Stage 2 Gate 2 package. This is recorded as approval to proceed to Stage 3 wireframing on the Stage 1–2 deliverables as drafted, with all unresolved items still open. Stages 4–8 (visual directions onward) remain NOT authorized until Gate 3 approval.

**Artefact format note (PROPOSED, `OQ-12` still open):** No design tool or paid service has been approved, and coding is not authorized. These wireframes are therefore delivered as **ASCII low-fidelity layouts inside Markdown**, with annotations. This is a documentation artefact, not application code. If the owner requires another medium (image wireframes or a free tool), this document must be re-issued in that medium before Gate 3.

**Content rule:** every placeholder is labelled `SAMPLE` or `CONTENT PENDING`. No hotel facts, room names, prices, policies, contact details, or reviews are invented. Sample content exists only to show layout behaviour.

---

## 1. Conventions and legend

| Element | Meaning |
| --- | --- |
| `+---+` and `\|` (pipe) | Container boundaries and regions |
| `[ Button ]` | Action control |
| `( Image )` | Media placeholder; alt text required in implementation |
| `[____]` / `[ Field ]` | Form input placeholder (field definitions pending per area) |
| `[x]` / `[ ]` | Checkbox states |
| `(o)` / `( )` | Radio selection |
| `[=]` | Menu trigger (accessible name required) |
| `v` | Dropdown/accordion indicator |
| `SAMPLE` | Placeholder content, never approved hotel fact |
| `PENDING OQ-xx` | Depends on an open owner decision |
| `-->` | Navigation path in annotations |

**Low-fidelity scope:** layout, hierarchy, grouping, states, and responsive intent only. No final typography, colour, imagery, iconography, spacing tokens, or component styling is defined here; those belong to Stage 4/5.

---

## 2. Global public shell (SHELL)

### 2.1 Desktop wireframe

```text
+----------------------------------------------------------------------------------------------+
| [ LOGO SAMPLE ]        Rooms   Dining   Events   Gallery   Offers      About  Reviews  Contact |
|                                                              [ Booking enquiry ]              |
+----------------------------------------------------------------------------------------------+
| SKIP LINK (visually hidden until focused)                                                     |
+----------------------------------------------------------------------------------------------+
| MAIN CONTENT REGION (page-specific)                                                           |
|                                                                                              |
|                                                                                              |
+----------------------------------------------------------------------------------------------+
| FOOTER                                                                                        |
| Pages: Home  About  Rooms  Dining  Events  Gallery  Offers  Contact  Booking  Reviews          |
| [ Address SAMPLE ]  [ Phone SAMPLE ]  [ Email SAMPLE ]  [ Social links SAMPLE ]               |
| Privacy  Terms  Consent/Accessibility info  (placement PENDING OQ-17)                          |
| (c) SAMPLE YEAR SAMPLE HOTEL NAME                                                             |
+----------------------------------------------------------------------------------------------+
```

### 2.2 Tablet wireframe

```text
+--------------------------------------------------------------+
| [ LOGO SAMPLE ]                          Rooms  Dining  More v |
|                                          [ Booking enquiry ]  |
+--------------------------------------------------------------+
| MAIN CONTENT (2-column layouts collapse per page)             |
+--------------------------------------------------------------+
| FOOTER: all 10 page links in 2 columns + contact block        |
+--------------------------------------------------------------+
```

- Primary group remains visible; "More" would need an approved grouping decision. Until approved, tablet shows all 10 links in a wrapped row or the mobile menu. `PROPOSED — confirm at Gate 3`.
- No page may be dropped from navigation at any breakpoint.

### 2.3 Mobile wireframe

```text
+--------------------------------------+
| [ LOGO SAMPLE ]                 [=]  |
| [ Enquiry ]                          |
+--------------------------------------+
| MAIN CONTENT (single column)         |
|                                      |
+--------------------------------------+
| FOOTER (stacked)                     |
| All 10 page links                    |
| Contact block SAMPLE                 |
| Policy links (PENDING OQ-17)         |
+--------------------------------------+
```

### 2.4 Mobile menu (open state)

```text
+--------------------------------------+
| [ LOGO SAMPLE ]                 [X]  |
+--------------------------------------+
| Home                                 |
| About                                |
| Rooms                                |
| Dining                               |
| Events                               |
| Gallery                              |
| Offers                               |
| Contact                              |
| Reviews                              |
| [ Booking enquiry ]                  |
+--------------------------------------+
```

#### Behaviour annotations
- Menu trigger has an accessible name ("Menu") and expanded state; drawer traps focus, Escape closes, focus returns to trigger.
- `[ Enquiry ]` and `[ Booking enquiry ]` both lead to PUB-09; wording finalised in Stage 5/6 (enquiry-only language required).
- No payment or availability-claiming CTA anywhere.

---

## 3. Approved public page wireframes

Each page shows desktop layout; tablet/mobile adaptations are specified in the table beneath. All section names are PROPOSED from Stage 1 IA and subject to Gate 1/3 confirmation.

### 3.1 PUB-01 Home

```text
+----------------------------------------------------------------------------------------------+
| GLOBAL HEADER                                                                                 |
+----------------------------------------------------------------------------------------------+
|                                                                                              |
|   ( HERO MEDIA PLACEHOLDER - owner-approved image required )                                  |
|                                                                                              |
|   SAMPLE HEADLINE (owner copy required)                                                       |
|   SAMPLE supporting sentence                                                                  |
|                                                                                              |
|   [ Explore Rooms ]      [ Submit an enquiry ]                                                |
|                                                                                              |
+----------------------------------------------------------------------------------------------+
| HIGHLIGHTS                                                                                    |
| +----------------+  +----------------+  +----------------+  +----------------+                |
| | ( Image )      |  | ( Image )      |  | ( Image )      |  | ( Image )      |                |
| | SAMPLE Rooms   |  | SAMPLE Dining  |  | SAMPLE Events  |  | SAMPLE Offers  |                |
| | --> PUB-03     |  | --> PUB-04     |  | --> PUB-05     |  | --> PUB-07     |                |
| +----------------+  +----------------+  +----------------+  +----------------+                |
+----------------------------------------------------------------------------------------------+
| GALLERY / REVIEWS TEASER (optional, only if approved content exists)                          |
| [ ( Image ) ( Image ) ( Image ) ]                         "SAMPLE REVIEW" - SAMPLE NAME       |
| --> PUB-06 Gallery                                        --> PUB-10 Reviews                   |
+----------------------------------------------------------------------------------------------+
| ENQUIRY CALLOUT                                                                               |
| "SAMPLE: Send us a booking enquiry. This is a request, not a confirmed booking."               |
| [ Submit an enquiry ] --> PUB-09                                                              |
+----------------------------------------------------------------------------------------------+
| LOCATION / CONTACT SUMMARY (map only if integration approved)                                 |
| [ Address SAMPLE ]   [ Map placeholder - provider PENDING OQ-19/OQ-20 ]   --> PUB-08 Contact  |
+----------------------------------------------------------------------------------------------+
| GLOBAL FOOTER                                                                                 |
+----------------------------------------------------------------------------------------------+
```

| Breakpoint | Behaviour |
| --- | --- |
| Tablet | Hero reduces in height; highlights become 2×2 grid; teaser row wraps; enquiry callout full width |
| Mobile | Hero stacks text above/below image; highlights single column or horizontal scroll with visible next indicator; CTA buttons full-width; map collapses to address + link |

States: default; data-section loading (if content is dynamic, architecture pending); empty teaser sections hidden; integration section error fallback (map unavailable shows address + link). Sample content only.

### 3.2 PUB-02 About

```text
+----------------------------------------------------------------------------------------------+
| GLOBAL HEADER                                                                                 |
+----------------------------------------------------------------------------------------------+
| PAGE TITLE: About                                                                             |
| SAMPLE introduction paragraph (owner copy required)                                           |
+----------------------------------------------------------------------------------------------+
| +----------------------------------+   +---------------------------------------------------+  |
| | ( IMAGE PLACEHOLDER )            |   | SAMPLE STORY / EXPERIENCE CONTENT                 |  |
| |                                  |   | Owner-approved copy required                      |  |
| +----------------------------------+   +---------------------------------------------------+  |
+----------------------------------------------------------------------------------------------+
| MEDIA STRIP (optional)                                                                        |
| [ ( Image ) ]  [ ( Image ) ]  [ ( Image ) ]                                                   |
+----------------------------------------------------------------------------------------------+
| CTA ROW:  [ Contact us ] --> PUB-08        [ Submit an enquiry ] --> PUB-09                    |
+----------------------------------------------------------------------------------------------+
| GLOBAL FOOTER                                                                                 |
+----------------------------------------------------------------------------------------------+
```

| Breakpoint | Behaviour |
| --- | --- |
| Tablet | Two-column intro collapses to stacked image above text; media strip 2 per row |
| Mobile | Single column; CTA buttons full width; media strip horizontal scroll with labels |

States: default; empty content placeholder (no invented facts); image failure fallback with alt text. No reviews or awards invented.

### 3.3 PUB-03 Rooms

```text
+----------------------------------------------------------------------------------------------+
| GLOBAL HEADER                                                                                 |
+----------------------------------------------------------------------------------------------+
| PAGE TITLE: Rooms                                                                             |
| SAMPLE introduction (owner copy required)                                                      |
+----------------------------------------------------------------------------------------------+
| ROOM / SUITE LIST                                                                             |
| +----------------------------------+  +----------------------------------+                    |
| | ( IMAGE PLACEHOLDER )            |  | ( IMAGE PLACEHOLDER )            |                    |
| | SAMPLE ROOM NAME                 |  | SAMPLE ROOM NAME                 |                    |
| | SAMPLE short description         |  | SAMPLE short description         |                    |
| | SAMPLE occupancy / price basis   |  | SAMPLE occupancy / price basis   |                    |
| | [ View details ] (PROPOSED PVD-01)| | [ View details ] (PROPOSED PVD-01)|                   |
| +----------------------------------+  +----------------------------------+                    |
+----------------------------------------------------------------------------------------------+
| [ Enquire about a stay ] --> PUB-09                                                           |
+----------------------------------------------------------------------------------------------+
| GLOBAL FOOTER                                                                                 |
+----------------------------------------------------------------------------------------------+
```

| Breakpoint | Behaviour |
| --- | --- |
| Tablet | Cards 2 per row; detail links remain visible without hover |
| Mobile | Cards stacked; image, name, short description, price basis, full-width detail button |

States: default; empty room list ("SAMPLE: room information is being updated" — owner-approved wording); loading if data-driven; load error with retry. All room data `CONTENT PENDING OQ-10`. Detail view PROPOSED, pending `OQ-13`; if rejected, details expand within this page.

### 3.4 PUB-04 Dining

```text
+----------------------------------------------------------------------------------------------+
| GLOBAL HEADER                                                                                 |
+----------------------------------------------------------------------------------------------+
| PAGE TITLE: Dining                                                                             |
| SAMPLE introduction (owner copy required)                                                      |
+----------------------------------------------------------------------------------------------+
| VENUE LIST                                                                                    |
| +----------------------------------+  +----------------------------------+                    |
| | ( IMAGE PLACEHOLDER )            |  | ( IMAGE PLACEHOLDER )            |                    |
| | SAMPLE VENUE NAME                |  | SAMPLE VENUE NAME                |                    |
| | SAMPLE cuisine / hours           |  | SAMPLE cuisine / hours           |                    |
| | [ View venue ] (PROPOSED PVD-02) |  | [ View venue ] (PROPOSED PVD-02) |                    |
| +----------------------------------+  +----------------------------------+                    |
+----------------------------------------------------------------------------------------------+
| CTA ROW: [ Contact us ] --> PUB-08   (enquiry routing PENDING OQ-15)                           |
+----------------------------------------------------------------------------------------------+
| GLOBAL FOOTER                                                                                 |
+----------------------------------------------------------------------------------------------+
```

| Breakpoint | Behaviour |
| --- | --- |
| Tablet | 2-column venue cards; intro text max-width constrained |
| Mobile | Stacked venue cards; hours wrap; full-width link |

States: default; empty venue list; loading; error. Venue names, hours, menus, reservation policy `CONTENT PENDING OQ-10`. No table-booking capability is implied.

### 3.5 PUB-05 Events

```text
+----------------------------------------------------------------------------------------------+
| GLOBAL HEADER                                                                                 |
+----------------------------------------------------------------------------------------------+
| PAGE TITLE: Events                                                                            |
| SAMPLE introduction (owner copy required)                                                      |
+----------------------------------------------------------------------------------------------+
| EVENT SPACES / TYPES                                                                          |
| +----------------------------------+  +----------------------------------+                    |
| | ( IMAGE PLACEHOLDER )            |  | ( IMAGE PLACEHOLDER )            |                    |
| | SAMPLE EVENT TYPE / SPACE        |  | SAMPLE EVENT TYPE / SPACE        |                    |
| | SAMPLE capacity / description    |  | SAMPLE capacity / description    |                    |
| | [ View details ] (PROPOSED PVD-03)| | [ View details ] (PROPOSED PVD-03)|                   |
| +----------------------------------+  +----------------------------------+                    |
+----------------------------------------------------------------------------------------------+
| ENQUIRY CTA                                                                                   |
| "SAMPLE: Tell us about your event and we will respond to your enquiry."                       |
| [ Plan your event ] --> route PENDING OQ-15 (Booking or Contact, not assumed)                  |
+----------------------------------------------------------------------------------------------+
| GLOBAL FOOTER                                                                                 |
+----------------------------------------------------------------------------------------------+
```

| Breakpoint | Behaviour |
| --- | --- |
| Tablet | Cards 2 per row; CTA banner full width |
| Mobile | Stacked cards; CTA full-width; no capacity table forced horizontally |

States: default; empty events; loading; error. Event capacity/packages/policies `CONTENT PENDING OQ-10`. No online event booking or payment.

### 3.6 PUB-06 Gallery

```text
+----------------------------------------------------------------------------------------------+
| GLOBAL HEADER                                                                                 |
+----------------------------------------------------------------------------------------------+
| PAGE TITLE: Gallery                                                                            |
| SAMPLE introduction (owner copy required)                                                      |
+----------------------------------------------------------------------------------------------+
| ALBUM GRID                                                                                    |
| +-------------+  +-------------+  +-------------+                                             |
| | ( IMAGE )   |  | ( IMAGE )   |  | ( IMAGE )   |                                             |
| | SAMPLE ALBUM|  | SAMPLE ALBUM|  | SAMPLE ALBUM|                                             |
| | [ Open ]    |  | [ Open ]    |  | [ Open ]    |                                             |
| +-------------+  +-------------+  +-------------+                                             |
+----------------------------------------------------------------------------------------------+
| MEDIA VIEWER (lightbox) - opened state                                                        |
| +------------------------------------------------------------------------------------------+ |
| | [X Close]   ( LARGE IMAGE PLACEHOLDER )                                                   | |
| | SAMPLE caption / alt text                                                                 | |
| | [ < Previous ]                                            [ Next > ]                     | |
| +------------------------------------------------------------------------------------------+ |
+----------------------------------------------------------------------------------------------+
| GLOBAL FOOTER                                                                                 |
+----------------------------------------------------------------------------------------------+
```

| Breakpoint | Behaviour |
| --- | --- |
| Tablet | Album grid 2–3 per row; lightbox controls reachable by keyboard |
| Mobile | Albums 1–2 per row; lightbox full-screen with close/previous/next controls and swipe optional (not sole method) |

States: default; empty gallery; media load error; missing image fallback with alt text. Album detail PROPOSED (PVD-04, pending `OQ-13`); otherwise albums expand inline. Media rights `CONTENT PENDING OQ-10`; storage limits `PENDING OQ-25`.

### 3.7 PUB-07 Offers

```text
+----------------------------------------------------------------------------------------------+
| GLOBAL HEADER                                                                                 |
+----------------------------------------------------------------------------------------------+
| PAGE TITLE: Offers                                                                             |
| SAMPLE introduction (owner copy required)                                                      |
+----------------------------------------------------------------------------------------------+
| OFFER LIST                                                                                    |
| +----------------------------------+  +----------------------------------+                    |
| | ( IMAGE PLACEHOLDER )            |  | ( IMAGE PLACEHOLDER )            |                    |
| | SAMPLE OFFER TITLE               |  | SAMPLE OFFER TITLE               |                    |
| | SAMPLE validity / price basis    |  | SAMPLE validity / price basis    |                    |
| | SAMPLE terms summary             |  | SAMPLE terms summary             |                    |
| | [ View offer ] (PROPOSED PVD-05) |  | [ View offer ] (PROPOSED PVD-05) |                    |
| | [ Enquire about this offer ]     |  | [ Enquire about this offer ]     |                    |
| +----------------------------------+  +----------------------------------+                    |
+----------------------------------------------------------------------------------------------+
| NOTE: All offers are enquiries; no online purchase or payment.                                 |
+----------------------------------------------------------------------------------------------+
| GLOBAL FOOTER                                                                                 |
+----------------------------------------------------------------------------------------------+
```

| Breakpoint | Behaviour |
| --- | --- |
| Tablet | Offer cards 2 per row; terms summary clamped with "read more" if approved |
| Mobile | Cards stacked; validity/price wrap; buttons full width |

States: default; empty offers; loading; error; expired offers hidden or labelled `PENDING OQ-05` (content scheduling rules). Prices/validity/terms `CONTENT PENDING OQ-10`; currency INR when shown. No payment or discount code redemption.

### 3.8 PUB-08 Contact

```text
+----------------------------------------------------------------------------------------------+
| GLOBAL HEADER                                                                                 |
+----------------------------------------------------------------------------------------------+
| PAGE TITLE: Contact                                                                            |
| SAMPLE introduction (owner copy required)                                                      |
+----------------------------------------------------------------------------------------------+
| +--------------------------------------+  +-----------------------------------------------+  |
| | CONTACT DETAILS                      |  | MAP PLACEHOLDER                                |  |
| | Address: SAMPLE                      |  | ( provider PENDING OQ-19 / scope OQ-20 )       |  |
| | Phone: SAMPLE                        |  | If unavailable: show address + directions link |  |
| | Email: SAMPLE                        |  |                                                |  |
| | Social: SAMPLE                       |  |                                                |  |
| +--------------------------------------+  +-----------------------------------------------+  |
+----------------------------------------------------------------------------------------------+
| CONTACT / ENQUIRY FORM AREA (scope PENDING OQ-15)                                              |
| If approved:                                                                                   |
|   [ Name ]  [ Email ]  [ Phone ]  [ Message ]                                                  |
|   [ Send message ]                                                                             |
| Else: "SAMPLE: Use the booking enquiry form" [ Submit an enquiry ] --> PUB-09                  |
+----------------------------------------------------------------------------------------------+
| GLOBAL FOOTER                                                                                 |
+----------------------------------------------------------------------------------------------+
```

| Breakpoint | Behaviour |
| --- | --- |
| Tablet | Contact details beside map; form below full width |
| Mobile | Details stacked; map below address (or address + link if embed unavailable); form fields full width |

States: default; map loading/unavailable; form validation/error/success only if form is approved (`OQ-15`); empty contact details placeholder. All contact facts `CONTENT PENDING OQ-10`. No response-time promises unless approved.

### 3.9 PUB-09 Booking (enquiry form)

```text
+----------------------------------------------------------------------------------------------+
| GLOBAL HEADER                                                                                 |
+----------------------------------------------------------------------------------------------+
| PAGE TITLE: Booking enquiry                                                                   |
|                                                                                              |
| +------------------------------------------------------------------------------------------+ |
| | IMPORTANT: This is an enquiry, not a confirmed booking. No payment is taken online.      | |
| +------------------------------------------------------------------------------------------+ |
|                                                                                              |
| FORM (fields PENDING OQ-03 - shown as generic placeholders only)                              |
| [ Name ................ ]        [ Email ............... ]                                    |
| [ Phone ............... ]        [ Preferred dates ..... ]                                    |
| [ Guests .............. ]        [ Room interest ....... ]                                    |
| [ Message / requirements .................................................. ]                 |
|                                                                                              |
| Consent / privacy area (PENDING OQ-17, OQ-18)                                                 |
| [ ] I agree to the privacy notice (SAMPLE wording; not approved)                              |
|                                                                                              |
| [ Submit enquiry ]                                                                            |
|                                                                                              |
| "We will respond to your enquiry. Submitting does not confirm a booking."                     |
+----------------------------------------------------------------------------------------------+
| GLOBAL FOOTER                                                                                 |
+----------------------------------------------------------------------------------------------+
```

| Breakpoint | Behaviour |
| --- | --- |
| Tablet | Two-column field pairs remain where space allows; labels above fields |
| Mobile | Single column; full-width controls; date inputs use native pickers where available; submit remains visible after last field |

States: default; validation error (inline + summary); submitting/disabled; server/network error; success. Fields, required rules, consent wording, and messages `PENDING OQ-03`/`OQ-17`/`OQ-18`. No payment fields; no availability guarantee.

### 3.10 PUB-10 Reviews

```text
+----------------------------------------------------------------------------------------------+
| GLOBAL HEADER                                                                                 |
+----------------------------------------------------------------------------------------------+
| PAGE TITLE: Reviews                                                                            |
| SAMPLE introduction (owner copy required)                                                      |
+----------------------------------------------------------------------------------------------+
| REVIEW LIST (source PENDING OQ-14)                                                             |
| +------------------------------------------------------------------------------------+      |
| | "SAMPLE REVIEW TEXT"                                             - SAMPLE NAME      |      |
| | SAMPLE date / source attribution (only if approved)                                |      |
| +------------------------------------------------------------------------------------+      |
| +------------------------------------------------------------------------------------+      |
| | "SAMPLE REVIEW TEXT"                                             - SAMPLE NAME      |      |
| +------------------------------------------------------------------------------------+      |
+----------------------------------------------------------------------------------------------+
| SOURCE / ATTRIBUTION NOTE (only if approved)                                                   |
+----------------------------------------------------------------------------------------------+
| GLOBAL FOOTER                                                                                 |
+----------------------------------------------------------------------------------------------+
```

| Breakpoint | Behaviour |
| --- | --- |
| Tablet | Review cards full width with readable line length; attribution aligned |
| Mobile | Stacked cards; no horizontal scrolling; long reviews wrap |

States: default; empty reviews; loading; error; source unavailable. No visitor review submission or moderation UI is assumed. Reviews, names, ratings, dates `CONTENT PENDING OQ-10`; source `PENDING OQ-14`.

---

## 4. Proposed detail-view template (PVD-01..05, pending OQ-13)

Shown once as a template; it applies to room, dining venue, event, album, or offer details only if `OQ-13` is approved. Otherwise the content becomes sections inside the parent approved page.

```text
+----------------------------------------------------------------------------------------------+
| GLOBAL HEADER                                                                                 |
+----------------------------------------------------------------------------------------------+
| Home > Rooms > SAMPLE DETAIL NAME          (breadcrumb PROPOSED)                              |
+----------------------------------------------------------------------------------------------+
| PAGE TITLE: SAMPLE DETAIL NAME                                                                |
| +----------------------------------+  +---------------------------------------------------+  |
| | ( PRIMARY IMAGE )                |  | SAMPLE summary / key facts                        |  |
| | [ thumbnail ] [ thumbnail ]      |  | (fields depend on content type - OQ-10)           |  |
| +----------------------------------+  +---------------------------------------------------+  |
+----------------------------------------------------------------------------------------------+
| SAMPLE DETAIL CONTENT (description, features, terms - owner-approved content required)        |
+----------------------------------------------------------------------------------------------+
| CTA: [ Submit an enquiry ] --> PUB-09    [ Back to parent page ]                              |
+----------------------------------------------------------------------------------------------+
| GLOBAL FOOTER                                                                                 |
+----------------------------------------------------------------------------------------------+
```

Responsive: tablet two columns collapse to stacked media then content; mobile single column, media first, facts wrapped, CTA full width. States: default; loading; not found; error; missing media fallback. No detail view is a new top-level page.

---

## 5. Critical state wireframes (public)

### 5.1 PUB-09 — validation error

```text
+----------------------------------------------------------------------------------------------+
| GLOBAL HEADER                                                                                 |
+----------------------------------------------------------------------------------------------+
| PAGE TITLE: Booking enquiry                                                                   |
+----------------------------------------------------------------------------------------------+
| +------------------------------------------------------------------------------------------+ |
| | ERROR SUMMARY                                                                             | |
| | Please correct the following:                                                             | |
| |  - Enter your name                                                                        | |
| |  - Enter a valid email address                                                            | |
| +------------------------------------------------------------------------------------------+ |
| [ Name ................ ]  <-- "Enter your name"                                             |
| [ Email ............... ]  <-- "Enter a valid email address"                                 |
| ... entered values preserved ...                                                              |
| [ Submit enquiry ]                                                                            |
+----------------------------------------------------------------------------------------------+
```

### 5.2 PUB-09 — success (not a confirmed booking)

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
| | A member of staff will review your enquiry.                                                | |
| +------------------------------------------------------------------------------------------+ |
| [ Back to Home ]   [ Submit another enquiry ]                                                 |
+----------------------------------------------------------------------------------------------+
| GLOBAL FOOTER                                                                                 |
+----------------------------------------------------------------------------------------------+
```

### 5.3 Listing page — empty state (applies to Rooms, Offers, Gallery, Reviews)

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

### 5.4 Contact map — integration unavailable

```text
+----------------------------------------------+
| MAP UNAVAILABLE                              |
| SAMPLE: We could not load the map.           |
| Address: SAMPLE                              |
| [ Open directions in maps ]                  |
+----------------------------------------------+
```

### 5.5 Generic not-found / error state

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

## 6. Responsive and accessibility annotations

- Desktop wireframes show content priority; tablet/mobile tables define what collapses, stacks, or becomes scrollable. Mobile is not a compressed desktop.
- Every interactive control must have a visible focus state and an accessible name; icon-only controls are not permitted without a text alternative.
- Mobile menu and lightbox require focus management (trap, Escape, return focus) as specified in `P03-22`.
- Buttons and links remain distinguishable by more than colour; status/feedback messages include text.
- Forms use visible labels above fields (not placeholder-only), error summary + inline errors, and preserve input on error.
- Images require alt text placeholders; decorative images marked as decorative in Stage 6 annotations.
- No horizontal scrolling is introduced by layout at 320 CSS px; tables are not used for public page layout.

---

## 7. Gate 3 stop point and approval request

This document covers the 10 approved public pages, the proposed detail-view template, and critical public states. **Stage 4 visual directions (Prompt 5) are NOT started** until Gate 3 approval.

### Approval requested
1. Approve, amend, or reject the public wireframes and responsive behaviour.
2. Confirm the artefact format is acceptable for Gate 3 (ASCII in Markdown) or require another zero-budget medium.
3. Confirm the proposed detail-view template may proceed (or defer to in-page sections, `OQ-13`).
4. Confirm sample-content labelling is sufficient for this phase.
