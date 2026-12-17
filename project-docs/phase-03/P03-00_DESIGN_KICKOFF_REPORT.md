# Phase 03 — UI/UX Design Kickoff Report

**Document ID:** GG-P03-KICKOFF-001  
**Status:** DRAFT FOR OWNER REVIEW (Gate 0 input)  
**Date:** 2026-12-16  
**Phase:** 03 — UI/UX Design  
**Authorization:** Design planning and documentation only. Application development, database creation, infrastructure provisioning, account creation, paid services, production data use, and deployment are NOT authorized.

---

## 1. Purpose of this report

This report opens Phase 03 (UI/UX Design) for the Grand Gardenia CMS project. It summarizes the approved inputs, restates the authorization boundary, confirms what is in and out of scope for design, records the Phase 03 execution plan against the approved workflow, and identifies the gaps that must close before the relevant design gates.

This report does not create requirements, approve decisions, or authorize implementation. Where the approved project record is silent, the gap is recorded in `P03-02_OPEN_QUESTIONS_REGISTER.md` rather than filled by assumption.

---

## 2. Inputs reviewed

| Input | Used for |
| --- | --- |
| `01_APPROVED_PROJECT_BRIEF.md` | Project origin, outcomes, user groups, localization, budget policy, non-goals |
| `02_SCOPE_AND_REQUIREMENTS.md` | Approved pages, booking enquiry workflow, editorial workflow, capability areas, integrations, authentication, backup, accessibility |
| `03_ARCHITECTURE_AND_TECHNICAL_GUARDRAILS.md` | Technology direction, security rules, integration boundaries, deployment rules, decision-record format |
| `04_UI_UX_DESIGN_WORKFLOW.md` | Phase 03 stages, gates, deliverables, and required design quality checks |
| `05_DEVELOPMENT_AND_QA_WORKFLOW.md` | Downstream D0–D10 gates, required inputs to development readiness, testing rules |
| `06_ANTIGRAVITY_MASTER_PROMPT.md` | Source-of-truth hierarchy, working method, required response format |
| `07_PHASE_PROMPTS.md` | Prompt sequence and scope limits for each authorized task |
| `08_DECISION_AND_CHANGE_LOG.md` | Approved decision register, open decisions, change-control template |
| Workspace inspection (Task 1 audit) | Confirmed greenfield state: no application code, no package manifest, no database configuration, no git repository |

**Conflicts found between inputs:** none that change approved scope. Two structural issues are recorded as risks (`RSK-04`, `RSK-06`) and one as an open question (`OQ-23`).

---

## 3. Authorization boundary for Phase 03

### Authorized within this phase (design and documentation only)

- UX research and documentation
- Information architecture and content hierarchy
- User journeys, interaction flows, and state-transition diagrams
- Low-fidelity wireframes and responsive layout intent
- Visual direction exploration (exactly three directions)
- Design system documentation (tokens, components, states, rules)
- High-fidelity screen designs and annotations
- Clickable prototype using labelled sample data
- Design QA and developer handoff documentation
- Decision, open-question, assumption, and traceability registers

### Not authorized

| Excluded action | Governing rule |
| --- | --- |
| Writing or modifying application code or scaffolding a project | `05` Development authorization rule; `06` §5 |
| Installing dependencies or creating a repository | `06` §1.5, §5 |
| Creating Supabase, Cloudflare, Google, or other accounts | `03` §1; `01` §6 |
| Creating databases, schemas, RLS policies, or storage buckets | `06` §5 |
| Activating paid services, entering billing details, or incurring charges | `01` §6 |
| Using production or real customer data | `04` Stage 7; `05` Testing rules |
| Deploying to any environment | `01` §3; `03` §5; `08` GG-DEPLOY-001 |
| Adding payment gateway or any unapproved integration | `01` §7; `02` §5; `03` §4 |
| Adding, removing, merging, or renaming the 10 approved public pages | `02` §1 |
| Inventing the 13 CMS module names or definitions | `02` §4; `06` §3 |
| Publishing invented hotel content or policies as fact | `06` §6; `04` Required design quality checks |

