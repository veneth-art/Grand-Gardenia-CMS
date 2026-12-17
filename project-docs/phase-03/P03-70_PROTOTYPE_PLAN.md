# Phase 03 — Stage 7 Prototype Plan: Critical Journeys (Prompt 8)

**Document ID:** GG-P03-PROTO-001  
**Status:** DRAFT FOR OWNER REVIEW — Gate 7 input (NOT APPROVED)  
**Date:** 2026-12-17  
**Phase / Stage:** Phase 03 — UI/UX Design / Stage 7 — Prototype  
**Task:** Prompt 8 — clickable prototype of critical user journeys using sample data  
**Design system applied:** Direction C — Modern Minimal (`P03-50_DESIGN_SYSTEM.md`, Gate 5 approved)  
**Hi-fi basis:** `P03-60`, `P03-61`, `P03-62` (Gate 6 pending)  
**Authorization:** Owner approved Gate 5; Gate 6 pending. Continuing design documentation only. No application code, no production services, no real customer data, no deployment, no paid services. No hotel facts invented; every data value is `SAMPLE`.

---

## 1. Prototype scope — critical user journeys

Per Prompt 8 and `P03-20` flow catalogue (F-01..F-08), the prototype covers the journeys below. **CMS surfaces remain functional placeholders** because the 13-module register is `PENDING OQ-01`; no module names or real role permissions are invented.

| Flow ID | Journey | Prototype coverage | Screens (from Stage 6) |
| --- | --- | --- | --- |
| F-01 | Public booking enquiry | Full: entry → form → submit → success | SHELL, PUB-01, PUB-09, PUB-09 validation error, PUB-09 success |
| F-02 | Staff enquiry handling | Representative: list → detail → status change | CMS-SHELL-01, CMS-F02-01, CMS-F02-02 |
| F-07 | Authentication and MFA | Sign in → MFA challenge → shell | CMS-A01, CMS-A02, CMS-SHELL-01 |
| F-03 | Content drafting and preview | Editor → preview → return | CMS-F03-02, CMS-F03-03 |
| F-04 | Review and approval | Queue → detail → decision | CMS-F04-01, CMS-F04-02 |
| F-05 | Scheduling and publication | Schedule dialog → status view | CMS-F05-01, CMS-F05-02 |
| F-06 | Media management | Library → upload → asset detail | CMS-F06-01, CMS-F06-02, CMS-F06-03 |
| F-08 | Administrative access (conditional) | User list / audit view (only if `OQ-01`, `OQ-08` require) | CMS-F08-01, CMS-F08-03 (conditional) |

**Explicitly NOT prototyped:** payment, availability checking, online booking confirmation, real customer data, production services, deployment. `BOOK-09` (payment gateway) is out of scope.

---

## 2. Sample data rule

All prototype data is `SAMPLE` / `CONTENT PENDING`:
- Enquiry refs: `SAMPLE-REF-0001`, `SAMPLE-REF-0002`
- Names: `SAMPLE Name`
- Dates: `SAMPLE date` (annotated IST where applicable)
- Emails/phones/addresses: `SAMPLE`
- Room/venue/offer names: `SAMPLE ROOM NAME`, `SAMPLE VENUE NAME`, `SAMPLE OFFER TITLE`
- Prices: `SAMPLE` with `INR` label only where shown (`LOC-02`); no real prices
- Statuses: approved vocabulary only (New Request, Pending Review, Draft, Published, etc.) — `INTX-28`
- Roles: `Role label (PENDING OQ-02)`; no real role names

No sample data may be mistaken for approved hotel content (`INTX-33`, `NG-04`).

---

## 3. Clickable interaction map (prototype navigation)

**F-01 Public booking enquiry (critical path):**
`SHELL` → `[ Submit an enquiry ]` → `PUB-09` → `[ Submit enquiry ]` → `PUB-09 success`
Branch: `PUB-09` → validation error (empty submit) → inline + summary → correct fields → resubmit → success
Branch: `SHELL` → `PUB-01` → `[ Submit an enquiry ]` → `PUB-09` (global CTA reachable from homepage)

