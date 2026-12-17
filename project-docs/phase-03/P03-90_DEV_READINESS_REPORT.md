# Grand Gardenia CMS — Development Readiness Report (Prompt 10)

**Document ID:** GG-P10-READINESS-001  
**Status:** DRAFT FOR OWNER REVIEW — NOT APPROVED  
**Date:** 2026-12-17  
**Task:** Prompt 10 — development readiness (planning only)  
**Basis:** `P03-02_SCOPE_AND_REQUIREMENTS.md`, `P03-03_ARCHITECTURE_AND_TECHNICAL_GUARDRAILS.md`, `P03-05_DEVELOPMENT_AND_QA_WORKFLOW.md`, `P03-80/81/82_HANDOFF`, `P03-01_REQUIREMENTS_TRACEABILITY_MATRIX.md`, `P03-02_OPEN_QUESTIONS_REGISTER.md`  
**Authorization:** Planning/documentation only. No application code, no package installs, no account creation, no database creation, no deployment. This report does not authorize development.

---

## 1. Current state summary

Phase 03 UI/UX design is complete through Stage 8 (design handoff), Gates 5–8 approved by the owner. No application code exists. The workspace is not a git repo (OQ-24 open). 20 open questions remain, with `OQ-01` (authoritative 13 CMS module register) as the primary blocker for CMS module-specific development.

**Approved stack direction (not permission to provision):**
- Frontend: Next.js, TypeScript, Tailwind CSS
- Backend/data: Supabase (PostgreSQL, Auth, Storage)
- Database security: PostgreSQL RLS
- Hosting/deployment: Cloudflare-first
- Budget: strict zero-budget

---

## 2. Development readiness — D0 gate inputs (per `P03-05` §D0)

| Required input | Status | Blocker |
| --- | --- | --- |
| Approved requirements | ✅ Complete (`P03-02`, 10 pages, booking, editorial, capabilities, integrations, auth, backup, a11y) | — |
| Approved architecture/deployment specification | ⚠️ Direction approved; detailed spec not produced | System context diagram, container architecture, route/rendering strategy, Supabase schema, RLS matrix, API contracts, integration diagrams, error strategy, audit spec, backup runbook, env/secret plan, deployment topology, free-tier limits (`P03-03` §2) |
| Approved high-fidelity designs and prototype | ✅ Complete (`P03-50`, `P03-60/61/62`, `P03-70`) | — |
| Confirmed CMS module register | ❌ NOT CONFIRMED | `OQ-01` — 13 module names/definitions/order/grouping missing |
| Approved role/permission matrix | ❌ NOT CONFIRMED | `OQ-02` |
| Approved data model and integration contracts | ❌ NOT CONFIRMED | Supabase schema D0; integration providers `OQ-19`/`OQ-20` |
| Approved backup/recovery design | ⚠️ Direction approved; detailed design not produced | RPO/RTO/retention/provider `OQ-22` |

**D0 gate verdict: NOT PASSED.** 6 of 8 required inputs are missing or incomplete. Development cannot begin until these are resolved and the owner gives explicit approval per Prompt 11.

---

## 3. Proposed implementation sequence (aligned to `P03-05` D0–D10)

### Phase D0 — Development readiness (current)
- Produce detailed architecture specification (all `P03-03` §2 items)
- Resolve open questions `OQ-01`, `OQ-02` (blockers for CMS development)
- Confirm integration providers and contracts (`OQ-19`, `OQ-20`)
- Confirm backup/recovery design (`OQ-22`)
- Owner approval to begin development (Prompt 11)

### Phase D1 — Repository and environment setup
- Initialize version control (resolve `OQ-24`)
- Propose repository structure and dependencies (Next.js, TypeScript, Tailwind, Supabase client)
- Establish environment separation (development/preview/production)
- Add safe configuration templates (`.env.example` only, never real secrets)
- Document exact setup commands; verify versions and compatibility
- Gate: approve setup plan before changes

### Phase D2 — Foundation and design system
- Build shared design tokens from Direction C (`P03-50`)
- Implement responsive layout primitives (breakpoints: mobile 320–767 / tablet 768–1023 / desktop 1024+)
- Add accessibility foundations (skip link, landmarks, focus rings, touch targets ≥24×24 CSS px)
- Add tests for shared components
- Gate: review foundation before feature development

### Phase D3 — Public website
- Implement 10 approved pages in small increments (SHELL, PUB-01..PUB-10)
- Use approved content/assets only (all `SAMPLE` placeholders replaced with owner-approved content)
- Connect enquiry submission only after backend contract approval
- Test responsive and accessibility behavior
- Gate: review each agreed page group

