# Phase 03 — Requirements Traceability Matrix

**Document ID:** GG-P03-RTM-001  
**Status:** DRAFT FOR OWNER REVIEW (Gate 0 input)  
**Date:** 2026-12-16  
**Purpose:** Trace every approved requirement captured in the handoff documents to the Phase 03 deliverable, screen, flow, or documented system behaviour that will satisfy it, and to its verification method.

---

## 1. How to read this matrix

- **Trace IDs** (`GG-TR-*`) are identifiers assigned in this document for tracking only. They are derived from approved source text and do **not** create, rename, or expand requirements.
- **Source** cites the approved document and section.
- **Planned design owner** is the Phase 03 stage where the requirement is designed or documented. Where a requirement belongs to architecture, backend, or deployment rather than UI/UX, the design owner is marked `DEFERRED (D0)` or `D0/architecture` and the row is retained so nothing is silently dropped.
- **Status** vocabulary:
  - `PLANNED (Stage n)` — design deliverable scheduled in that stage; not yet produced.
  - `PLANNED (Stage n) — PARTIAL` — some portion can proceed; the rest is blocked by an open question.
  - `BLOCKED (OQ-xx)` — cannot be specified until the named question is resolved.
  - `DEFERRED (D0)` — not a Phase 03 deliverable; tracked for development readiness (`05` D0; `03` §2).
  - `OUT OF SCOPE` — explicitly excluded; retained for negative verification.

No row is marked complete or verified at kickoff. Status will be updated only as deliverables are produced and reviewed.

---

## 2. Public website pages and navigation

| Trace ID | Source | Approved requirement / constraint | Planned design owner | Planned verification | Status |
| --- | --- | --- | --- | --- | --- |
| GG-TR-PAGE-01 | `02` §1 | Public page: Home | Stage 1 IA, Stage 3 wireframe, Stage 6 hi-fi, Stage 7 prototype | Screen inventory entry; trace check at Stage 3/6 | PLANNED (Stages 1, 3, 6, 7) |
| GG-TR-PAGE-02 | `02` §1 | Public page: About | Same as above | Same as above | PLANNED (Stages 1, 3, 6, 7) |
| GG-TR-PAGE-03 | `02` §1 | Public page: Rooms | Same as above | Same as above | PLANNED (Stages 1, 3, 6, 7) |
| GG-TR-PAGE-04 | `02` §1 | Public page: Dining | Same as above | Same as above | PLANNED (Stages 1, 3, 6, 7) |
| GG-TR-PAGE-05 | `02` §1 | Public page: Events | Same as above | Same as above | PLANNED (Stages 1, 3, 6, 7) |
| GG-TR-PAGE-06 | `02` §1 | Public page: Gallery | Same as above | Same as above | PLANNED (Stages 1, 3, 6, 7) |
| GG-TR-PAGE-07 | `02` §1 | Public page: Offers | Same as above | Same as above | PLANNED (Stages 1, 3, 6, 7) |
| GG-TR-PAGE-08 | `02` §1 | Public page: Contact | Same as above | Same as above | PLANNED (Stages 1, 3, 6, 7) |
| GG-TR-PAGE-09 | `02` §1 | Public page: Booking | Same as above | Same as above | PLANNED (Stages 1, 3, 6, 7) |
| GG-TR-PAGE-10 | `02` §1 | Public page: Reviews | Same as above | Same as above | PLANNED (Stages 1, 3, 6, 7) |
| GG-TR-PAGE-11 | `02` §1 | Do not add, remove, merge, or rename top-level pages without approval; reusable sections and detail views must map back to the approved page structure | Stage 1 IA, Stage 8 QA | Owner review at Gate 1; design QA constraint check | PLANNED (Stage 1) |
| GG-TR-PAGE-12 | `02` §1; OQ-13 | Reusable sections and detail views (if proposed) are mapped to approved pages and approved before adoption | Stage 1 IA | Owner decision at Gate 1 | BLOCKED (OQ-13) |
| GG-TR-PAGE-13 | `02` §8 | Responsive layouts across desktop, tablet, and mobile for all public pages | Stage 3 wireframes, Stage 6 hi-fi, Stage 8 QA | Per-page viewport coverage checklist | PLANNED (Stages 3, 6, 8) |

