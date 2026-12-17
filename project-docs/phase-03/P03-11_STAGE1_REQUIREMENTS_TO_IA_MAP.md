# Phase 03 — Stage 1 Requirements-to-IA Map

**Document ID:** GG-P03-IA-MAP-001  
**Status:** DRAFT FOR OWNER REVIEW — Gate 1 input (NOT APPROVED)  
**Date:** 2026-12-16  
**Companion document:** `P03-10_INFORMATION_ARCHITECTURE.md` (IA) and `P03-01_REQUIREMENTS_TRACEABILITY_MATRIX.md` (source trace IDs)

**Purpose:** Map every approved requirement captured in the traceability matrix to its Stage 1 information-architecture destination: a public page, a proposed detail view, a global/CMS shell element, an authentication/access screen, a Stage 2 flow, or a documented system behaviour. This is the Stage 1 (IA) coverage check required by Prompt 2 and by `04` Stage 1 / required design quality checks.

## Reading notes

- Trace IDs (`GG-TR-*`) are the same identifiers established in `P03-01_REQUIREMENTS_TRACEABILITY_MATRIX.md`; they do not introduce new requirements.
- IA destinations: `PUB-xx` approved page, `PVD-xx` proposed detail view (pending OQ-13), `SHELL` global public shell, `CMS-Axx` auth/access screen, `CMS-SHELL` authenticated CMS shell, `FLOW-S2` owned by Stage 2 user flows, `SYS` documented system behaviour (not a UI screen), `D0` architecture/development-readiness item, `GOV` governance/constraint, `OUT` explicitly out of scope.
- Status vocabulary: `MAPPED` = destination assigned at IA level; `MAPPED — PARTIAL` = some destination assigned, remainder depends on a pending stage/decision; `BLOCKED` = destination cannot be finalized until named OQ resolves; `DEFERRED` = belongs to D0/architecture or later development stage; `OUT OF SCOPE` = negative constraint maintained.

---

## 1. Public pages and navigation

| Trace ID(s) | Requirement summary | IA destination(s) | Kind | Status |
| --- | --- | --- | --- | --- |
| GG-TR-PAGE-01 | Home | PUB-01 | Public page | MAPPED |
| GG-TR-PAGE-02 | About | PUB-02 | Public page | MAPPED |
| GG-TR-PAGE-03 | Rooms | PUB-03 (+ PVD-01 proposed) | Public page | MAPPED — PARTIAL (PVD-01 pending OQ-13) |
| GG-TR-PAGE-04 | Dining | PUB-04 (+ PVD-02 proposed) | Public page | MAPPED — PARTIAL (PVD-02 pending OQ-13) |
| GG-TR-PAGE-05 | Events | PUB-05 (+ PVD-03 proposed) | Public page | MAPPED — PARTIAL (PVD-03 pending OQ-13) |
| GG-TR-PAGE-06 | Gallery | PUB-06 (+ PVD-04 proposed) | Public page | MAPPED — PARTIAL (PVD-04 pending OQ-13) |
| GG-TR-PAGE-07 | Offers | PUB-07 (+ PVD-05 proposed) | Public page | MAPPED — PARTIAL (PVD-05 pending OQ-13) |
| GG-TR-PAGE-08 | Contact | PUB-08 | Public page | MAPPED |
| GG-TR-PAGE-09 | Booking | PUB-09 | Public page | MAPPED |
| GG-TR-PAGE-10 | Reviews | PUB-10 | Public page | MAPPED |
| GG-TR-PAGE-11 | No add/remove/merge/rename of top-level pages; reusable sections and detail views map back | §3.1 fixed page list; §3.2 sitemap; §3.5 detail views mapped to parent pages | GOV / IA rule | MAPPED |
| GG-TR-PAGE-12 | Reusable sections/detail views require approval | PVD-01..05 marked PROPOSED; section fallback documented | Proposed detail | BLOCKED (OQ-13) |
| GG-TR-PAGE-13 | Responsive desktop/tablet/mobile across public pages | SHELL + PUB-01..10; §6.3 checklist | System/design rule | MAPPED — PARTIAL (layout specs in later stages) |

