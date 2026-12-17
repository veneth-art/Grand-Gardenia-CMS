# Phase 03 — Stage 3 Screen-to-Requirement Traceability

**Document ID:** GG-P03-WF-TRACE-001  
**Status:** DRAFT FOR OWNER REVIEW — Gate 3 input (NOT APPROVED)  
**Date:** 2026-12-16  
**Phase / Stage:** Phase 03 — UI/UX Design / Stage 3 — Wireframes  
**Task:** Prompt 4 — screen-to-requirement traceability deliverable (`04_UI_UX_DESIGN_WORKFLOW.md` Stage 3)  
**Companions:** `P03-10_INFORMATION_ARCHITECTURE.md`, `P03-11_STAGE1_REQUIREMENTS_TO_IA_MAP.md`, `P03-30_WIREFRAMES_PUBLIC.md`, `P03-31_WIREFRAMES_CMS.md`, `P03-22_SCREEN_INVENTORY_AND_INTERACTION_SPEC.md`

**Purpose:** Record where each approved requirement and each screen in the Stage 3 wireframes is covered, and where coverage is partial or blocked by an open question. Trace IDs (`GG-TR-*`) are the identifiers established in `P03-01_REQUIREMENTS_TRACEABILITY_MATRIX.md`; no new requirement is introduced here.

## Coverage vocabulary

| Term | Meaning |
| --- | --- |
| WIRED | Wireframe shows a screen or state for the requirement |
| PARTIAL | Some of the requirement is wireframed; remainder depends on a later stage or pending detail |
| BLOCKED | Wireframe cannot be completed until the named OQ resolves |
| DEFERRED D0 | Architecture / development-readiness item; no UI assumed |
| OUT | Explicitly out of scope (negative constraint) |

---

## 1. Public website screens (`P03-30_WIREFRAMES_PUBLIC.md`)

| Screen ID | Wireframe section | Flows | Requirement trace IDs | Status and notes |
| --- | --- | --- | --- | --- |
| SHELL | `P03-30` §2 | F-01 | GG-TR-PAGE-11, PAGE-13, BOOK-01, BOOK-02, BOOK-08, BR-02, A11Y-01..06, INT-07, NG-04 | PARTIAL — navigation grouping PROPOSED; footer/policy placement `OQ-17`; social links scope `OQ-20` |
| PUB-01 Home | §3.1 | F-01 | GG-TR-PAGE-01, BR-01, BR-02, NG-04, INT-03 (optional map summary), A11Y-07 | PARTIAL — content `OQ-10`; map integration `OQ-19`/`OQ-20` |
| PUB-02 About | §3.2 | — | GG-TR-PAGE-02, NG-04, A11Y-07 | PARTIAL — content `OQ-10` |
| PUB-03 Rooms | §3.3 | F-01 | GG-TR-PAGE-03, PAGE-12, LOC-02, NG-04 | PARTIAL — room data `OQ-10`; detail PVD-01 pending `OQ-13` |
| PUB-04 Dining | §3.4 | — | GG-TR-PAGE-04, NG-04, BOOK-01 | PARTIAL — venue data `OQ-10`; PVD-02 pending `OQ-13`; enquiry routing `OQ-15` |
| PUB-05 Events | §3.5 | F-01 | GG-TR-PAGE-05, BOOK-01, BOOK-12 | PARTIAL — event data `OQ-10`; PVD-03 pending `OQ-13`; enquiry route `OQ-15` |
| PUB-06 Gallery | §3.6 | — | GG-TR-PAGE-06, NG-04 | PARTIAL — media rights `OQ-10`; PVD-04 pending `OQ-13`; storage `OQ-25` |
| PUB-07 Offers | §3.7 | F-01 | GG-TR-PAGE-07, BOOK-01, BOOK-02, LOC-02, NG-04 | PARTIAL — offer data/prices `OQ-10`; expiry/scheduling rule `OQ-05`; PVD-05 pending `OQ-13` |
| PUB-08 Contact | §3.8 | F-01 (if form approved) | GG-TR-PAGE-08, INT-03, INT-10, NG-04 | PARTIAL — contact facts `OQ-10`; map `OQ-19`/`OQ-20`; form scope `OQ-15`; consent `OQ-18` |
| PUB-09 Booking enquiry | §3.9, §5.1, §5.2 | F-01 | GG-TR-PAGE-09, BOOK-01, BOOK-02, BOOK-04, BOOK-05, BOOK-08, BOOK-10, BOOK-11, BR-03, A11Y-05, SEC-03, SEC-08, NG-01 (excluded), LOC-01 | PARTIAL — fields/validation `OQ-03`; notifications `OQ-04`; consent `OQ-17`/`OQ-18`; server behaviour D0 |
| PUB-10 Reviews | §3.10 | — | GG-TR-PAGE-10, NG-04 | PARTIAL — review source `OQ-14`; content `OQ-10`; no submission UI assumed |