---

## 3. Booking enquiry workflow

| Trace ID | Source | Approved requirement / constraint | Planned design owner | Planned verification | Status |
| --- | --- | --- | --- | --- | --- |
| GG-TR-BOOK-01 | `02` §2 | Website supports booking enquiries only | Stage 1, Stage 2, Stage 6 | Copy and flow review confirming enquiry language everywhere | PLANNED (Stages 1, 2, 6) |
| GG-TR-BOOK-02 | `02` §2 | No payment processing; no automatic guarantee of availability | Stage 2 flows, Stage 3/6 Booking screens, Stage 8 QA | Negative check: no payment fields or availability promises in any screen | PLANNED (Stages 2, 3, 6, 8) |
| GG-TR-BOOK-03 | `02` §2, §4 | Approved enquiry statuses: New Request, Pending Review, Confirmed, Rejected, Cancelled, Completed | Stage 2 state diagram, Stage 3/6 status components | Status list matches exactly six approved values | PLANNED (Stages 2, 3, 6) |
| GG-TR-BOOK-04 | `02` §2 | UI must make distinction between enquiry and confirmed booking clear to visitors and staff | Stage 2 flows, Stage 3/6 visitor confirmation and staff detail views | Distinct labels, banners, and status treatments reviewed at Gate 2/6 | PLANNED (Stages 2, 3, 6) |
| GG-TR-BOOK-05 | `02` §2; OQ-03 | Enquiry form fields and validation/error rules are documented before final design (not yet specified) | Stage 2/3 form specification | Owner-approved field and validation register | BLOCKED (OQ-03) |
| GG-TR-BOOK-06 | `02` §2; OQ-04 | Notification templates and recipients are documented (not yet specified) | Stage 2 interaction spec | Owner-approved notification matrix | BLOCKED (OQ-04) |
| GG-TR-BOOK-07 | `02` §2; OQ-02, OQ-05 | Status-transition permissions must be confirmed; do not invent operational policies | Stage 2 state diagram | Role-to-transition matrix approved | BLOCKED (OQ-02, OQ-05) |
| GG-TR-BOOK-08 | `01` §7 | A booking enquiry is not a confirmed reservation unless staff explicitly changes its status | Stage 2, Stage 3, Stage 6 | Copy and confirmation screen review; prototype journey check | PLANNED (Stages 2, 3, 6) |
| GG-TR-BOOK-09 | `02` §5; `01` §7 | Payment gateway integration excluded | Stage 1–8 design QA | No payment UI, provider, or field present | OUT OF SCOPE (negative check maintained) |
| GG-TR-BOOK-10 | `02` §8 | Booking form has accessible labels, validation, and error handling | Stage 2 form pattern, Stage 3/6 | Accessibility checklist review (WCAG 2.2 AA target) | PLANNED (Stages 2, 3, 6, 8) |
| GG-TR-BOOK-11 | `02` §2, `04` Stage 3 | Booking screens include empty/loading/error/success states where relevant | Stage 3 wireframes, Stage 6 hi-fi, Stage 7 prototype | State-coverage matrix | PLANNED (Stages 3, 6, 7) |
| GG-TR-BOOK-12 | `04` Stage 2; OQ-19 | Staff enquiry handling flow includes integration touchpoints (notifications) | Stage 2 flows | Flow shows touchpoints; provider scope marked pending | PLANNED (Stage 2) — PARTIAL (OQ-19) |

---

## 4. Editorial and publishing workflow

