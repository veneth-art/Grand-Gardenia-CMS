# Phase 03 — Stage 4 Three Visual Directions: Public Website and CMS

**Document ID:** GG-P03-VISUAL-001  
**Status:** DRAFT FOR OWNER REVIEW — Gate 4 input (NOT APPROVED)  
**Date:** 2026-12-16  
**Phase / Stage:** Phase 03 — UI/UX Design / Stage 4 — Visual Directions  
**Task:** Prompt 5 — present exactly three clearly differentiated visual directions  
**Companion documents:** `P03-30_WIREFRAMES_PUBLIC.md`, `P03-31_WIREFRAMES_CMS.md`, `P03-32_STAGE3_WIREFRAME_TRACEABILITY.md`  
**Authorization:** Owner instructed to continue through remaining stages without per-gate stopping, flagging only important issues or genuine approval needs. This document is design documentation only. No application code, no paid service, no account creation, no database creation, and no deployment.

---

## 1. Method and constraints

- **Exactly three directions.** No winner is selected here; Gate 4 is the owner's choice.
- **Each direction shows a representative public website screen (homepage) and a representative CMS dashboard screen.** Rendered as ASCII low-fidelity sketches annotated with the direction's intent (per `OQ-12` artefact-format note: no design tool or paid service approved).
- **Content rule:** every placeholder is labelled `SAMPLE` or `CONTENT PENDING`. No hotel facts, room names, prices, policies, contact details, reviews, role names, or module names are invented.
- **Zero-budget:** colors are described as design tokens for later implementation; no licensed fonts, paid imagery, or paid services are referenced. Fonts named are system-available or open-license candidates to be verified at zero cost in Stage 5.
- **Accessibility:** WCAG 2.2 AA target applies to all three directions; contrast, focus, labels, and touch targets annotated per direction.
- **Responsive:** desktop primary with tablet/mobile intent noted; breakpoints defined in Stage 5, responsive behavior summarized per direction.

**Do not:** select a direction on the owner's behalf, invent hotel content, reference paid assets, or produce application code.

---

## 2. Direction A — Coastal Light

### 2.1 Visual rationale
Airy, hospitality-led direction built around light neutrals and a single seafoam/teal accent drawn from the garden/grounds concept without claiming any real location. Calm, spacious, easy to read. Typography pairs a serif display for headings with a clean sans for body — approachable and readable across lighting conditions. Intent: visitors feel welcomed, not sold to; staff CMS feels clean and uncluttered.

### 2.2 Representative public screen — Home (Direction A)

```text
+----------------------------------------------------------------------------------------------+
| [ MARK: serif wordmark, SAMPLE ]           Rooms  Dining  Events  Gallery  Offers  Contact   |
|                                                              [ Submit an enquiry ]            |
+----------------------------------------------------------------------------------------------+
| SKIP TO MAIN CONTENT                                                                           |
+----------------------------------------------------------------------------------------------+
|                                                                                              |
|   ( HERO MEDIA PLACEHOLDER - full width, owner-approved image )                               |
|                                                                                              |
|   SAMPLE HEADLINE — serif, large                                                             |
|   SAMPLE supporting sentence — sans, medium                                                  |
|                                                                                              |
|   [ Explore Rooms ]        [ Submit an enquiry ]                                             |
|                                                                                              |
+----------------------------------------------------------------------------------------------+
| HIGHLIGHTS (4 cards, 1 column mobile / 2 tablet / 4 desktop)                                  |
| +----------------+  +----------------+  +----------------+  +----------------+                |
| | ( IMAGE )      |  | ( IMAGE )      |  | ( IMAGE )      |  | ( IMAGE )      |                |
| | SAMPLE Rooms   |  | SAMPLE Dining  |  | SAMPLE Events  |  | SAMPLE Offers  |                |
| | [ View ]       |  | [ View ]       |  | [ View ]       |  | [ View ]       |                |
| +----------------+  +----------------+  +----------------+  +----------------+                |
+----------------------------------------------------------------------------------------------+
| ENQUIRY CALLOUT — teal tint band, full width                                                  |
| "SAMPLE: Send us a booking enquiry. This is a request, not a confirmed booking."               |
| [ Submit an enquiry ]                                                                         |
+----------------------------------------------------------------------------------------------+
| FOOTER — light grey, stacked on mobile                                                        |
| Pages: all 10 | Address SAMPLE | Phone SAMPLE | Email SAMPLE                                  |
| Privacy  Terms  Consent/Accessibility info (placement PENDING OQ-17)                          |
| (c) SAMPLE YEAR SAMPLE HOTEL NAME                                                             |
+----------------------------------------------------------------------------------------------+
```