### 1.1 Proposed detail views (PROPOSED — pending `OQ-13`)

| Screen ID | Wireframe section | Requirement trace IDs | Status and fallback |
| --- | --- | --- | --- |
| PVD-01 Room detail | `P03-30` §4 template | GG-TR-PAGE-03, PAGE-12 | PROPOSED / BLOCKED `OQ-13`; fallback: in-page section within PUB-03 |
| PVD-02 Venue detail | §4 template | GG-TR-PAGE-04, PAGE-12 | PROPOSED / BLOCKED `OQ-13`; fallback: in-page section within PUB-04 |
| PVD-03 Event detail | §4 template | GG-TR-PAGE-05, PAGE-12, BOOK-01 | PROPOSED / BLOCKED `OQ-13`; fallback: in-page section within PUB-05 |
| PVD-04 Album detail | §4 template | GG-TR-PAGE-06, PAGE-12 | PROPOSED / BLOCKED `OQ-13`; fallback: in-page section within PUB-06 |
| PVD-05 Offer detail | §4 template | GG-TR-PAGE-07, PAGE-12, BOOK-01, LOC-02 | PROPOSED / BLOCKED `OQ-13`; fallback: in-page section within PUB-07 |

### 1.2 Public system states (not top-level pages)

| State | Wireframe section | Requirement trace IDs | Status |
| --- | --- | --- | --- |
| Booking validation error | `P03-30` §5.1 | GG-TR-BOOK-10, BOOK-11, A11Y-05 | WIRED — rules `OQ-03` |
| Enquiry success (not confirmed booking) | §5.2 | GG-TR-BOOK-04, BOOK-08, BOOK-11 | WIRED — wording/notification `OQ-04` |
| Listing empty state | §5.3 | GG-TR-BOOK-11, NG-04 | WIRED — applies to PUB-03/04/05/06/07/10 |
| Map integration unavailable | §5.4 | GG-TR-INT-03, INT-10 | WIRED — provider `OQ-19`/`OQ-20` |
| Generic not-found / error | §5.5 | GG-TR-SEC-08 (fail safe), ARCH-11 (D0) | WIRED — technical behaviour D0 |

---

## 2. CMS and access screens (`P03-31_WIREFRAMES_CMS.md`)

All CMS entries below carry `Module placement PENDING OQ-01` unless stated.