**F-07 Authentication and MFA:**
`CMS-A01` → `[ Sign in ]` (invalid credentials → generic error) → valid `SAMPLE` creds → `CMS-A02` → `[ Verify ]` → `CMS-SHELL-01`
Branch: `CMS-A01` → `[ Continue with Google ]` → redirect placeholder → `CMS-SHELL-01`

**F-02 Staff enquiry handling:**
`CMS-SHELL-01` → `CMS-F02-01` (enquiry list) → `[ View ]` on `SAMPLE-REF-0001` → `CMS-F02-02` → `[ Change status ]` → select `Pending Review` → `[ Save status change ]` → confirmation banner → back to list with updated status

**F-03 Content drafting and preview:**
`CMS-SHELL-01` → `CMS-F03-01` (content list) → `[ Create new item ]` → `CMS-F03-02` (editor) → edit `SAMPLE TITLE`/`SAMPLE body` → `[ Preview ]` → `CMS-F03-03` → `[ Back to editor ]` → `[ Save draft ]`

**F-04 Review and approval:**
`CMS-SHELL-01` → `CMS-F04-01` (review queue) → `[ Review ]` → `CMS-F04-02` → `[ Approve ]` / `[ Return ]` → `[ Confirm decision ]` → confirmation banner → queue refreshed

**F-05 Scheduling and publication:**
`CMS-F03-02` → schedule publication → `CMS-F05-01` → date/time `SAMPLE IST` → `[ Schedule / Save ]` → `CMS-F05-02` status view shows `Scheduled`

**F-06 Media management:**
`CMS-SHELL-01` → `CMS-F06-01` (media library) → `[ Upload ]` → `CMS-F06-02` → `[ Choose files ]` → `SAMPLE-image-01.jpg` → `[ Done / Upload ]` → library updated → click thumb → `CMS-F06-03` asset detail → `[ Save metadata ]`

**F-08 Administrative access (conditional — only if `OQ-01`/`OQ-08` require):**
`CMS-SHELL-01` → `CMS-F08-01` user list / `CMS-F08-03` audit log (read-only, no secrets)

---

## 4. Prototype interactions to demonstrate

| Interaction | Screens | Requirement |
| --- | --- | --- |
| Form validation error + summary + focus | PUB-09, CMS-F02-02, CMS-F04-02, CMS-F05-01 | INTX-04, INTX-05 |
| Submit disabled/in-flight during submission | PUB-09, CMS-F06-02 | INTX-06 |
| Error banner not toast-only | PUB-09, CMS-F02-02 | INTX-11 |
| Success banner remains visible until dismissed | CMS-F02-02, CMS-F04-02 | INTX-12 |
| Confirmation dialog names object/action | CMS-F04-02, CMS-F06-03 (delete) | INTX-13, INTX-14 |
| Access-denied generic message | CMS-A04 (direct URL attempt) | INTX-36, INTX-38 |
| Focus trap on drawer/dialog; Escape closes | CMS shell drawer, CMS-F05-01, CMS-F06-02 | INTX-19 |
| Skip link first focusable | All public + CMS pages | INTX-16 |
| Status labels text + shape/colour | CMS-F02-01, CMS-F02-02, CMS-F04-01, CMS-F05-02 | INTX-28, INTX-29 |
| Dates in IST | CMS-F02-02, CMS-F04-01, CMS-F05-01, CMS-F05-02 | INTX-31, LOC-03 |
| Enquiry ≠ confirmed booking banner | PUB-09 success, CMS-F02-02 | INTX-34 |

---

## 5. Prototype test checklist