| Trace ID | Source | Approved requirement / constraint | Planned design owner | Planned verification | Status |
| --- | --- | --- | --- | --- | --- |
| GG-TR-PUB-01 | `02` §3 | Workflow: draft content | Stage 2 editorial flow, Stage 6 editor screens | Flow includes draft creation state | PLANNED (Stages 2, 6) |
| GG-TR-PUB-02 | `02` §3 | Workflow: preview | Stage 2 flow, Stage 6 preview screen | Preview screen and entry point documented | PLANNED (Stages 2, 6) |
| GG-TR-PUB-03 | `02` §3 | Workflow: submit for approval / review; approve or return for changes | Stage 2 flow, Stage 6 review screen | State diagram includes submit, approve, return | PLANNED (Stages 2, 6) |
| GG-TR-PUB-04 | `02` §3 | Workflow: schedule publication; publish at scheduled time | Stage 2 flow, Stage 6 scheduling UI | Scheduling fields, timezone (IST) note, status states | PLANNED (Stages 2, 6) |
| GG-TR-PUB-05 | `02` §3 | Workflow: revisions/history | Stage 2, Stage 6 revision-history screen | Revision list/compare pattern documented | PLANNED (Stages 2, 6) |
| GG-TR-PUB-06 | `02` §3 | Workflow: automatic unpublishing where configured | Stage 2 flow, Stage 6 status treatment | Auto-unpublish state and label shown where configured | PLANNED (Stages 2, 6) |
| GG-TR-PUB-07 | `02` §3, §4 | UI must visibly distinguish draft, pending review, approved, scheduled, published, unpublished states where applicable | Stage 3/5 status component, Stage 6 | Status badge/label inventory matches list; colour + text not colour alone | PLANNED (Stages 3, 5, 6) |
| GG-TR-PUB-08 | `02` §3; OQ-05 | Exact editorial state transitions and role permissions must be confirmed | Stage 2 state-transition diagram | Approved transitions/permissions table | BLOCKED (OQ-05) |
| GG-TR-PUB-09 | `02` §3 | Failed scheduled jobs must be observable and recoverable (`05` D6) | D0/architecture; Stage 6 if admin UI exposes status | D6 acceptance tests; UI status surface if in module register | DEFERRED (D0/D6) |
| GG-TR-PUB-10 | `05` D6, `01` §5 | Timezone behaviour uses IST | Stage 2 interaction spec | All scheduling mock-ups and annotations state IST | PLANNED (Stage 2) |

---

## 5. Capability areas and the 13-module register

The approved requirements reference 13 CMS modules but the authoritative names and definitions are unavailable (`02` §4). No module names are invented here. Module slots below exist only to track the gap.

| Trace ID | Source | Approved requirement / constraint | Planned design owner | Planned verification | Status |
| --- | --- | --- | --- | --- | --- |
| GG-TR-CMS-01 | `02` §4 | Hybrid CMS editor | Stage 6 module screens (once register confirmed) | Screen coverage against module register | PLANNED (Stage 6) — module scope pending OQ-01 |
| GG-TR-CMS-02 | `02` §4 | Professional media management | Stage 6 module screens | Screen coverage; library/detail/empty/error states | BLOCKED (OQ-01) for module mapping; OQ-11 for scope |
| GG-TR-CMS-03 | `02` §4 | Advanced analytics | Stage 6 module screens | Screen coverage; data/privacy review | BLOCKED (OQ-01) for module mapping; OQ-11 for scope; OQ-25 for free-tier feasibility |
| GG-TR-CMS-04 | `02` §4 | Advanced booking-enquiry / CRM workflow | Stage 2 flows, Stage 6 screens | Enquiry lifecycle screens and states | PLANNED (Stage 2 flows) — module screen mapping pending OQ-01/OQ-03/OQ-04/OQ-05 |
| GG-TR-CMS-05 | `02` §4 | Basic SEO management | Stage 6 module screens | Per-page SEO controls documented | BLOCKED (OQ-01) for mapping; OQ-11 for field scope |
| GG-TR-CMS-06 | `02` §4; `03` §3 | Role-based access control (RBAC) | Stage 2, Stage 6, Stage 8 | Role matrix, permission-denied states, annotations | BLOCKED (OQ-02) |
| GG-TR-CMS-07 | `02` §4, §6 | Email/password authentication | Stage 2 auth flows, Stage 6 auth screens | Sign-in/enrolment/reset screens designed | BLOCKED (OQ-06, OQ-07) for policy details |
| GG-TR-CMS-08 | `02` §4, §6 | Google authentication | Stage 2 auth flows, Stage 6 auth screens | Google sign-in entry and account-link/error states | PLANNED (Stage 2) — PARTIAL (OQ-07) |
| GG-TR-CMS-09 | `02` §4, §6 | Multi-factor authentication (MFA) | Stage 2 auth flows, Stage 6 MFA screens | Enrolment, challenge, recovery states | BLOCKED (OQ-06) |
| GG-TR-CMS-10 | `02` §4 | Secure sessions and login protection | D0/architecture; auth flow error states | Security specification and tests | DEFERRED (D0) for policy; PLANNED (Stage 2) for visible error/lockout states |
| GG-TR-CMS-11 | `02` §4; OQ-08 | Activity/audit logs | Stage 6 admin screen (if in module register) | Audit-log UI coverage; viewer permissions | BLOCKED (OQ-01, OQ-08) |
| GG-TR-CMS-12 | `02` §4; `03` §3 | Input validation and secure file uploads | Stage 2 form/upload interaction spec; Stage 6 uploader UI | Validation, file-type/size restriction, error states | PLANNED (Stages 2, 6) — upload limits pending OQ-11/OQ-25 |
| GG-TR-CMS-13 | `02` §4, §7 | Advanced backup and recovery | D0/architecture; admin status UI if applicable | Backup/restore runbook evidence at D0/D8 | DEFERRED (D0) |
| GG-TR-CMS-14 | `02` §4 | Preview, approval, scheduled publishing, revisions, auto-unpublish | Stage 2/6 | Overlaps GG-TR-PUB-01 to 08 | PLANNED (Stages 2, 6) |
| GG-TR-CMS-15 | `02` §4; `06` §3; OQ-01 | Authoritative names and definitions of all 13 CMS modules | Stage 1 CMS navigation | Owner-supplied or owner-approved register | BLOCKED (OQ-01) |
| GG-TR-MOD-01..13 | `02` §4; OQ-01 | Thirteen module slots reserved for traceability; names/definitions unknown | Stage 1 CMS sitemap | Each slot mapped only after register is approved | BLOCKED (OQ-01) — slots are placeholders, not a register |

