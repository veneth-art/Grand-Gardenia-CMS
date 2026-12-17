# Phase 03 — Stage 8 Design Handoff: Part 3 — Assets Inventory, Traceability, Unresolved Issues

**Document ID:** GG-P03-HANDOFF-003  
**Status:** DRAFT FOR OWNER REVIEW — Gate 8 input (NOT APPROVED)  
**Date:** 2026-12-17  
**Phase / Stage:** Phase 03 — UI/UX Design / Stage 8 — Design Handoff  
**Task:** Prompt 9 — handoff deliverables (Part 3)  
**Basis:** `P03-01_REQUIREMENTS_TRACEABILITY_MATRIX.md`, `P03-02_OPEN_QUESTIONS_REGISTER.md`, `P03-32_STAGE3_WIREFRAME_TRACEABILITY.md`, Parts 1–2 of this handoff  
**Authorization:** Design documentation only. No code, no paid services, no deployment. Do not begin development.

---

## 7. Assets inventory

All assets are placeholders pending owner approval and zero-budget sourcing. No paid imagery, fonts, or services.

| Asset type | Item | Status | Sourcing constraint |
| --- | --- | --- | --- |
| Product mark / logo | `[ MARK: bold sans wordmark "SAMPLE" ]` | PLACEHOLDER | Zero-budget font candidate to be verified; no paid font service |
| Hero imagery | `( HERO MEDIA PLACEHOLDER )` per public page | PLACEHOLDER | Owner-approved image required; zero-budget source |
| Card/thumbnail imagery | `( IMAGE PLACEHOLDER )` on rooms/dining/events/gallery/offers cards | PLACEHOLDER | Owner-approved image required; media rights `PENDING OQ-10` |
| Gallery album thumbnails | `( IMAGE )` × 3+ per album | PLACEHOLDER | Media rights `PENDING OQ-10`; storage limits `PENDING OQ-25` |
| Lightbox large image | `( LARGE IMAGE PLACEHOLDER )` | PLACEHOLDER | As above |
| Favicon / touch icons | Not specified | NOT STARTED | Zero-budget; optional |
| Icon set | `[icon]` placeholders on controls | PLACEHOLDER | Zero-budget icon set to be selected; accessible names required |
| Font files | Sans-serif font candidate `SAMPLE` | NOT SELECTED | Zero-budget verification required before Stage 6 implementation |
| Colour values | Direction C tokens (illustrative hex) | PENDING refinement | Exact hex values subject to Stage 6 and owner confirmation; contrast verified AA |
| Sample data | `SAMPLE-REF-0001`, `SAMPLE Name`, `SAMPLE date`, etc. | PLACEHOLDER | Never to be used in production; `INTX-33`, `NG-04` |

**No paid assets included.** All asset sourcing must comply with the zero-budget policy (`GG-TR-BUD-01`, `GG-TR-BUD-02`, `GG-TR-NG-02`).

---

## 8. Requirement traceability summary

Every trace ID in `P03-01_REQUIREMENTS_TRACEABILITY_MATRIX.md` (126 rows) has a destination recorded in `P03-32_STAGE3_WIREFRAME_TRACEABILITY.md` and is carried into this handoff. Summary by area:

| Requirement area | Rows | Wired in handoff | Partial | Blocked | Deferred D0 | Out of scope |
| --- | --- | --- | --- | --- | --- | --- |
| Public pages (`PAGE-01..13`) | 13 | SHELL, PUB-01..10 | PVD-01..05 (`OQ-13`), PAGE-13 (responsive detail) | PAGE-12 (`OQ-13`) | — | — |
| Booking (`BOOK-01..12`) | 12 | PUB-09, SHELL, critical states | BOOK-04, 10, 11, 12 | BOOK-05 (`OQ-03`), BOOK-06 (`OQ-04`), BOOK-07 (`OQ-02`, `OQ-05`) | — | BOOK-09 (payment) |
| Editorial/publishing (`PUB-01..10`) | 10 | CMS-F03..F05 surfaces | PUB-01, 02, 07, 10 | PUB-03..06, 08 (`OQ-01`, `OQ-05`) | PUB-09 (D6 job failure) | — |
| Capabilities/modules (`CMS-01..15`, `MOD-01..13`) | 16 | CMS-SHELL-01, auth screens | CMS-04, 07, 08, 12, 14 | CMS-01, 02, 03, 05, 06, 11, 15, MOD slots (`OQ-01`) | CMS-10 policy D0, CMS-13 D0 | — |
| Integrations (`INT-01..11`) | 11 | PUB-08 map touchpoint, SHELL social | INT-01..04, 07, 10 | INT-05, 06, 09 (`OQ-20`) | — | INT-08, INT-11 (constraints/out) |
| Auth/security (`AUTH-01..04`, `SEC-01..09`) | 13 | CMS-A01..A06, shell, denial states | AUTH-02, CMS-10/11, SEC-06, 08 | CMS-06 (`OQ-02`), SEC-04 placement (`OQ-01`), SEC-09 roles (`OQ-02`) | SEC-05 policy D0, SEC-07 D0 | — |
| Backup/localization/a11y (`BKP`, `LOC`, `A11Y`) | 16 | All wireframes + a11y checklist | A11Y detail (later stages) | BKP-05 (`OQ-22`) | BKP-01..04 D0 | — |
| Outcomes/budget/non-goals (`BR`, `BUD`, `NG`) | 13 | All screens; `SAMPLE` labels | BR-04, 05, 07, BUD-01 | BR-06 (`OQ-01`, `OQ-11`) | — | NG-01 (payment) |
| Architecture/downstream (`ARCH`, `WF`) | 22 | Workflow constraints honoured | — | ARCH-08 (`OQ-02`), ARCH-16 verification (`OQ-25`) | All D0 | — |
| **Total** | **126** | | | | | |