| Screen ID | Wireframe section | Flows | Requirement trace IDs | Status and notes |
| --- | --- | --- | --- | --- |
| CMS-A01 Sign in | `P03-31` §3.1 | F-07 | GG-TR-AUTH-01, AUTH-03, CMS-07, CMS-08, SEC-05 (D0), BR-04 | PARTIAL — policy/copy `OQ-07`; auth emails `OQ-20` |
| CMS-A02 MFA challenge/enrolment | §3.2 | F-07 | GG-TR-AUTH-02, AUTH-03, CMS-09, SEC-05 (D0) | PARTIAL — methods/sequence `OQ-06`; lockout `OQ-06`/`OQ-07` |
| CMS-A03 Recovery/account help (CONDITIONAL) | §3.3 | F-07 | GG-TR-AUTH-02, AUTH-03, CMS-09 | BLOCKED `OQ-06`/`OQ-07` — not designed unless policy requires |
| CMS-A04 Access denied | §3.4 | F-02, F-04, F-06, F-07, F-08 | GG-TR-CMS-06, SEC-01, SEC-08, AUTH-03, BR-04 | PARTIAL — role contexts `OQ-02` |
| CMS-A05 Session expired / signed out | §3.5 | F-07 | GG-TR-CMS-10, SEC-05 (D0), BR-04 | PARTIAL — session policy `OQ-07`; unsaved-work handling `OQ-07`/`OQ-11` |
| CMS-A06 Account menu | §3.6 | F-07 | GG-TR-CMS-10, BR-04 | WIRED — structural; extra settings scope not assumed |
| CMS-SHELL-01 Authenticated shell | §2 | F-02..F-08 | GG-TR-CMS-06, CMS-15, MOD-01..13, BR-04, SEC-01, SEC-02, A11Y-01, A11Y-02, A11Y-06, A11Y-07 | BLOCKED for named module navigation `OQ-01`; role-filtered variants `OQ-02` |
| CMS-F02-01 Enquiry list | §4.1 | F-02 | GG-TR-BOOK-03, BOOK-12, CMS-04, BR-04 | BLOCKED module placement `OQ-01`; columns/filters `OQ-01`/`OQ-05` |
| CMS-F02-02 Enquiry detail/status update | §4.2 | F-02 | GG-TR-BOOK-03, BOOK-04, BOOK-07, BOOK-12, CMS-04, SEC-01, SEC-08 | BLOCKED transitions/actors `OQ-05`, fields `OQ-03`, module `OQ-01` |
| CMS-F03-01 Content list/workspace entry | §5.1 | F-03 | GG-TR-CMS-01, PUB-01, BR-05, BR-06 | BLOCKED content types/module `OQ-01`; SEO field scope `OQ-11` |
| CMS-F03-02 Content editor | §5.2 | F-03, F-04 | GG-TR-CMS-01, PUB-01, SEC-03, SEC-08, BR-05 | BLOCKED fields/module `OQ-01`/`OQ-11`; workflow actions `OQ-05` |
| CMS-F03-03 Preview surface | §5.3 | F-03, F-04 | GG-TR-PUB-02, CMS-14, BR-05 | BLOCKED module `OQ-01`; rendering route D0 (`ARCH-04`) |
| CMS-F04-01 Review queue | §5.4 | F-04 | GG-TR-PUB-03, CMS-14, BR-05 | BLOCKED module `OQ-01`; permissions `OQ-02` |
| CMS-F04-02 Review detail/decision | §5.5 | F-04 | GG-TR-PUB-03, PUB-08, CMS-14, BR-05 | BLOCKED transitions/result states `OQ-05`, module `OQ-01` |
| CMS-F05-01 Scheduling panel/dialog | §5.6 | F-05 | GG-TR-PUB-04, PUB-10, CMS-14, LOC-03, BR-05 | BLOCKED schedule rules `OQ-05`, module `OQ-01` |
| CMS-F05-02 Scheduled/published status view | §5.7 | F-05 | GG-TR-PUB-04, PUB-06, PUB-07, PUB-09 (D6), CMS-14, LOC-03 | BLOCKED module `OQ-01`; job-failure presentation `OQ-05` + D0 |
| CMS-F06-01 Media library | §6.1 | F-06 | GG-TR-CMS-02, CMS-12, SEC-04, A11Y-08 (alt basis), BR-06 | BLOCKED module `OQ-01`; limits/types `OQ-11`/`OQ-25` |
| CMS-F06-02 Upload dialog/panel | §6.2 | F-06 | GG-TR-CMS-02, CMS-12, SEC-04, BR-06 | BLOCKED limits `OQ-11`/`OQ-25`; module `OQ-01` |
| CMS-F06-03 Asset detail/metadata | §6.3 | F-06 | GG-TR-CMS-02, CMS-12, SEC-04, SEC-06, BR-06 | BLOCKED metadata fields/delete rules `OQ-11`/`OQ-25`; module `OQ-01` |
| CMS-F08-01 User/access list (CONDITIONAL) | §7.1 | F-08 | GG-TR-CMS-06, AUTH-03, AUTH-04, BR-04 | BLOCKED existence/module `OQ-01`, roles `OQ-02` |
| CMS-F08-02 User/role assignment (CONDITIONAL) | §7.2 | F-08 | GG-TR-CMS-06, AUTH-03, AUTH-04, SEC-01 | BLOCKED roles/provisioning `OQ-02`/`OQ-07`, module `OQ-01` |
| CMS-F08-03 Audit/activity log view (CONDITIONAL) | §7.3 | F-08 | GG-TR-CMS-11, SEC-06, SEC-02, BR-04 | BLOCKED existence `OQ-01`, event fields/retention/viewers `OQ-08` |