---

## 2. Booking enquiry workflow

| Trace ID(s) | Requirement summary | IA destination(s) | Kind | Status |
| --- | --- | --- | --- | --- |
| GG-TR-BOOK-01 | Website supports booking enquiries only | PUB-09; global CTA (SHELL); no other transaction surfaces | Public page / shell | MAPPED |
| GG-TR-BOOK-02 | No payment processing or automatic availability guarantee | PUB-09 + all PUB pages (negative constraint); §3.3 CTA wording | GOV / negative constraint | MAPPED |
| GG-TR-BOOK-03 | Six approved enquiry statuses | CMS shell/workspace for enquiry module (slot M-unknown; `OQ-01`); shared status vocabulary (§4) | CMS surface (module blocked) | BLOCKED (OQ-01) for module mapping; vocabulary MAPPED |
| GG-TR-BOOK-04 | UI distinguishes enquiry from confirmed booking for visitors and staff | PUB-09 + success state; global CTA wording; staff enquiry detail view (module pending OQ-01) | Public page + CMS surface | MAPPED — PARTIAL (staff surface blocked OQ-01) |
| GG-TR-BOOK-05 | Enquiry fields and validation rules | PUB-09 form section; exact fields/validation PENDING | Public page | BLOCKED (OQ-03) for field-level mapping |
| GG-TR-BOOK-06 | Notification templates and recipients | FLOW-S2 interaction spec; no screen yet | Flow | BLOCKED (OQ-04) |
| GG-TR-BOOK-07 | Status-transition permissions | FLOW-S2 state diagram; CMS enquiry actions (module pending OQ-01) | Flow / CMS surface | BLOCKED (OQ-02, OQ-05) |
| GG-TR-BOOK-08 | Enquiry ≠ confirmed reservation unless staff changes status | PUB-09 copy/success state; staff detail view; §3.3 CTA labels | GOV / public page | MAPPED |
| GG-TR-BOOK-09 | Payment gateway excluded | All pages/forms negative check | OUT OF SCOPE | OUT OF SCOPE — negative check |
| GG-TR-BOOK-10 | Accessible labels, validation, errors on booking form | PUB-09 + §6.2 checklist | Design rule | MAPPED — PARTIAL (pattern detail Stage 2/3) |
| GG-TR-BOOK-11 | Empty/loading/error/success states for booking | PUB-09 states (system states, not new pages) | System state | MAPPED — PARTIAL (design Stage 3/6) |
| GG-TR-BOOK-12 | Staff enquiry handling flow with integration touchpoints | FLOW-S2; touchpoint scope PENDING `OQ-19`/`OQ-20` | Flow | MAPPED — PARTIAL |

---

## 3. Editorial and publishing workflow

| Trace ID(s) | Requirement summary | IA destination(s) | Kind | Status |
| --- | --- | --- | --- | --- |
| GG-TR-PUB-01 | Draft content | CMS content workspace (module pending OQ-01); FLOW-S2 | CMS flow | MAPPED — PARTIAL (module blocked) |
| GG-TR-PUB-02 | Preview | CMS preview surface (module pending OQ-01); FLOW-S2 | CMS flow | MAPPED — PARTIAL (module blocked) |
| GG-TR-PUB-03 | Submit for approval/review; approve or return | CMS review surface (module pending OQ-01); FLOW-S2 | CMS flow | BLOCKED (OQ-05) for transitions/permissions |
| GG-TR-PUB-04 | Schedule publication; publish at scheduled time | CMS scheduling surface (module pending OQ-01); FLOW-S2 | CMS flow | BLOCKED (OQ-05) for transition permissions; module blocked OQ-01 |
| GG-TR-PUB-05 | Revisions/history | CMS revision-history surface (module pending OQ-01); FLOW-S2 | CMS flow | BLOCKED (OQ-01, OQ-05) |
| GG-TR-PUB-06 | Automatic unpublishing where configured | CMS status/scheduling surface; FLOW-S2; PUB page unpublish behaviour is system | System behaviour | BLOCKED (OQ-05) for configuration conditions |
| GG-TR-PUB-07 | UI distinguishes draft, pending review, approved, scheduled, published, unpublished | Shared status vocabulary across CMS shell/modules (§4); Stage 5 component | Design system/CMS | MAPPED — PARTIAL (module placement blocked OQ-01) |
| GG-TR-PUB-08 | Exact editorial transitions and permissions | FLOW-S2 stage-transition diagram | Flow | BLOCKED (OQ-05) |
| GG-TR-PUB-09 | Failed scheduled jobs observable and recoverable | D6 operational behaviour | D0 | DEFERRED (D0/D6) |
| GG-TR-PUB-10 | IST timezone behaviour | Annotation rule across CMS/status surfaces (§4) | System/design rule | MAPPED — annotation detail Stage 2/6 |