---

## 6. Integrations (seven approved categories only)

| Trace ID | Source | Approved requirement / constraint | Planned design owner | Planned verification | Status |
| --- | --- | --- | --- | --- | --- |
| GG-TR-INT-01 | `02` §5 | Approved category: WhatsApp | Stage 2 touchpoints (scope per OQ-20) | Integration purpose/data/consent/failure/free-tier recorded | PLANNED (Stage 2) — PARTIAL (OQ-19, OQ-20) |
| GG-TR-INT-02 | `02` §5 | Approved category: Email | Stage 2 touchpoints | Same as above | PLANNED (Stage 2) — PARTIAL (OQ-19, OQ-20) |
| GG-TR-INT-03 | `02` §5 | Approved category: Maps | Stage 2/3 public Contact/Location surfaces | Same as above | PLANNED (Stages 2, 3) — PARTIAL (OQ-19, OQ-20) |
| GG-TR-INT-04 | `02` §5 | Approved category: Analytics | Stage 2/6 analytics surfaces | Same as above | PLANNED — PARTIAL (OQ-11, OQ-18, OQ-19, OQ-20, OQ-25) |
| GG-TR-INT-05 | `02` §5 | Approved category: Search | Stage 2/3 public or CMS search (scope per OQ-20) | Same as above | PLANNED — PARTIAL (OQ-19, OQ-20) |
| GG-TR-INT-06 | `02` §5 | Approved category: Calendar | Stage 2 touchpoints | Same as above | PLANNED (Stage 2) — PARTIAL (OQ-19, OQ-20) |
| GG-TR-INT-07 | `02` §5 | Approved category: Social | Stage 2/3 public social links/feeds (scope per OQ-20) | Same as above | PLANNED (Stages 2, 3) — PARTIAL (OQ-19, OQ-20) |
| GG-TR-INT-08 | `02` §5; `03` §4 | No other integrations are approved; do not add unapproved third-party services | All stages | Design QA: no unapproved integration appears in any flow or screen | Constraint active |
| GG-TR-INT-09 | `02` §5 | For each approved integration document purpose, data exchanged, consent/privacy implications, failure behaviour, free-tier limits, configuration ownership before implementation | Stage 2 interaction spec / D0 integration contracts | Per-integration record exists and is owner-reviewed | BLOCKED (OQ-19, OQ-20) |
| GG-TR-INT-10 | `03` §4 | Integration failure must not corrupt core CMS content or enquiry records; design fallback states | Stage 2 interaction spec | Failure-state path documented for each touchpoint | PLANNED (Stage 2) — PARTIAL (OQ-21) |
| GG-TR-INT-11 | `02` §5; `01` §7 | Payment gateway excluded | All stages | Negative check maintained | OUT OF SCOPE (negative check maintained) |