---

## 3. Requirement-area coverage summary

| Requirement area (`P03-01`) | Wireframe destination(s) | Coverage |
| --- | --- | --- |
| Public pages `GG-TR-PAGE-01..13` | SHELL, PUB-01..10, PVD-01..05 (PROPOSED) | WIRED for 10 fixed pages; PARTIAL/BLOCKED for responsive detail (`PAGE-13` detail later), detail views (`PAGE-12`, `OQ-13`) |
| Booking `GG-TR-BOOK-01..12` | PUB-09, §5.1–5.2 states, SHELL, CMS-F02-01/02 | WIRED for enquiry-only journey; PARTIAL for fields (`OQ-03`), notifications (`OQ-04`), transitions (`OQ-05`), staff handling block (`OQ-01`); `BOOK-09` OUT |
| Editorial/publishing `GG-TR-PUB-01..10`, `CMS-14` | CMS-F03-01..03, F04-01/02, F05-01/02 | WIRED as state shapes; BLOCKED for module placement (`OQ-01`) and transitions/permissions (`OQ-05`); `PUB-09` job failure DEFERRED to D0/D6 |
| Capabilities/modules `GG-TR-CMS-01..15`, `MOD-01..13` | CMS-SHELL-01, CMS-F02..F06, conditional F08 surfaces | BLOCKED for named modules and module-specific screens (`OQ-01`); PARTIAL for RBAC (`OQ-02`), auth (`OQ-06`, `OQ-07`), audit (`OQ-08`), media (`OQ-11`, `OQ-25`); `CMS-13` backup DEFERRED D0; `CMS-15`/`MOD` only placeholder slots |
| Integrations `GG-TR-INT-01..11` | PUB-08 map, SHELL social, PUB-09 notification touchpoints, §5.4 fallback | PARTIAL — providers/scope `OQ-19`/`OQ-20`; search/calendar `INT-05`/`INT-06` BLOCKED `OQ-20`; `INT-08`/`INT-11` OUT/constraint |
| Auth/security `GG-TR-AUTH-01..04`, `SEC-01..09` | CMS-A01..A06, CMS-SHELL-01, CMS-A04, restricted CMS surfaces | WIRED for sign-in options, MFA shape, denial and session states; PARTIAL for policy (`OQ-06`, `OQ-07`); `SEC-05`/`SEC-07` policy DEFERRED D0 |
| Backup `GG-TR-BKP-01..05` | No UI assumed; system/ops only | DEFERRED D0; `BKP-05` BLOCKED `OQ-22` |
| Accessibility `GG-TR-A11Y-01..08` | All public and CMS wireframes (§6 in `P03-30`; §9 in `P03-31`) | PARTIAL — design rules applied in wireframes; detailed annotations/tokens Stage 5/6; QA in Stage 7/8 |
| Localisation `GG-TR-LOC-01..03` | All wireframes; PUB-07 offers INR; CMS scheduling/status in IST | WIRED as annotation rules; final format Stage 5 |
| Outcomes/budget/non-goals `BR-01..07`, `BUD`, `NG-01..04` | All wireframes; `SAMPLE`/`PENDING` labels throughout | WIRED as constraints; zero-cost verification `OQ-25`/D0; `NG-01` OUT |
| Architecture/workflow `ARCH-01..16`, `WF-01..06` | Not UI; flow/architecture documents | DEFERRED D0, except workflow constraints honoured (`WF-05`, `WF-06`) |