---

## 4. Capability areas and the 13-module register

| Trace ID(s) | Requirement summary | IA destination(s) | Kind | Status |
| --- | --- | --- | --- | --- |
| GG-TR-CMS-01 | Hybrid CMS editor | CMS module workspace — module identity pending OQ-01 | CMS module surface | BLOCKED (OQ-01) |
| GG-TR-CMS-02 | Professional media management | CMS module workspace; media object in §4 conceptual hierarchy | CMS module surface | BLOCKED (OQ-01, OQ-11) |
| GG-TR-CMS-03 | Advanced analytics | CMS module workspace; data scope pending OQ-11; public analytics touchpoint via approved Analytics category (OQ-19/OQ-20) | CMS module surface | BLOCKED (OQ-01, OQ-11, OQ-25) |
| GG-TR-CMS-04 | Advanced booking-enquiry/CRM workflow | CMS enquiry workflow surface + PUB-09 intake; FLOW-S2 | CMS flow | MAPPED — PARTIAL (module mapping OQ-01; statuses/transitions OQ-03..05) |
| GG-TR-CMS-05 | Basic SEO management | CMS module workspace; page-level metadata concept in §4; field scope pending OQ-11 | CMS module surface | BLOCKED (OQ-01, OQ-11) |
| GG-TR-CMS-06 | RBAC | CMS shell visibility + CMS-A04 permission-denied state; FLOW-S2 | CMS shell / flow | BLOCKED (OQ-02) |
| GG-TR-CMS-07 | Email/password authentication | CMS-A01 sign-in | Auth screen | MAPPED — PARTIAL (policy details OQ-06/OQ-07) |
| GG-TR-CMS-08 | Google authentication | CMS-A01 sign-in option | Auth screen | MAPPED — PARTIAL (account policy OQ-07) |
| GG-TR-CMS-09 | MFA | CMS-A02 MFA challenge/enrolment (+ recovery surface if approved) | Auth screen | MAPPED to screen; flows BLOCKED (OQ-06) |
| GG-TR-CMS-10 | Secure sessions and login protection | CMS-A05 session-expired state; security policy D0 | Auth/system | DEFERRED (D0 policy); visible states MAPPED |
| GG-TR-CMS-11 | Activity/audit logs | Viewer surface only if audit is a module in the register (`OQ-01`); viewer roles `OQ-08` | CMS surface | BLOCKED (OQ-01, OQ-08) |
| GG-TR-CMS-12 | Input validation and secure file uploads | PUB-09 form; CMS media upload surface (module pending OQ-01); FLOW-S2 | Public + CMS surfaces | MAPPED — PARTIAL (limits OQ-11/OQ-25) |
| GG-TR-CMS-13 | Advanced backup and recovery | Operational system behaviour; admin status surface only if register requires | D0/sys | DEFERRED (D0) |
| GG-TR-CMS-14 | Preview, approval, scheduled publishing, revisions, auto-unpublish | Same destinations as GG-TR-PUB-01..08 | CMS flows | MAPPED — PARTIAL / BLOCKED as per PUB rows |
| GG-TR-CMS-15 | Authoritative 13 CMS module names/definitions | CMS primary navigation (§5.2) and sitemap | CMS navigation | BLOCKED (OQ-01) |
| GG-TR-MOD-01..13 | Thirteen reserved module slots (placeholders only, not a register) | M01–M13 unnamed slots in CMS navigation diagram (§5.2) | CMS navigation placeholder | BLOCKED (OQ-01) |