### Phase D4 — Authentication and authorization
- Implement email/password and Google authentication (CMS-A01)
- Implement MFA per approved policy (`OQ-06`, `OQ-07`)
- Implement server-side authorization and Supabase RLS
- Test allowed and denied access paths (CMS-A04)
- Gate: security review before CMS data is exposed

### Phase D5 — CMS modules
- Implement only the confirmed 13-module register (`OQ-01`)
- Follow approved role permissions (`OQ-02`)
- Implement audit logging for required actions (`OQ-08`)
- Test CRUD, validation, concurrency, error handling
- Gate: module-by-module acceptance

### Phase D6 — Enquiry and publishing workflows
- Implement approved enquiry statuses and transitions (`OQ-05`)
- Implement draft, preview, approval, scheduling, revisions, auto-unpublish
- Define and test IST timezone behavior
- Ensure failed jobs are observable and recoverable
- Gate: workflow acceptance tests

### Phase D7 — Integrations
- Implement only the seven approved categories: WhatsApp, email, maps, analytics, search, calendar, social
- Confirm provider and contract before each integration (`OQ-19`, `OQ-20`)
- Payment gateways remain excluded (`BOOK-09`, `NG-01`)
- Gate: approve each provider, data flow, cost/security review

### Phase D8 — Backup, recovery, and operational readiness
- Implement encrypted independent backup strategy
- Validate 24-hour RPO target
- Document restore procedures; run restore tests in safe environment
- Define monitoring, alerts, incident response, rollback
- Gate: recovery evidence review

### Phase D9 — Full QA and release candidate
- Functional, integration, authorization/RLS, security, accessibility, responsive/browser, performance, backup/restore verification, regression suite
- Gate: release candidate approval

### Phase D10 — Deployment
- Verify target compatibility and current free-tier limits (`OQ-25`)
- Review environment variables and secrets (never commit)
- Confirm migrations and rollback plan
- Deploy only after explicit production approval
- Run smoke tests and monitor
- Gate: production deployment requires separate explicit approval

---

## 4. Dependency map

```text
OQ-01 (CMS module register) ─────────────┐
OQ-02 (role/permission matrix) ──────────┼──► D5 CMS modules
OQ-03 (enquiry fields/validation) ───────┼──► D3 public site, D6 enquiry workflow
OQ-05 (status transitions/actors) ───────┼──► D6 publishing workflow
OQ-06/OQ-07 (MFA/session policy) ────────┼──► D4 authentication
OQ-08 (audit scope) ─────────────────────┼──► D5 CMS modules, D8 backup
OQ-11 (media/analytics capability) ───────┼──► D3 media, D7 analytics
OQ-19/OQ-20 (integration providers) ─────┴──► D7 integrations
OQ-22 (backup retention/RTO/provider) ───► D8 backup
OQ-25 (free-tier feasibility) ───────────► D10 deployment

D1 repo setup ────► D2 foundation ────► D3 public site
D4 auth ──────────► D5 CMS modules ────► D6 enquiry/publishing
D7 integrations ────► D8 backup ──────► D9 QA ─────► D10 deploy
```

Critical path: `OQ-01` → `OQ-02` → D5 CMS modules → D6 → D9 → D10.

---

## 5. Test strategy (per `P03-05` §Testing rules)

| Test type | Scope | Tooling (zero-budget candidates) | Gate |
| --- | --- | --- | --- |
| Unit | Shared components, design tokens, utility functions | Vitest/Jest + React Testing Library | D2 |
| Integration | Page flows, form submission, enquiry creation | Playwright (zero-budget) | D3/D6 |
| Authorization + RLS | Permitted/denied paths per role, Supabase RLS policies | Supabase client + test roles | D4/D5 |
| Security | Input validation, file upload restrictions, secret exposure | Manual review + automated scans | D4/D9 |
| Accessibility | WCAG 2.2 AA target: keyboard, focus, contrast, labels, touch targets | axe-core + manual review | D2/D9 |
| Responsive/browser | 320px–desktop, mobile drawer, sticky header behavior | Playwright + device emulation | D3/D9 |
| Performance | Page load, Core Web Vitals | Lighthouse CI | D9 |
| Backup/restore | Encrypted backup, restore test in safe environment, 24-hour RPO | Manual procedure + test run | D8 |
| Regression | Full suite before each release | Automated CI | D9/D10 |

**Testing rules:** Never claim a test passed unless actually run. Report exact command, result, output. Add regression tests for bug fixes. Test permitted AND denied authorization paths. Test RLS with realistic roles. No production personal data in test fixtures. Do not hide/delete/weaken failing tests. Stop and report if a change requires unapproved scope/architecture decision.