Any request that falls in the "Not authorized" column stops and returns to the project owner for explicit approval.

---

## 4. Confirmed scope baseline for design

Only the following is treated as confirmed. Everything else is a gap, not an assumption.

### 4.1 Public website

Ten approved top-level pages: **Home, About, Rooms, Dining, Events, Gallery, Offers, Contact, Booking, Reviews** (`02` §1). Reusable sections and detail views may be proposed only if mapped back to this approved page structure and approved before becoming part of the design.

### 4.2 Booking

Booking enquiries only; no payment processing; no automatic availability guarantee (`02` §2). Approved enquiry statuses: **New Request, Pending Review, Confirmed, Rejected, Cancelled, Completed**. The UI must clearly distinguish an enquiry from a confirmed booking for both visitors and staff. Form fields, validation rules, notification templates, and transition permissions are not yet defined.

### 4.3 Editorial and publishing

Approved workflow direction: Draft → Preview → Submit for approval/review → Approve or return for changes → Schedule publication → Publish at scheduled time, with revision history and automatic unpublishing where configured (`02` §3). The UI must visibly distinguish **draft, pending review, approved, scheduled, published, unpublished** where applicable. Exact transitions and role permissions are not yet defined.

### 4.4 Capability areas

Hybrid CMS editor; professional media management; advanced analytics; advanced booking-enquiry/CRM workflow; basic SEO management; RBAC; email/password authentication; Google authentication; MFA; secure sessions and login protection; activity/audit logs; input validation and secure file uploads; advanced backup and recovery; preview, approval, scheduled publishing, revisions, auto-unpublish (`02` §4).

The authoritative list of the **13 CMS modules** is not present in this handoff pack and must be recovered before CMS navigation, module wireframes, and module screens are specified.

### 4.5 Integrations

Only seven approved categories: **WhatsApp, Email, Maps, Analytics, Search, Calendar, Social** (`02` §5). Payment gateway is excluded. For each approved integration, purpose, data exchanged, consent/privacy implications, failure behaviour, free-tier limits, and configuration ownership must be documented before implementation. Exact providers are not yet confirmed.

### 4.6 Authentication and access

Email/password and Google sign-in are both required, and MFA is required (`02` §6). The final role matrix, MFA enforcement policy, and permission details are not yet specified. Three provisional user groups appear in the brief — public website visitor, content/editorial staff, administrator (`01` §4) — without a final permission matrix.

### 4.7 Backup and recovery

Advanced backup/recovery with a preferred 24-hour RPO and independent encrypted external backup (`02` §7). Design must accommodate backup verification, restore testing, access control, retention, failure alerts, and documented recovery steps. Retention period, RTO, and provider are not yet confirmed.

### 4.8 Accessibility and responsiveness

Desktop, tablet, and mobile layouts. Keyboard access and visible focus, semantic structure and labels, contrast, readable typography, accessible validation and error messages, touch-friendly mobile controls. WCAG 2.2 AA is the design and QA quality target unless another target is approved; it is a target, not a claim of certification (`02` §8).

### 4.9 Localization and presentation

English; INR; India Standard Time (IST); desktop, tablet, and mobile; basic SEO; advanced analytics (`01` §5).

### 4.10 Budget

Strict zero-budget policy for the initial project (`01` §6; `08` GG-BUDGET-001). Before selecting any service, verify free-tier eligibility and limits, usage quotas and storage limits, commercial-use terms, branding/domain restrictions, data export and backup options, credit-card requirement, and what happens when the free quota is exceeded. No paid service activation, charges, or billing details. If a requirement cannot be reliably met at zero cost, report the limitation and present the trade-off for approval.