---

## 5. Approved integration categories

| Trace ID(s) | Requirement summary | IA destination(s) | Kind | Status |
| --- | --- | --- | --- | --- |
| GG-TR-INT-01 | WhatsApp category | Generic integration touchpoint on FLOW-S2 (e.g., contact/enquiry surfaces); functional scope pending OQ-20 | System/integration touchpoint | MAPPED — PARTIAL (OQ-19, OQ-20) |
| GG-TR-INT-02 | Email category | Enquiry notifications (FLOW-S2); auth-related emails implied by auth policy — scope pending OQ-20 | Integration touchpoint | MAPPED — PARTIAL (OQ-19, OQ-20) |
| GG-TR-INT-03 | Maps category | PUB-08 Contact location/map surface (and optional Home location summary); provider pending | Public page touchpoint | MAPPED — PARTIAL (OQ-19, OQ-20) |
| GG-TR-INT-04 | Analytics category | Public analytics touchpoint + CMS analytics module (module pending OQ-01); consent pending OQ-18 | System touchpoint / CMS | MAPPED — PARTIAL (OQ-01, OQ-11, OQ-18, OQ-19, OQ-20, OQ-25) |
| GG-TR-INT-05 | Search category | Search surface on public site or CMS — scope pending OQ-20; no search UI placed in IA until then | TBD | BLOCKED (OQ-20) |
| GG-TR-INT-06 | Calendar category | Integration touchpoint on FLOW-S2 — what syncs pending OQ-20 | TBD | BLOCKED (OQ-20) |
| GG-TR-INT-07 | Social category | Global footer social links (PUB shell) and/or public page feed — scope pending OQ-20 | Shell / public touchpoint | MAPPED — PARTIAL (OQ-19, OQ-20) |
| GG-TR-INT-08 | No other integrations approved | All IA surfaces; negative constraint | GOV | MAPPED |
| GG-TR-INT-09 | Per-integration documentation before implementation | OQ register + Stage 2 interaction spec / D0 contracts | GOV / D0 | BLOCKED (OQ-19, OQ-20) |
| GG-TR-INT-10 | Integration failure must not corrupt core records; fallback states | FLOW-S2; fail-safe system states | System/flow | MAPPED — PARTIAL (OQ-21) |
| GG-TR-INT-11 | Payment gateway excluded | All IA surfaces | OUT OF SCOPE | OUT OF SCOPE — negative check |

---

## 6. Authentication, access, and security (design-relevant)