**No approved requirement has been dropped, renamed, or expanded by the wireframes.** Every requirement that is not wired is recorded as PARTIAL, BLOCKED by a named open question, DEFERRED D0, or OUT.

---

## 4. Interaction-rule application map (`P03-22` `INTX-01`–`INTX-52`)

| Rule range | Primary wireframe application | Notes |
| --- | --- | --- |
| INTX-01..09 Forms and validation | PUB-09 (§3.9, §5.1), PUB-08 conditional form, CMS-A01/A02/A03, CMS-F02-02, F03-02, F04-02, F05-01, F06-02, F06-03, F08-02 | Field-level rules and messages remain `PENDING OQ-03`/area-specific |
| INTX-10..15 Errors, notifications, feedback | PUB-09 states, all CMS banners/toasts/dialogs (`P03-31` §8.3–8.5) | Confirmation dialog pattern applied to approved destructive actions only |
| INTX-16..27 Navigation, dialogs, layout, loading/empty | SHELL (mobile menu), CMS-SHELL-01, drawers/dialogs, listings (§8.1/§8.2) | Skip link, focus management, skeleton rules wireframed as annotations |
| INTX-28..35 Status, dates, prices, preview, sample labels | CMS-F02/F03/F04/F05, PUB-07, PUB-09, all `SAMPLE` labels | Approved status vocabulary only; IST/INR rules annotated |
| INTX-36..42 Permissions and security UX | CMS-A04, CMS-SHELL-01, restricted actions on all CMS surfaces, §8.6 | Server-side enforcement annotated; hidden vs disabled per case decided Stage 6 |
| INTX-43..47 Media and upload | CMS-F06-01, F06-02, F06-03 | Limits and alt-text rules `PENDING OQ-11`/`OQ-25` |
| INTX-48..52 Responsive and accessibility baseline | All responsive tables in `P03-30` and `P03-31`; WCAG 2.2 AA target | Breakpoints and tokens Stage 5; verified Stage 7/8 |

---

## 5. Known coverage gaps at Gate 3

| Gap | Effect on traceability | Open question |
| --- | --- | --- |
| CMS module register absent | Module-named screens and module navigation not traceable; all CMS functional surfaces carry `Module placement PENDING OQ-01` | `OQ-01` |
| Role/permission matrix absent | Role-specific shell variants and action visibility not finalised | `OQ-02` |
| Enquiry field/validation rules absent | PUB-09 and CMS-F02-02 field-level coverage partial | `OQ-03` |
| Notification policy absent | No notification preference/template screens designed | `OQ-04` |
| Transition/actor rules absent | Workflow panels show placeholders only | `OQ-05` |
| MFA/session policy absent | A02/A03/A05 states partial | `OQ-06`, `OQ-07` |
| Audit scope absent | Audit view conditional only | `OQ-08` |
| Media limits/metadata absent | Upload/metadata state values partial | `OQ-11`, `OQ-25` |
| Detail-view model unapproved | PVD-01..05 only as proposed template with in-page fallback | `OQ-13` |
| Integration providers/scope absent | Map/enquiry routing/social/search touchpoints partial or absent | `OQ-15`, `OQ-19`, `OQ-20` |
| Consent/legal placement absent | Policy/footer and consent UI partial | `OQ-17`, `OQ-18` |
| No design tool or paid service approved | Wireframes delivered as ASCII in Markdown (format `PROPOSED`) | `OQ-12` |

---

## 6. Gate 3 statement

Stage 3 wireframes are complete for the **10 approved public pages**, the **proposed detail-view template**, the **public critical states**, the **CMS shell**, the **authentication/access screens**, and **flow-functional CMS surface shapes with shared states**. They are **partial/blocked** for module-named CMS screens and any detail dependent on the open questions above.

No Stage 4 visual direction work (Prompt 5) has started. Gate 3 approval is requested before any visual direction work begins.