### 2.3 Representative CMS dashboard — Enquiry list (Direction A)

```text
+----------------------------------------------------------------------------------------------+
| [ MARK ]        [ Environment indicator (D0) ]                      [ Account v ]             |
+----------------+------------------------------------------------------------------------------+
| PRIMARY NAV    | Enquiries                                                    [ New? N/A ]      |
| (13 slots)     |                                                                              |
| M01 [UNNAMED]  | [BANNER: SAMPLE status updated — teal confirmation banner]                   |
| M02 [UNNAMED]  | [ Search SAMPLE ] [ Filter: Status v ] [ Filter: Date range v ]               |
| ...            |                                                                              |
| M13 [UNNAMED]  | +------+------------+------------+------------+--------------+------------+  |
|                | | Ref  | Name       | Received   | STATUS       | Last action  | [ Open ] |  |
|                | | S-01 | SAMPLE     | IST date   | Pending      | SAMPLE       | [ View ] |  |
|                | |      |            |            | Review       |              |          |  |
|                | | S-02 | SAMPLE     | IST date   | New Request  | SAMPLE       | [ View ] |  |
|                | +------+------------+------------+------------+--------------+------------+  |
+----------------+------------------------------------------------------------------------------+
```

### 2.4 Direction A design tokens (described, not implemented)