| Trace ID(s) | Requirement summary | IA destination(s) | Kind | Status |
| --- | --- | --- | --- | --- |
| GG-TR-AUTH-01 | Both email/password and Google authentication required | CMS-A01 sign-in (both options present) | Auth screen | MAPPED |
| GG-TR-AUTH-02 | MFA required | CMS-A02 challenge/enrolment + recovery (if approved) | Auth screen | MAPPED — PARTIAL (OQ-06) |
| GG-TR-AUTH-03 | Do not assume final role matrix or MFA enforcement policy | No role-specific IA assumed; references OQ-02, OQ-06 | GOV | MAPPED |
| GG-TR-AUTH-04 | Three provisional groups only; no additional roles assumed | §2 user groups; §5.3 permission-aware navigation | GOV / IA | MAPPED |
| GG-TR-SEC-01 | Least privilege; server/database enforcement; hiding UI is not authorization | CMS-SHELL + CMS-A04; Stage 8 annotations | System rule | MAPPED (annotation later) |
| GG-TR-SEC-02 | Never expose secrets in browser, source, logs, screenshots | All IA surfaces; §5.3 note | GOV | MAPPED |
| GG-TR-SEC-03 | Validate/sanitize untrusted input | PUB-09 + CMS forms (Stage 2/5) | Design/system rule | MAPPED — pattern detail later |
| GG-TR-SEC-04 | Restrict file type, size, upload permissions | CMS media upload surface (module pending OQ-01); FLOW-S2 | CMS surface | BLOCKED (OQ-01) for placement; rule MAPPED |
| GG-TR-SEC-05 | Protect auth/session; secure cookie/session settings | CMS-A01/A02/A05 states + D0 policy | D0 / auth | DEFERRED (D0 policy); state placeholders MAPPED |
| GG-TR-SEC-06 | Security event logging without secrets; minimise PII | Audit/activity surface only if module in register; PUB-09 minimal-field principle | System rule | MAPPED — PARTIAL (OQ-01, OQ-08) |
| GG-TR-SEC-07 | Document data retention, deletion, access policies | D0 documentation; policy copy placement pending OQ-17 | D0 | DEFERRED (D0) |
| GG-TR-SEC-08 | Fail safely on authorization/integration/validation failure | CMS-A04, error states on PUB-09, FLOW-S2 failure branches | System states | MAPPED — PARTIAL (Stage 2/3 detail) |
| GG-TR-SEC-09 | Test permitted and denied paths; RLS with realistic roles; no production PII in fixtures | FLOW-S2 permission-denied branches; Stage 7 checklist | GOV / later QA | MAPPED — CADENCE later (OQ-02) |

---

## 7. Backup, localization, accessibility, and quality

| Trace ID(s) | Requirement summary | IA destination(s) | Kind | Status |
| --- | --- | --- | --- | --- |
| GG-TR-BKP-01 | Advanced backup and recovery capability | D0/ops system behaviour | D0 | DEFERRED (D0) |
| GG-TR-BKP-02 | Preferred RPO 24 hours | D0/ops | D0 | DEFERRED (D0) |
| GG-TR-BKP-03 | Independent external encrypted backup | D0/ops | D0 | DEFERRED (D0) |
| GG-TR-BKP-04 | Backup verification, restore testing, access, retention, alerts, recovery steps | D0/ops runbook; no UI assumed | D0 | DEFERRED (D0) |
| GG-TR-BKP-05 | Retention/RTO/provider to be confirmed | OQ-22 | GOV | BLOCKED (OQ-22) |
| GG-TR-A11Y-01 | Keyboard access and visible focus | §6.1 checklist; SHELL + all PUB/CMS | Design rule | MAPPED — detail Stage 2/3/5/6 |
| GG-TR-A11Y-02 | Semantic structure and clear labels | §6.1; proposed heading outlines §3.4 | Design rule | MAPPED — detail Stage 3/5 |
| GG-TR-A11Y-03 | Sufficient contrast | §6; Stage 5 token rules | Design rule | MAPPED — values Stage 5 |
| GG-TR-A11Y-04 | Readable typography | §6; Stage 5 | Design rule | MAPPED — values Stage 5 |
| GG-TR-A11Y-05 | Accessible validation and error messages | §6.2; PUB-09 form states | Design rule | MAPPED — pattern Stage 2/5/6 |
| GG-TR-A11Y-06 | Touch-friendly mobile controls | §6.1 mobile nav + controls checklist | Design rule | MAPPED — sizes Stage 3/5 |
| GG-TR-A11Y-07 | Responsive layouts across devices | §6.3; all PUB/CMS | Design rule | MAPPED |
| GG-TR-A11Y-08 | WCAG 2.2 AA target as quality target, not certification | §6 intro; Stage 8 QA checklist | GOV | MAPPED |
| GG-TR-LOC-01 | English | All IA copy/annotations | GOV | MAPPED |
| GG-TR-LOC-02 | INR where prices displayed | PUB-03/07 sample content; Stage 6 annotations | Design rule | MAPPED — applies later where prices shown |
| GG-TR-LOC-03 | IST timezone | CMS scheduling/status/timeline annotations (§4) | Design rule | MAPPED — annotation detail Stage 2/6 |