### 4.11 Technology direction (design-relevant constraint)

Next.js, TypeScript, Tailwind CSS; Supabase (PostgreSQL, Auth, Storage); PostgreSQL Row-Level Security; Cloudflare-first hosting direction (`03` §1). This is a direction for further design and feasibility work, not permission to create accounts or code. Design must not assume unverified provider capabilities or free-tier availability.

---

## 5. Design principles derived from approved inputs

These principles are restatements of approved rules, not new requirements:

1. **Approved scope is a ceiling.** No unapproved page, feature, integration, role, or payment flow may be introduced (`02` §1, §5; `04` quality checks).
2. **Do not fabricate hotel facts.** Sample content is permitted only when clearly labelled as sample (`06` §6; `04` quality checks).
3. **Enquiry is not a booking.** Every visitor-facing and staff-facing surface must preserve the distinction until staff explicitly change status to Confirmed (`02` §2; `01` §7).
4. **Permissions must be visible and honest.** UI reflects roles and permission states, but UI hiding is not authorization; the design must show permission-denied states and leave enforcement to the server and database (`03` §3; `04` Stage 6/8).
5. **Accessibility and responsiveness are design requirements, not finishing touches.** WCAG 2.2 AA is the quality target; mobile layouts are intentionally designed, not compressed desktop layouts (`02` §8; `04` quality checks).
6. **Free-tier reality bounds the design.** Media, analytics, backup, and automation designs must not assume unbounded storage, unlimited history, or paid capability (`01` §6).
7. **Every requirement traces to a screen, flow, or documented system behaviour** (`04` quality checks).
8. **One task at a time; stop at each gate** (`06` §6; `04` gates).

---

## 6. Phase 03 execution plan and gate map

Stages and gates follow `04_UI_UX_DESIGN_WORKFLOW.md`. Prompt numbers refer to `07_PHASE_PROMPTS.md`.

| Stage | Prompt | Scope | Gate / approval required |
| --- | --- | --- | --- |
| Stage 0 — Design kickoff and source-of-truth review | Prompt 1 (this task) | Kickoff report, traceability matrix, open-questions register, design risks | **Gate 0** — owner approves design brief and resolves scope-critical gaps |
| Stage 1 — UX research and product structure | Prompt 2 | User groups and goals, public sitemap, CMS sitemap/navigation, content hierarchy, UX risks and accessibility checklist | **Gate 1** — approve sitemap and navigation |
| Stage 2 — User journeys and interaction flows | Prompt 3 | Flow diagrams, state-transition diagrams, screen inventory, interaction specification | **Gate 2** — approve journeys and interaction behaviour |
| Stage 3 — Wireframes | Prompt 4 | Desktop, tablet, mobile wireframes; CMS wireframes; empty/loading/error/success/disabled/permission-denied states; traceability | **Gate 3** — approve wireframes before hi-fi |
| Stage 4 — Visual direction | Prompt 5 | Exactly three distinct directions; public and CMS representative screens; rationale | **Gate 4** — owner selects one direction |
| Stage 5 — Design system | Prompt 6 | Tokens, typography, spacing, grid, components, variants, states, form/table/navigation/notification patterns, accessibility rules | **Gate 5** — approve design system |
| Stage 6 — High-fidelity screens | Prompt 7 | All approved public pages and confirmed CMS modules; critical states; responsive layouts; annotations | **Gate 6** — approve high-fidelity design |
| Stage 7 — Interactive prototype | Prompt 8 | Clickable critical journeys using labelled sample data; test checklist; known limitations | **Gate 7** — approve prototype |
| Stage 8 — Design QA and developer handoff | Prompt 9 | Design QA report, screen inventory, component specs, tokens, interaction contracts, accessibility checklist, assets inventory, traceability | **Gate 8** — explicit design sign-off |
| (Post-design, separately gated) | Prompt 10 | Development readiness planning only, producing D0 inputs | Explicit development authorization required before any D1 work |