**No requirement was dropped, renamed, or expanded.** Every non-wired requirement is recorded as Partial, Blocked by a named open question, Deferred D0, or Out of scope.

---

## 9. Unresolved issues (open questions)

| OQ | Question | Blocks in handoff |
| --- | --- | --- |
| OQ-01 | Authoritative 13 CMS module names/definitions/order/grouping | CMS module navigation, module-named screens, module placement for all CMS surfaces |
| OQ-02 | Final roles and permission matrix | Role-specific navigation, hidden-vs-disabled rules, role label in account menu |
| OQ-03 | Enquiry fields and validation rules | PUB-09 field-level detail, CMS-F02-02 field content |
| OQ-04 | Notification templates and recipients | Notification screens/preferences (none designed) |
| OQ-05 | Status transitions and actors | Workflow panel transition options, result states, expiry rules |
| OQ-06 | MFA enforcement/recovery policy | MFA methods/enrolment sequence, lockout copy, recovery screen existence |
| OQ-07 | Session/account provisioning policy | Session timeout, unsaved-work handling, Google domain restrictions |
| OQ-08 | Audit scope | Audit log view existence, fields, viewers, retention |
| OQ-11 | Capability scope of analytics/SEO/media | Media limits, formats, alt-text rules, SEO field scope |
| OQ-12 | Prototype/artefact format | Clickable prototype medium (Markdown interaction map vs tool export) |
| OQ-13 | Detail-view model | PVD-01..05 approved vs in-page sections |
| OQ-14 | Reviews source | Reviews content structure |
| OQ-15 | Contact/Event enquiry routing | Contact form scope, event enquiry route |
| OQ-17 | Placement of policy/legal content | Footer policy link placement, consent placement |
| OQ-18 | Consent/legal | Consent checkboxes, privacy notice wording |
| OQ-19 | Integration providers | Maps, WhatsApp, email providers |
| OQ-20 | Integration scope | Search, calendar, social feed scope |
| OQ-22 | Backup retention/RTO/provider | Backup runbook details |
| OQ-25 | Free-tier feasibility | Media storage/upload limits, analytics scope at zero cost |

**Gate 0 not formally passed** (`P03-00`); Stage 1–8 proceeded on owner instruction while blockers remain. `OQ-24` (version control) open — workspace is not a git repo.

---

## 10. Gate 8 stop point and handoff statement

**Stage 8 design handoff is complete:** screen inventory (34 screens), Direction C design tokens, component specifications, responsive rules, interaction contracts (INTX-01..52), accessibility checklist (28 checks), assets inventory (all zero-budget placeholders), requirement traceability (all 126 trace IDs accounted for), and unresolved issues (20 open questions).

**No application code has been written.** No paid service, account, database, or deployment exists or is authorized.

**Approval requested at Gate 8**
1. Accept the design handoff as complete for Phase 03 UI/UX design.
2. Acknowledge the unresolved issues list (20 open questions, primarily `OQ-01` CMS module register) as known gaps to be resolved before development.
3. Confirm no development work is authorized at this stage — Prompt 10 (development readiness) and Prompt 11 (one approved development task) require separate explicit authorization.

**After Gate 8:** Phase 03 design is complete. Any development task (Prompt 11) requires the owner to insert an exact task ID and description and provide explicit authorization. No code changes, installs, commits, pushes, merges, or deploys are authorized without that separate approval.