---

## 6. Security checklist (per `P03-03` §3–§4)

| # | Control | Status |
| --- | --- | --- |
| S1 | Least privilege applied to all roles | PROPOSED (depends on `OQ-02`) |
| S2 | Authorization enforced server-side/database (RLS); UI hiding is not authorization | PROPOSED |
| S3 | RLS enabled on every protected Supabase table and storage bucket | PROPOSED (schema D0) |
| S4 | No service-role keys, private API keys, or secrets in browser code, source control, logs, screenshots | PROPOSED |
| S5 | Input validation and sanitization at trust boundaries | PROPOSED (`OQ-03` field rules) |
| S6 | File type, size, upload permissions restricted | PROPOSED (`OQ-11`/`OQ-25`) |
| S7 | Auth/session flows protected against common abuse; secure cookie/session settings | PROPOSED (`OQ-07`) |
| S8 | Security events logged without passwords, tokens, unnecessary PII | PROPOSED (`OQ-08`) |
| S9 | Minimize personal information collection | PROPOSED |
| S10 | Fail safely on authorization/integration/validation failure | PROPOSED |
| S11 | No payment gateway; no unapproved third-party services | CONFIRMED (`NG-01`, `BOOK-09`) |
| S12 | Integration failure does not corrupt core CMS content or enquiry records | PROPOSED |

---

## 7. Migration strategy

- No existing application data to migrate (greenfield project).
- Database migrations: versioned SQL migrations via Supabase CLI; each migration reviewed before application; rollback procedure defined per migration.
- Seed data: no production personal data; use `SAMPLE`-labeled fixtures only.
- Environment variables: `.env.example` template committed; real values never committed; secret storage per environment.

---

## 8. Deployment plan (Cloudflare-first, per `P03-03` §5)

| Item | Detail |
| --- | --- |
| Hosting target | Cloudflare-first (compatibility of Next.js features to be verified before implementation) |
| Environments | Development, preview, production kept separate |
| Secrets | Environment variables and secret storage; never committed |
| Migrations | Database migration and rollback procedures defined before D10 |
| Health checks | Defined before D10 |
| Monitoring/backup verification | Defined before D10 |
| Incident response | Defined before D10 |
| Production deployment | Requires separate explicit approval (not part of this report) |
| Free-tier verification | `OQ-25` — verify current provider terms before selecting services/assets |

---

## 9. Unresolved blockers (must be resolved before D1 development)

| ID | Question | Impact if unresolved |
| --- | --- | --- |
| OQ-01 | 13 CMS module names/definitions/order/grouping | Cannot implement CMS modules or module navigation |
| OQ-02 | Role/permission matrix | Cannot implement RBAC, CMS access control, hidden-vs-disabled rules |
| OQ-03 | Enquiry fields/validation rules | Cannot implement booking form backend |
| OQ-05 | Status transitions/actors | Cannot implement publishing/enquiry workflow |
| OQ-06/OQ-07 | MFA/session policy | Cannot implement MFA enforcement, session timeout |
| OQ-08 | Audit scope | Cannot implement audit logging |
| OQ-11 | Media/analytics capability scope | Cannot implement media limits, alt-text rules |
| OQ-19/OQ-20 | Integration providers/scope | Cannot implement integrations |
| OQ-22 | Backup retention/RTO/provider | Cannot implement backup/recovery |
| OQ-25 | Free-tier feasibility | Cannot confirm zero-budget deployment viability |
| OQ-24 | Version control | Cannot initialize repository safely |

**Gate 0 not formally passed** (`P03-00`); Stages 1–8 proceeded on owner instruction while blockers remain.

---

## 10. Gate D0 stop point and authorization request

**This readiness report is complete.** Development readiness (D0) inputs are partially complete — architecture direction and design artifacts are approved, but detailed architecture specification, CMS module register, role matrix, data model, integration contracts, and backup design remain unresolved.

**Authorization requested**
1. **No development is authorized by this report.** This is Prompt 10 planning only.
2. To begin development, the project owner must:
   - Resolve or acknowledge the open questions above (especially `OQ-01`, `OQ-02`)
   - Approve the detailed architecture specification (all `P03-03` §2 items)
   - Provide explicit authorization for a Prompt 11 development task with an exact task ID and exact task description
3. No code changes, installs, commits, pushes, merges, or deploys are authorized without that separate explicit approval.

**Next recommended task:** Owner to review this readiness report and either (a) authorize resolution of blocking open questions, or (b) issue a Prompt 11 task with exact ID, exact description, and explicit authorization. I will not start development automatically.