---

## 7. Authentication, access, and security (design-relevant portions)

| Trace ID | Source | Approved requirement / constraint | Planned design owner | Planned verification | Status |
| --- | --- | --- | --- | --- | --- |
| GG-TR-AUTH-01 | `02` §6 | Both email/password and Google authentication are required | Stage 2 flow, Stage 6 sign-in screens | Both entry paths present in flow and screen inventory | PLANNED (Stages 2, 6) |
| GG-TR-AUTH-02 | `02` §6 | MFA is required | Stage 2 flow, Stage 6 MFA screens | MFA challenge/enrolment/recovery screens present | PLANNED (Stages 2, 6) — PARTIAL (OQ-06) |
| GG-TR-AUTH-03 | `02` §6 | Do not assume final role matrix or exact MFA enforcement policy | Stage 2 flows | References `OQ-02`, `OQ-06`; assumptions labelled | Constraint active |
| GG-TR-AUTH-04 | `01` §4 | Proximate user groups: public visitor, content/editorial staff, administrator; no additional roles assumed | Stage 1 user groups, Stage 2 flows | User-group inventory matches unless owner approves more | PLANNED (Stages 1, 2) |
| GG-TR-SEC-01 | `03` §3 | Least privilege; enforce authorization on server and database; hiding a UI control is not authorization | Stage 2 permission checks; Stage 8 annotations | Annotation states server-side enforcement for each restricted action | PLANNED (Stage 8) |
| GG-TR-SEC-02 | `03` §3 | Never expose service-role keys, private API keys, or secrets in browser code, source control, logs, or screenshots | Stage 6/8 annotations, sample content rules | No secrets in mock-ups; annotation reminder | Constraint active |
| GG-TR-SEC-03 | `03` §3 | Validate and sanitize untrusted input at trust boundaries | Stage 2 form patterns, Stage 6 form specs | Validation/error pattern documented for all forms | PLANNED (Stages 2, 6) |
| GG-TR-SEC-04 | `03` §3 | Restrict file type, size, and upload permissions | Stage 2 upload spec, Stage 6 upload UI | Upload restrictions and error states documented | PLANNED (Stages 2, 6) — limits pending OQ-11/OQ-25 |
| GG-TR-SEC-05 | `03` §3 | Protect authentication and session flows against common abuse; secure cookie/session settings | D0/architecture; Stage 2 lockout/error states | D0 security checklist | DEFERRED (D0) for policy; PLANNED for visible states |
| GG-TR-SEC-06 | `03` §3 | Log security-relevant events without recording passwords, tokens, or unnecessary personal data; avoid collecting unnecessary PII | Stage 2 data-display rules; Stage 6 audit screens | Audit UI shows no secret/token values; minimal-PII check | PLANNED (Stages 2, 6) — audit scope pending OQ-08 |
| GG-TR-SEC-07 | `03` §3 | Document data retention, deletion, and access policies | D0/architecture; privacy copy if in scope | D0 documentation | DEFERRED (D0) |
| GG-TR-SEC-08 | `03` §3 | Fail safely when authorization, integration, or validation checks fail | Stage 2/3 error and permission-denied states | Every critical flow includes failure-state branch | PLANNED (Stages 2, 3) |
| GG-TR-SEC-09 | `05` Testing rules | Test both permitted and denied authorization paths; RLS tested with realistic roles; no production personal data in fixtures | D-stage testing; Stage 2 permission-denied path design | Permission-denied screens in prototype checklist | PLANNED (Stage 2/8) — role matrix pending OQ-02 |

---

## 8. Backup, localization, accessibility, and quality constraints