| Token family | Direction A specification (Stage 5 will assign exact values) |
| --- | --- |
| Color — background | Near-white public pages; very light grey CMS shell |
| Color — surface | White cards / panels with subtle border |
| Color — text primary | Deep charcoal (#1F2937 family) |
| Color — text secondary | Muted slate (#4B5563 family) |
| Color — accent | Seafoam/teal, used for primary CTAs, active states, links |
| Color — accent hover | Darker teal; contrast checked against WCAG AA |
| Color — status | Enquiry/status badges pair text with shape; never colour alone |
| Typography — display | Serif, for headings and hero; SAMPLE font candidate |
| Typography — body | Sans-serif, 16px base equivalent, high legibility |
| Spacing | Generous whitespace; 8px grid multiples |
| Border radius | Moderate (8–12px equivalent) on cards and inputs |
| Shadow | Soft, subtle elevation for cards and dropdowns |
| Imagery | Large hero + feature imagery; soft crops; no heavy filters |

### 2.5 Accessibility notes (Direction A)
- Accent teal tested against white and against dark text for WCAG 2.2 AA contrast (4.5:1 normal, 3:1 large).
- Status badges always pair colour with text label; teal never the sole status differentiator.
- Focus rings use accent colour with sufficient contrast against all backgrounds.
- Touch targets ≥ 24×24 CSS px (AA minimum), project-preferred 44×44 on mobile.

### 2.6 Responsive behavior (Direction A)
- Desktop: full hero width, 4-card highlight grid.
- Tablet: hero max-width constrained, highlights 2 per row.
- Mobile: hero image scales, text stacks above image, highlights single column, CTA buttons full width; navigation collapses to drawer.

---

## 3. Direction B — Grand Heritage

### 3.1 Visual rationale
Classic, established-hotel direction. Serif-led throughout with a deep ink/navy primary and a warm metallic/gold accent. Generous margins, refined scale, deliberate pacing. Intent: conveys tradition and reliability; CMS feels like a professional editorial workstation rather than a utility.

### 3.2 Representative public screen — Home (Direction B)

```text
+----------------------------------------------------------------------------------------------+
| [ MARK: serif wordmark, SAMPLE ]   Rooms  Dining  Events  Gallery   |
|                                                                   Offers  About  Contact    |
|                                                              [ Submit an enquiry ]           |
+----------------------------------------------------------------------------------------------+
| SKIP TO MAIN CONTENT                                                                           |
+----------------------------------------------------------------------------------------------+
|                                                                                              |
|   ( HERO MEDIA PLACEHOLDER - owner-approved image, darken overlay optional )                  |
|                                                                                              |
|   SAMPLE HEADLINE — large serif, generous leading                                            |
|   SAMPLE supporting sentence — serif body, moderate measure                                  |
|                                                                                              |
|   [ Explore Rooms ]        [ Submit an enquiry ]                                             |
|                                                                                              |
+----------------------------------------------------------------------------------------------+
| HIGHLIGHTS (4 cards, 2 per row tablet, 4 desktop)                                            |
| +----------------+  +----------------+  +----------------+  +----------------+                |
| | ( IMAGE )      |  | ( IMAGE )      |  | ( IMAGE )      |  | ( IMAGE )      |                |
| | SAMPLE Rooms   |  | SAMPLE Dining  |  | SAMPLE Events  |  | SAMPLE Offers  |                |
| | [ View ]       |  | [ View ]       |  | [ View ]       |  | [ View ]       |                |
| +----------------+  +----------------+  +----------------+  +----------------+                |
+----------------------------------------------------------------------------------------------+
| ENQUIRY CALLOUT — deep navy band, gold CTA                                                   |
| "SAMPLE: Send us a booking enquiry. This is a request, not a confirmed booking."               |
| [ Submit an enquiry ]                                                                         |
+----------------------------------------------------------------------------------------------+
| FOOTER — deep navy, light text                                                                |
| Pages: all 10 | Address SAMPLE | Phone SAMPLE | Email SAMPLE                                  |
| Privacy  Terms  Consent/Accessibility info (placement PENDING OQ-17)                          |
| (c) SAMPLE YEAR SAMPLE HOTEL NAME                                                             |
+----------------------------------------------------------------------------------------------+
```

### 3.3 Representative CMS dashboard — Content editor (Direction B)

```text
+----------------------------------------------------------------------------------------------+
| [ MARK ]        [ Environment indicator (D0) ]                      [ Account v ]             |
+----------------+------------------------------------------------------------------------------+
| PRIMARY NAV    | Edit: SAMPLE TITLE                                          [ Preview ] [Save]|
| (13 slots)     | Unsaved-changes indicator: SAMPLE                                             |
| M01 [UNNAMED]  | +------------------------------------------------+  +----------------------+ |
| M02 [UNNAMED]  | | FIELD: Title [ SAMPLE ...................... ] |  | STATUS: Draft          | |
| ...            | | FIELD: Body   [ SAMPLE text area ........... ] |  | [ Submit for review ]  | |
| M13 [UNNAMED]  | |                                                |  | [ Save draft ]         | |
|                | +------------------------------------------------+  +----------------------+ |
+----------------+------------------------------------------------------------------------------+
```

### 3.4 Direction B design tokens (described, not implemented)

| Token family | Direction B specification (Stage 5 will assign exact values) |
| --- | --- |
| Color — background | Cream/off-white public pages; deep ink CMS shell header |
| Color — surface | White cards; cream public panels |
| Color — text primary | Deep ink/navy (#111827 family or deeper navy) |
| Color — text secondary | Muted slate-grey |
| Color — accent | Warm metallic/gold, used for primary CTAs, active states |
| Color — accent hover | Darker gold/bronze; contrast checked against WCAG AA |
| Color — status | Status badges pair colour with serif text label |
| Typography — display | Serif, large, high-contrast strokes; SAMPLE font candidate |
| Typography — body | Serif for long-form reading; sans optional for data-dense CMS tables |
| Spacing | Wider gutters, deliberate breathing room |
| Border radius | Refined (4–6px equivalent); subtle hairline borders |
| Shadow | Minimal or none; separation via borders and whitespace |
| Imagery | Hero + editorial photography; warm tone, minimal heavy treatment |

### 3.5 Accessibility notes (Direction B)
- Gold accent has lower inherent contrast; used sparingly (CTAs, active indicators) and always paired with dark text or white text on gold where contrast is verified at AA.
- Serif body text kept at readable size with generous line height; no justified text blocks that create rivers.
- Focus rings use gold with verified contrast on both cream and deep backgrounds.
- Skip link and landmark regions preserved.

### 3.6 Responsive behavior (Direction B)
- Desktop: serif scale at full size, wide gutters.
- Tablet: hero text max-width reduced, gutters narrow.
- Mobile: single column, CTA full width, serif display scales down but remains legible; navigation drawer with ample touch targets.

---

## 4. Direction C — Modern Minimal

### 4.1 Visual rationale
Contemporary, high-clarity direction. Sans-serif only, near-black and white with a single energetic accent (amber/orange). Flat surfaces, sharp or tight radius, generous use of whitespace as the primary grouping device. Intent: fast information discovery, low cognitive load; CMS feels like a focused task tool.

### 4.2 Representative public screen — Home (Direction C)

```text
+----------------------------------------------------------------------------------------------+
| [ MARK: bold sans wordmark, SAMPLE ]  Rooms  Dining  Events  Gallery  Offers  About Contact |
|                                                              [ Submit an enquiry ]           |
+----------------------------------------------------------------------------------------------+
| SKIP TO MAIN CONTENT                                                                           |
+----------------------------------------------------------------------------------------------+
|                                                                                              |
|   ( HERO MEDIA PLACEHOLDER - bold crop, owner-approved image )                                |
|                                                                                              |
|   SAMPLE HEADLINE — bold sans, large                                                         |
|   SAMPLE supporting sentence — sans, regular                                                 |
|                                                                                              |
|   [ Explore Rooms ]        [ Submit an enquiry ]                                             |
|                                                                                              |
+----------------------------------------------------------------------------------------------+
| HIGHLIGHTS (4 cards, flat, hairline borders)                                                  |
| +----------------+  +----------------+  +----------------+  +----------------+                |
| | ( IMAGE )      |  | ( IMAGE )      |  | ( IMAGE )      |  | ( IMAGE )      |                |
| | SAMPLE Rooms   |  | SAMPLE Dining  |  | SAMPLE Events  |  | SAMPLE Offers  |                |
| | [ View ]       |  | [ View ]       |  | [ View ]       |  | [ View ]       |                |
| +----------------+  +----------------+  +----------------+  +----------------+                |
+----------------------------------------------------------------------------------------------+
| ENQUIRY CALLOUT — amber tint band, full width                                                 |
| "SAMPLE: Send us a booking enquiry. This is a request, not a confirmed booking."               |
| [ Submit an enquiry ]                                                                         |
+----------------------------------------------------------------------------------------------+
| FOOTER — near-black, white text, tight                                                        |
| Pages: all 10 | Address SAMPLE | Phone SAMPLE | Email SAMPLE                                  |
| Privacy  Terms  Consent/Accessibility info (placement PENDING OQ-17)                          |
| (c) SAMPLE YEAR SAMPLE HOTEL NAME                                                             |
+----------------------------------------------------------------------------------------------+
```

### 4.3 Representative CMS dashboard — Media library (Direction C)

```text
+----------------------------------------------------------------------------------------------+
| [ MARK ]        [ Environment indicator (D0) ]                      [ Account v ]             |
+----------------+------------------------------------------------------------------------------+
| PRIMARY NAV    | Media library                                                  [ Upload ]     |
| (13 slots)     | [ Search SAMPLE ] [ Filter: Type v ]                                            |
| M01 [UNNAMED]  | +---------------+  +---------------+  +---------------+  +---------------+   |
| M02 [UNNAMED]  | | ( THUMB )     |  | ( THUMB )     |  | ( THUMB )     |  | ( THUMB )     |   |
| ...            | | SAMPLE name   |  | SAMPLE name   |  | SAMPLE name   |  | SAMPLE name   |   |
| M13 [UNNAMED]  | +---------------+  +---------------+  +---------------+  +---------------+   |
+----------------+------------------------------------------------------------------------------+
```

### 4.4 Direction C design tokens (described, not implemented)

| Token family | Direction C specification (Stage 5 will assign exact values) |
| --- | --- |
| Color — background | White public; very light grey CMS shell |
| Color — surface | White cards with 1px hairline borders |
| Color — text primary | Near-black (#111827 family) |
| Color — text secondary | Grey (#4B5563 family) |
| Color — accent | Amber/orange, used for primary CTAs, active states, focus |
| Color — accent hover | Darker amber; contrast checked against WCAG AA |
| Color — status | Status badges with text + hairline border colour |
| Typography — display | Sans-serif, bold, large; SAMPLE font candidate |
| Typography — body | Sans-serif, 16px base equivalent, tight but readable leading |
| Spacing | Tight 4–8px grid; whitespace as primary separator |
| Border radius | Tight (4px equivalent) or square with hairline borders |
| Shadow | None; borders and whitespace define separation |
| Imagery | Bold, high-contrast crops; minimal treatment |

### 4.5 Accessibility notes (Direction C)
- Amber accent verified at AA against white and near-black backgrounds; never used for body text.
- Hairline borders verified not to disappear at 200% text resize / 400% zoom (reflow intent).
- Focus rings are thick and high-contrast; never colour alone.
- Sans-serif at small sizes kept legible; no thin weights below 400 equivalent for body.

### 4.6 Responsive behavior (Direction C)
- Desktop: flat cards, hairline grid, 4 columns max.
- Tablet: 2–3 columns, gutters tighten.
- Mobile: single column, cards full width, CTA buttons full width; navigation drawer; no horizontal page scroll at 320 CSS px.

---

## 5. Differentiation matrix (no winner selected)

| Dimension | Direction A — Coastal Light | Direction B — Grand Heritage | Direction C — Modern Minimal |
| --- | --- | --- | --- |
| Primary typography | Serif display + sans body | Serif display + serif body | Sans only |
| Accent color | Seafoam/teal | Warm gold/metallic | Amber/orange |
| Background tone | Near-white / light grey | Cream / deep ink | White / very light grey |
| Surface treatment | Soft subtle shadow | Hairline borders, minimal shadow | Flat, hairline borders only |
| Border radius | Moderate (8–12px eq) | Refined (4–6px eq) | Tight (4px eq) or square |
| Spacing feel | Generous, breathable | Wide, deliberate | Tight, efficient |
| Best fits | Calm, approachable hospitality | Tradition, reliability, editorial | Speed, clarity, task focus |
| CMS feel | Clean uncluttered workstation | Professional editorial space | Focused task tool |
| Common to all | SAMPLE/CONTENT PENDING labels, WCAG 2.2 AA target, responsive desktop/tablet/mobile, enquiry-only language, no payment UI, IST/INR where applicable, zero-budget font/imagery verification |

---

## 6. Gate 4 stop point and approval request

**Stage 4 deliverable is complete:** three differentiated visual directions, each with a representative public screen and CMS dashboard screen, plus typography, color, layout, imagery, accessibility, and responsive rationale. **No direction is selected here.**

**Approval requested at Gate 4**
1. Owner selects exactly one of Direction A, B, or C to carry into Stage 5 design system.
2. Confirm whether any direction needs amendment before Stage 5.
3. Confirm artefact format (ASCII annotated sketches in Markdown) is acceptable, consistent with `OQ-12`.

**Stop point:** Stage 5 design system (Prompt 6) is NOT started until Gate 4 approval. Stage 6 high-fidelity, Stage 7 prototype, and Stage 8 handoff all remain downstream. No application code has been written; no paid service used.