---

## 8. Outcomes, budget, and non-goals

| Trace ID(s) | Requirement summary | IA destination(s) | Kind | Status |
| --- | --- | --- | --- | --- |
| GG-TR-BR-01 | Present Grand Gardenia professionally | Visual direction Stage 4; public shell/pages | Design goal | MAPPED — execution later |
| GG-TR-BR-02 | Easy information discovery desktop/mobile | §3.3 navigation model; sitemap §3.2 | IA / shell | MAPPED |
| GG-TR-BR-03 | Visitors submit booking enquiries | PUB-09; global CTA → PUB-09; FLOW-S2 | Public page / flow | MAPPED |
| GG-TR-BR-04 | Authorized staff secure CMS for approved content/enquiries | CMS-A01..A06 + CMS-SHELL + 13 modules (pending OQ-01) | CMS shell/modules | MAPPED — PARTIAL (module mapping OQ-01, roles OQ-02) |
| GG-TR-BR-05 | Editorial drafts, review, approval, scheduling, publishing | CMS content surfaces (pending OQ-01); FLOW-S2 | CMS flow | MAPPED — PARTIAL / BLOCKED (OQ-01, OQ-05) |
| GG-TR-BR-06 | Media management, basic SEO, advanced analytics | CMS module workspaces (pending OQ-01 and scope OQ-11) | CMS modules | BLOCKED (OQ-01, OQ-11) |
| GG-TR-BR-07 | Zero operating cost subject to verified limits | Constraint on all IA choices; OQ-25 verification | GOV | MAPPED — verification pending |
| GG-TR-BUD-01 | Verify free-tier terms before selecting services/assets | GOV; applies at Stage 4 asset choices and D0 | GOV / D0 | DEFERRED (D0) for services; active for design assets |
| GG-TR-BUD-02 | No paid services/charges/billing; report trade-off if requirement cannot be met at zero cost | GOV | GOV | MAPPED |
| GG-TR-NG-01 | Online payment collection excluded | All surfaces | OUT OF SCOPE | OUT OF SCOPE — negative check |
| GG-TR-NG-02 | No unapproved integrations or paid services | All surfaces | GOV | MAPPED |
| GG-TR-NG-03 | No silent expansion of page list or CMS scope | §3.1 fixed list; §3.5 proposed detail views gated by OQ-13; §5.2 unnamed module slots | GOV | MAPPED |
| GG-TR-NG-04 | No fabricated hotel content; sample content labelled | §3.4 `CONTENT PENDING` and `SAMPLE` labels; §1 scope notes | GOV | MAPPED |

---

## 9. Architecture, technology, and workflow items (outside IA delivery)