| Trace ID | Source | Approved requirement / constraint | Planned design owner | Planned verification | Status |
| --- | --- | --- | --- | --- | --- |
| GG-TR-BKP-01 | `02` §7 | Advanced backup and recovery capability is required | D0/architecture; admin status UI only if module register requires | D0/D8 evidence | DEFERRED (D0) |
| GG-TR-BKP-02 | `02` §7 | Preferred RPO: 24 hours | D0/architecture | D8 restore test evidence | DEFERRED (D0) |
| GG-TR-BKP-03 | `02` §7 | Independent external encrypted backup | D0/architecture | D0 backup design review | DEFERRED (D0) |
| GG-TR-BKP-04 | `02` §7 | Cover backup verification, restore testing, access control, retention, failure alerts, documented recovery steps | D0/architecture | D0/D8 runbook and evidence | DEFERRED (D0) |
| GG-TR-BKP-05 | `02` §7; OQ-22 | Retention period, RTO, provider to be confirmed | D0/architecture | Owner-approved specification | BLOCKED (OQ-22) |
| GG-TR-A11Y-01 | `02` §8 | Keyboard access and visible focus | Stage 2 interaction spec; Stage 3/5/6/8 | Accessibility checklist; focus-state inventory | PLANNED (Stages 2, 3, 5, 6, 8) |
| GG-TR-A11Y-02 | `02` §8 | Semantic structure and clear labels | Stage 3/5/6 | Heading and landmark annotation review | PLANNED (Stages 3, 5, 6) |
| GG-TR-A11Y-03 | `02` §8 | Sufficient contrast | Stage 5 design system; Stage 6 | Contrast ratios recorded for token pairs | PLANNED (Stages 5, 6) |
| GG-TR-A11Y-04 | `02` §8 | Readable typography | Stage 5; Stage 6 | Type scale and sizing rules documented | PLANNED (Stages 5, 6) |
| GG-TR-A11Y-05 | `02` §8 | Accessible validation and error messages | Stage 2 form pattern; Stage 5/6 | Error pattern includes programmatic association and plain language | PLANNED (Stages 2, 5, 6) |
| GG-TR-A11Y-06 | `02` §8 | Touch-friendly mobile controls | Stage 3 mobile wireframes; Stage 5/6 | Target-size checklist on mobile screens | PLANNED (Stages 3, 5, 6) |
| GG-TR-A11Y-07 | `02` §8 | Responsive layouts across desktop, tablet, and mobile | Stage 3, 6, 8 | Breakpoint/screen coverage matrix | PLANNED (Stages 3, 6, 8) |
| GG-TR-A11Y-08 | `02` §8 | WCAG 2.2 AA as design and QA target unless another target approved; quality target, not certification claim | Stage 8 QA, handoff docs | Accessibility checklist mapped to WCAG 2.2 AA criteria; wording avoids certification claims | PLANNED (Stage 8) |
| GG-TR-LOC-01 | `01` §5 | Primary language: English | All stages | All copy and annotations in English | Constraint active |
| GG-TR-LOC-02 | `01` §5 | Currency: INR where prices are displayed | Stage 6 hi-fi, Stage 8 annotations | INR formatting shown in sample content/details | PLANNED (Stage 6) |
| GG-TR-LOC-03 | `01` §5 | Timezone: India Standard Time (IST) | Stage 2 interactions, Stage 6 | Scheduled publishing, audit timestamps, enquiry timestamps annotated IST | PLANNED (Stages 2, 6) |

---

## 9. Outcomes, budget, and non-goals (brief-level constraints)