**Rule:** Passing a gate authorizes only the next task named at that gate. It does not authorize application development, account creation, or deployment.

---

## 7. Gate 0 readiness assessment

Gate 0 requires the project owner to approve the design brief and resolve scope-critical gaps (`04` Stage 0). Current status:

| Gate 0 item | Status | Note |
| --- | --- | --- |
| Design brief / kickoff report | READY FOR REVIEW | This document |
| Requirements traceability matrix | READY FOR REVIEW | `P03-01_REQUIREMENTS_TRACEABILITY_MATRIX.md` |
| Open questions and assumptions register | READY FOR REVIEW | `P03-02_OPEN_QUESTIONS_REGISTER.md` |
| Design risks register | READY FOR REVIEW | `P03-03_DESIGN_RISKS_REGISTER.md` |
| Authoritative 13 CMS module register | **BLOCKING GAP** | Not in handoff pack; blocks CMS IA, CMS wireframes, module screens (`OQ-01`) |
| Final role names and permission matrix | **BLOCKING GAP** | Required for permission-reflecting flows and annotations (`OQ-02`) |
| Enquiry form fields, validation, notification templates, transition permissions | **BLOCKING GAP** | Required before enquiry flow specification (`OQ-03`, `OQ-04`, `OQ-05`) |
| Editorial state transitions and transition permissions | **BLOCKING GAP** | Required before publishing flow specification (`OQ-05`) |
| MFA enforcement policy and authentication UX decisions | OPEN — HIGH | Required before authentication flow specification (`OQ-06`) |
| Brand assets and hotel-approved content | OPEN — HIGH | Not needed for Stage 1, but required before Stage 4/6; sample content must be labelled until supplied (`OQ-09`, `OQ-10`) |
| Design artefact tooling and storage | OPEN — HIGH | Needed before Stage 3 execution; restricts how wireframes/hi-fi/prototype are produced under zero budget and no-code rule (`OQ-12`) |

Gate 0 is **not yet passed**. Stage 1 work can begin only after the owner approves this design brief and gives direction on the blocking items above, or explicitly authorizes work on non-blocked portions while blocking items remain open.

---

## 8. Deliverables produced in this task

| File | Contents |
| --- | --- |
| `project-docs/phase-03/P03-00_DESIGN_KICKOFF_REPORT.md` | This report |
| `project-docs/phase-03/P03-01_REQUIREMENTS_TRACEABILITY_MATRIX.md` | Trace IDs derived from approved documents, mapped to planned Phase 03 deliverables and verification, with status |
| `project-docs/phase-03/P03-02_OPEN_QUESTIONS_REGISTER.md` | Blocking and non-blocking decisions, owners, needed-by stage, recommended resolution path |
| `project-docs/phase-03/P03-03_DESIGN_RISKS_REGISTER.md` | Design-phase risks with likelihood, impact, mitigation, owner, and early-warning triggers |

No approved source document was modified. No application code, dependency, account, database, or deployment action was performed.

---

## 9. Assumptions recorded (for owner confirmation, not approved)

No product assumptions have been promoted to requirements. Two working assumptions are used only for planning this document:

- **A-01 (planning only):** The 9 files in `project-docs/` are treated as the current working source set, while the nested handoff copy remains untouched pending the owner's direction (`OQ-23`).
- **A-02 (planning only):** Phase 03 deliverables will be stored as Markdown documents in `project-docs/phase-03/` unless the owner specifies another format or location (`OQ-12`).

Any owner response that changes either assumption will be applied in the next authorized task only.

---

## 10. Recommended next task

**Prompt 2 — Information architecture (Stage 1)** after Gate 0 approval. Proceed only for the approved public sitemap of the 10 pages and any CMS structure that can be built from confirmed information; the CMS navigation for the 13 modules cannot be completed until `OQ-01` is resolved.