| # | Check | Pass criteria |
| --- | --- | --- |
| 1 | Public enquiry end-to-end (F-01) | Visitor can reach PUB-09 from homepage, submit, see validation errors on empty submit, correct and resubmit, reach success page stating "not a confirmed booking" |
| 2 | Auth + MFA (F-07) | Sign in accepts SAMPLE creds, generic error on invalid creds, MFA challenge reachable, shell reached after verify |
| 3 | Staff enquiry handling (F-02) | List shows SAMPLE records, detail opens, status change saved with confirmation banner, status reflected in list |
| 4 | Content draft → preview (F-03) | Editor saves draft, preview opens and is labelled "Preview — not published", return to editor works |
| 5 | Review decision (F-04) | Queue shows Pending Review items, Approve/Return with confirmation, queue refreshes |
| 6 | Scheduling (F-05) | Date/time in IST saved, status view shows Scheduled |
| 7 | Media upload (F-06) | Upload dialog accepts SAMPLE file, library reflects upload, asset detail opens and metadata saves |
| 8 | Access denied (security) | Direct URL to restricted surface shows generic denial, no record-existence disclosure |
| 9 | Keyboard + focus | All journeys operable by keyboard; focus visible; skip link first; dialogs trap focus; Escape closes |
| 10 | Responsive (mobile/desktop) | All critical screens usable at 320px mobile width and 1024px+ desktop; no horizontal page scroll at 320px |
| 11 | No invented content | All data labelled SAMPLE/CONTENT PENDING; no real hotel facts, prices, contacts, or personal data |
| 12 | No production services | No connection to Supabase/Cloudflare/payment; no real customer data; no deployment |

---

## 6. Known limitations

| Limitation | Reason | Open question |
| --- | --- | --- |
| CMS surfaces are functional placeholders, not named modules | 13-module register missing | `OQ-01` |
| Role-specific navigation sets and permissions not finalized | Role/permission matrix missing | `OQ-02` |
| Enquiry field list/formats not defined | Field specification missing | `OQ-03` |
| Notification templates/channels not defined | Notification policy missing | `OQ-04` |
| Status transitions/actors not defined | Transition rules missing | `OQ-05` |
| MFA methods/enrolment sequence not defined | MFA policy missing | `OQ-06` |
| Session/account provisioning policy not defined | Auth policy missing | `OQ-07` |
| Audit scope not defined | Audit questions missing | `OQ-08` |
| Media limits/formats not defined | Media capability scope missing | `OQ-11`, `OQ-25` |
| Detail-view model not approved | Detail views only as proposed template | `OQ-13` |
| Integration providers/scope not defined | Map/enquiry routing/social touchpoints partial | `OQ-15`, `OQ-19`, `OQ-20` |
| No clickable code prototype produced | Zero-budget; no design tool approved; development not authorized | `OQ-12`; separate dev approval required |

**Prototype medium:** The clickable prototype is specified here as an annotated interaction map (screen → screen, states, branches) in Markdown. If the owner requires an actual clickable artefact (e.g., exported from a free design tool), that must be approved and produced within zero-budget constraints; otherwise this document serves as the prototype specification for Stage 8 handoff.

---

## 7. Gate 7 stop point and approval request

**Stage 7 deliverable is complete:** prototype scope (8 flows), clickable interaction map, interactions to demonstrate, test checklist, known limitations, all in Direction C with `SAMPLE` data only.

**Approval requested at Gate 7**
1. Approve, amend, or reject the prototype scope and interaction map.
2. Confirm the Markdown interaction-map format is acceptable as the prototype specification (zero-budget; no design tool approved).
3. Confirm whether an actual clickable artefact is required before Stage 8, and if so, within what zero-budget medium.

**Stop point:** Stage 8 design handoff (Prompt 9 — final screen inventory, component specs, tokens, responsive rules, interaction contracts, accessibility checklist, assets inventory, traceability, unresolved issues) is NOT started until Gate 7 approval. Development readiness (Prompt 10) and any development task (Prompt 11) require separate explicit authorization; no application code has been written.