| Trace ID | Source | Approved requirement / constraint | Planned design owner | Planned verification | Status |
| --- | --- | --- | --- | --- | --- |
| GG-TR-BR-01 | `01` §2 | Present Grand Gardenia professionally to prospective guests and customers | Stage 4/6 visual design | Owner visual review at Gate 4/6 | PLANNED (Stages 4, 6) |
| GG-TR-BR-02 | `01` §2 | Make key information easy to discover on desktop and mobile | Stage 1 IA, Stage 3, Stage 6 | IA/navigation review; mobile task check | PLANNED (Stages 1, 3, 6) |
| GG-TR-BR-03 | `01` §2 | Allow visitors to submit booking enquiries | Stage 2, Stage 3, Stage 6, Stage 7 | Booking enquiry journey in prototype checklist | PLANNED (Stages 2, 3, 6, 7) |
| GG-TR-BR-04 | `01` §2 | Give authorized staff a secure CMS to manage approved content and enquiries | Stage 2, Stage 6 | CMS screen coverage against confirmed modules | PLANNED (Stages 2, 6) — module mapping blocked by OQ-01 |
| GG-TR-BR-05 | `01` §2 | Support editorial drafts, review, approval, scheduling, and publishing | Stage 2, Stage 6 | Editorial workflow screens and states | PLANNED (Stages 2, 6) — transitions blocked by OQ-05 |
| GG-TR-BR-06 | `01` §2 | Provide media management, basic SEO controls, and advanced analytics | Stage 6 | Module screens and capability checklists | BLOCKED (OQ-01) for module mapping; OQ-11 for scope |
| GG-TR-BR-07 | `01` §2, §6 | Keep initial operating cost at zero using suitable free-tier services, subject to verified limits | D0/architecture; all designs must avoid paid-only dependencies | Free-tier feasibility verification (`OQ-25`) before design assumptions harden | Constraint active — verification pending (OQ-25) |
| GG-TR-BUD-01 | `01` §6 | Before selecting a service verify free-tier eligibility/limits, quotas/storage, commercial-use terms, branding/domain restrictions, data export/backup, card requirement, overage behaviour | D0/architecture; Stage 4 asset choices (fonts/images) | Provider verification notes before selection; no paid tools in design production | DEFERRED (D0) for services; PLANNED for design asset choices |
| GG-TR-BUD-02 | `01` §6 | Do not activate paid services, incur charges, or enter billing details; if requirement cannot be met at zero cost, report limitation and present trade-off | All stages | No account/billing actions; trade-off reported when identified | Constraint active |
| GG-TR-NG-01 | `01` §7 | Online payment collection excluded | All stages | Negative check: no payment flow | OUT OF SCOPE (negative check maintained) |
| GG-TR-NG-02 | `01` §7 | No unapproved integrations or paid services | All stages | Design QA check | Constraint active |
| GG-TR-NG-03 | `01` §7 | Do not silently expand approved page list or CMS scope | All stages | Gate 1 and Stage 8 QA check | Constraint active |
| GG-TR-NG-04 | `01` §7; `06` §6 | Do not fabricate hotel content, policies, prices, room details, contact information, reviews, or analytics; sample content clearly labelled | All stages | Sample-content labelling check at Stage 3/6/7/8 | Constraint active |

---

## 10. Architecture, technology, and downstream workflow items (outside Phase 03 design delivery)

These items are recorded because the approved documents mention them, but they are **not** Phase 03 design deliverables. They remain tracked for D0 development readiness (`05`; `03` §2).