| Trace ID(s) | Requirement summary | IA destination(s) | Kind | Status |
| --- | --- | --- | --- | --- |
| GG-TR-ARCH-01 | Approved technology direction | Constraint only; no IA decision depends on unverified capability | D0 | DEFERRED (D0) |
| GG-TR-ARCH-02 | System context diagram | D0 | D0 | DEFERRED (D0) |
| GG-TR-ARCH-03 | Container/component architecture | D0 | D0 | DEFERRED (D0) |
| GG-TR-ARCH-04 | Frontend route and rendering strategy | Proposed routes in §3.1/§3.5 are labels only; final routes D0 | D0 | DEFERRED (D0) |
| GG-TR-ARCH-05 | Supabase schema and relationship model | Conceptual hierarchy §4 only; schema D0 | D0 | DEFERRED (D0) |
| GG-TR-ARCH-06 | RLS policy matrix | D0 | D0 | DEFERRED (D0) |
| GG-TR-ARCH-07 | Authentication and MFA enforcement design | D0; informs CMS-A01/A02/A03 | D0 | DEFERRED (D0) |
| GG-TR-ARCH-08 | Role/permission matrix | Required for §5.3 permission-aware CMS IA; tracked OQ-02 | D0 | DEFERRED (D0) + BLOCKED (OQ-02) |
| GG-TR-ARCH-09 | API/server-action contracts | D0 | D0 | DEFERRED (D0) |
| GG-TR-ARCH-10 | Integration data-flow diagrams | D0 | D0 | DEFERRED (D0) |
| GG-TR-ARCH-11 | Error handling and retry strategy | D0; IA records system states §3.6 | D0 | DEFERRED (D0) |
| GG-TR-ARCH-12 | Logging and audit-event specification | D0; audit UI only if module exists | D0 | DEFERRED (D0) |
| GG-TR-ARCH-13 | Backup/restore runbook | D0 | D0 | DEFERRED (D0) |
| GG-TR-ARCH-14 | Environment and secret-management plan | D0 | D0 | DEFERRED (D0) |
| GG-TR-ARCH-15 | Deployment topology and rollback plan | D0 | D0 | DEFERRED (D0) |
| GG-TR-ARCH-16 | Free-tier limits and capacity assumptions | D0; OQ-25 verification; constrains IA media/analytics assumptions | D0 | DEFERRED (D0) + pending OQ-25 |
| GG-TR-WF-01 | Phase 03 stages/gates and deliverables | Stage 1 stops at Gate 1; later stages not started | GOV | MAPPED |
| GG-TR-WF-02 | Required design quality checks | §6 checklist; no unapproved scope introduced in IA | GOV | MAPPED |
| GG-TR-WF-03 | Source hierarchy, one task at a time, response format | Task process | GOV | MAPPED |
| GG-TR-WF-04 | D0 requires approved hi-fi designs and prototype | Downstream expectation; not started | D0 | DEFERRED (D0) |
| GG-TR-WF-05 | No application development during design | Constraint | GOV | MAPPED |
| GG-TR-WF-06 | No paid services/accounts/DB/deployment without approval | Constraint | GOV | MAPPED |

---

## 10. Coverage summary

| Area | Trace rows mapped | Blocked | Partial | Deferred / out of scope |
| --- | --- | --- | --- | --- |
| Public pages | 13 | PAGE-12 | PAGE-03..07 (detail proposal), PAGE-13 | — |
| Booking | 12 | BOOK-05, 06, 07 | BOOK-04, 10, 11, 12 | BOOK-09 out of scope |
| Editorial/publishing | 10 | PUB-03, 04, 05, 06, 08 (transitions/register) | PUB-01, 02, 07, 10 | PUB-09 deferred D6 |
| Capabilities / modules | 16 | CMS-01, 02, 03, 05, 06, 11, 15, MOD slots | CMS-04, 07, 08, 12, 14 | CMS-10 policy D0, CMS-13 D0 |
| Integrations | 11 | INT-05, 06, 09 (scope/provider pending) | INT-01..04, 07, 10 | INT-08, 11 constraints/out of scope |
| Auth/security | 13 | CMS-06, SEC-04 placement, SEC-09 roles | AUTH-02, CMS-10/11, SEC-06, SEC-08 | SEC-05 policy, SEC-07 D0 |
| Backup/localization/a11y | 16 | BKP-05 | A11Y detail rows (later stages) | BKP-01..04 D0 |
| Outcomes/budget/non-goals | 13 | BR-06 | BR-04, BR-05, BR-07, BUD-01 | NG-01 out of scope |
| Architecture/downstream | 22 | ARCH-08, ARCH-16 verification | — | All D0 |
| **Total rows** | **126** | | | |

**Every trace ID in `P03-01_REQUIREMENTS_TRACEABILITY_MATRIX.md` has an IA destination in this map.** No requirement was dropped, renamed, or expanded. No IA destination was invented as an approved page or CMS module.

---

## 11. Gate 1 stop point

Stage 1 ends here. Stage 2 user journeys and flows (Prompt 3) remain **not started** pending Gate 1 approval of `P03-10_INFORMATION_ARCHITECTURE.md` and this map.