| Trace ID | Source | Approved requirement / constraint | Owner stage | Status |
| --- | --- | --- | --- | --- |
| GG-TR-ARCH-01 | `03` §1 | Technology direction: Next.js, TypeScript, Tailwind CSS, Supabase (PostgreSQL, Auth, Storage), PostgreSQL RLS, Cloudflare-first hosting | D0 / architecture | DEFERRED (D0) — direction approved, feasibility verification pending |
| GG-TR-ARCH-02 | `03` §2 | System context diagram | D0 / architecture | DEFERRED (D0) |
| GG-TR-ARCH-03 | `03` §2 | Container/component architecture | D0 / architecture | DEFERRED (D0) |
| GG-TR-ARCH-04 | `03` §2 | Frontend route and rendering strategy | D0 / architecture | DEFERRED (D0) |
| GG-TR-ARCH-05 | `03` §2 | Supabase schema and relationship model | D0 / architecture | DEFERRED (D0) |
| GG-TR-ARCH-06 | `03` §2 | RLS policy matrix for every protected table and storage bucket | D0 / architecture | DEFERRED (D0) |
| GG-TR-ARCH-07 | `03` §2 | Authentication and MFA enforcement design | D0 / architecture | DEFERRED (D0) |
| GG-TR-ARCH-08 | `03` §2 | Role/permission matrix | D0 / architecture; input to Stage 2 | DEFERRED (D0) + BLOCKED (OQ-02) |
| GG-TR-ARCH-09 | `03` §2 | API and server-action contracts | D0 / architecture | DEFERRED (D0) |
| GG-TR-ARCH-10 | `03` §2 | Integration data-flow diagrams | D0 / architecture | DEFERRED (D0) |
| GG-TR-ARCH-11 | `03` §2 | Error handling and retry strategy | D0 / architecture | DEFERRED (D0) |
| GG-TR-ARCH-12 | `03` §2 | Logging and audit-event specification | D0 / architecture | DEFERRED (D0) |
| GG-TR-ARCH-13 | `03` §2 | Backup/restore runbook | D0 / architecture | DEFERRED (D0) |
| GG-TR-ARCH-14 | `03` §2 | Environment and secret-management plan | D0 / architecture | DEFERRED (D0) |
| GG-TR-ARCH-15 | `03` §2 | Deployment topology and rollback plan | D0 / architecture | DEFERRED (D0) |
| GG-TR-ARCH-16 | `03` §2 | Free-tier limits and capacity assumptions | D0 / architecture; input to design feasibility | DEFERRED (D0) + BLOCKED verification (OQ-25) |
| GG-TR-WF-01 | `04` | Phase 03 stages 0–8 and their gates and deliverables | All stages | Gate-by-gate owner approval — Constraint active |
| GG-TR-WF-02 | `04` | Required design quality checks (trace every requirement; no unapproved scope; no unlabelled placeholder content; labelled forms with validation/error; loading/empty/error/success states; intentional mobile layouts; permissions reflected in UI and enforced server-side) | Stage 8 QA | Quality checklist with evidence per stage — PLANNED (Stages 3, 6, 8) |
| GG-TR-WF-03 | `06` | Source hierarchy, one task at a time, inspect before changing, do not proceed past gated stages automatically, required response format | All stages | Kickoff/stage reports use required format; one prompt per task — Constraint active |
| GG-TR-WF-04 | `05` D0 | Development readiness requires approved high-fidelity designs and prototype among other inputs | Stage 8 handoff → D0 | Design sign-off evidence; D0 readiness report — PLANNED (Stage 8 → D0) |
| GG-TR-WF-05 | `05`; `06` §5 | No application development during design phase; coding requires separate explicit approval | All Phase 03 stages | No code/files outside documentation; no installs — Constraint active |
| GG-TR-WF-06 | `05` | No paid services, account creation, database creation, or deployment without separate approval | All Phase 03 stages; D-stage gates | No accounts/infra created; separate approval per gate — Constraint active |

---

## 11. Traceability summary

| Category | Row count | Blocked, partial, or deferred rows |
| --- | --- | --- |
| Public pages | 13 | GG-TR-PAGE-12 blocked (OQ-13) |
| Booking enquiry | 12 | GG-TR-BOOK-05, 06, 07 blocked; GG-TR-BOOK-09/10, 12 partial or negative check |
| Editorial/publishing | 10 | GG-TR-PUB-08 blocked (OQ-05); GG-TR-PUB-09 deferred to D6 |
| Capability areas / 13 modules | 16 | Blocked or partial: CMS-02, 03, 05, 06, 07, 09, 11, 15 and MOD slots (OQ-01, 02, 03, 04, 05, 06, 08, 11); CMS-13 deferred to D0 |
| Integrations | 11 | Several partial pending OQ-19, 20, 21; GG-TR-INT-09 blocked; INT-08 and INT-11 are negative constraints |
| Auth/security | 13 | Permission/policy details pending OQ-02, OQ-06, OQ-07, OQ-08; SEC-05, SEC-07 deferred to D0 |
| Backup/localization/a11y | 16 | BKP-01..04 deferred to D0; BKP-05 blocked (OQ-22) |
| Outcomes/budget/non-goals | 13 | BR-06 blocked (OQ-01); BR-07 and BUD-01 pending feasibility verification (OQ-25) |
| Architecture/downstream | 22 | All D0/architecture deferred; ARCH-08 also blocked by OQ-02; ARCH-16 verification pending OQ-25 |
| **Total trace rows** | **126** | |

**Maintenance:** Counts are generated from the tables above at kickoff and must be re-checked whenever rows are added or status changes. The MOD-01..13 slot row represents 13 reserved module slots counted once. No requirement has been marked verified in Phase 03 yet; verification status belongs to Gate reviews and downstream QA evidence.
