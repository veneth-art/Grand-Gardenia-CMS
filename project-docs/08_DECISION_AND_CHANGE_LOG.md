# Grand Gardenia CMS — Decision and Change Log

Use this document to record formal decisions. Update it only when the project owner makes or confirms a decision.

## 1. Current approved decision register

| ID | Decision | Status | Notes |
|---|---|---|---|
| GG-REQ-001 | Phase 01 requirements specification | APPROVED | Approved by project owner |
| GG-ARCH-001 | Phase 02 architecture direction through Task 09 | APPROVED WITH CONDITIONS | Assessment direction only; no implementation |
| GG-SCOPE-001 | Ten public pages | APPROVED | See `02_SCOPE_AND_REQUIREMENTS.md` |
| GG-BOOK-001 | Booking enquiry only; no payment gateway | APPROVED | Six enquiry statuses defined |
| GG-PUB-001 | Draft, preview, approval, scheduling, revisions, auto-unpublish | APPROVED | Exact role transitions still require specification |
| GG-AUTH-001 | Email/password + Google authentication + MFA | APPROVED | Detailed enforcement policy still requires specification |
| GG-INT-001 | WhatsApp, email, maps, analytics, search, calendar, social | APPROVED | No additional integrations |
| GG-BACKUP-001 | Advanced backup/recovery; preferred RPO 24 hours; independent encrypted backup | APPROVED DIRECTION | RTO/retention/provider details need specification |
| GG-BUDGET-001 | Strict zero-budget policy | APPROVED | No paid service or charge without explicit approval |
| GG-TECH-001 | Next.js, TypeScript, Tailwind, Supabase, RLS, Cloudflare-first direction | APPROVED DIRECTION | Verify compatibility and free-tier feasibility |
| GG-DESIGN-001 | Phase 03 UI/UX design process | NEXT PHASE | Final designs not yet approved |
| GG-DEV-001 | Application development | NOT AUTHORIZED | Requires explicit approval |
| GG-DEPLOY-001 | Production deployment | NOT AUTHORIZED | Requires separate explicit approval |
| GG-CMS-001 | Thirteen CMS modules: Content Management, Rooms Management, Dining Management, Events Management, Gallery Management, Offers Management, Bookings Management, Contacts Management, Reviews Management, Analytics, Users Management, Settings, Audit Logs | APPROVED | Four navigation groups and dashboard landing page approved |
| GG-RBAC-001 | Six RBAC roles: Super Admin, Administrator, Content Manager, Booking Manager, Marketing Manager, Staff/Viewer | APPROVED | Server-side authorization, least-privilege, deny-by-default |
| GG-BOOK-002 | Booking enquiry fields, conditional fields, validation rules, duplicate protection, consent tracking, automatic reference numbers | APPROVED | Enquiry-only system; no payment collection |
| GG-WORKFLOW-001 | Six booking statuses: New Request, Pending Review, Confirmed, Rejected, Cancelled, Completed; transitions and actor records approved | APPROVED | Transition permissions, actor records, timestamps, reasons, notifications approved |
| GG-AUTH-002 | Email/password + Google authentication; mandatory TOTP MFA for all six roles; 30-min idle timeout, 12-hour absolute lifetime, 7-day remember-me limit | APPROVED | Login protection and secure session management approved |
| GG-CMS-002 | Professional media management, advanced analytics, basic SEO; media limits, image formats, analytics metrics, SEO fields approved | APPROVED | Free-tier feasibility verified separately under GG-BUDGET-002 |
| GG-INT-002 | Seven integration categories: WhatsApp Business, Resend, Google Maps Embed, Google Analytics 4, Google Search Console, Google Calendar, official social platform links/APIs | APPROVED | No payment gateway; no paid integration commitment |
| GG-BACKUP-002 | Advanced backup: RPO 24 hours, target RTO 24 hours, daily backup, 7-day daily retention, 4-week weekly retention, 3-month monthly retention, encrypted off-site backups, monthly restore verification | APPROVED | Supabase Free does not provide automatic backups; independent backup procedures required |
| GG-BUDGET-002 | Strict zero-budget architecture; free-tier services only; free-tier limits, backup limitations, provider restrictions identified | APPROVED | No paid subscriptions, paid APIs, paid infrastructure, paid domains, or automatic paid upgrades without explicit approval |
| GG-BRAND-001 | Brand assets: official Grand Gardenia logo, colours, typography, photography; replaceable placeholders where official assets unavailable | APPROVED | Brand pack not yet supplied; sample content labelled as such only |
| GG-PRIVACY-001 | Consent standard: explicit purpose-specific consent and privacy controls aligned with Indian data protection law; consent records, notice versions, withdrawal handling, retention policies, customer data access restrictions | APPROVED | Consent standard aligned with applicable Indian data protection law |
| GG-INTEGRATION-001 | Integration failure UX: resilient failure handling for all external integrations; preserve enquiries, clear error messages, retry options, admin alerts, failure logs, manual fallback workflows; failures must not prevent core CMS functionality | APPROVED | Generic failure-state pattern for form submission and notifications |
| GG-DOCS-001 | Canonical documentation location: Grand Gardenia CMS Git repository as single source of truth; structured docs/ directory with version history, document ownership, approval records | APPROVED | project-docs/ treated as working copy; docs/ directory structure proposed |
| GG-ARCH-001 | Architecture artefacts: 14 required artefacts covering system context, high-level architecture, components, database, APIs, authentication, RBAC, booking workflow, integrations, failure handling, backup and recovery, deployment, security threat modelling, data lifecycle | APPROVED | Required before implementation; separate D0 readiness task batch |

## 2. Open decisions / missing authoritative details

All open decisions from Section 2 have been formally resolved and recorded in Section 1 (see GG-CMS-001 through GG-ARCH-001). The following items remain outside the approved scope and require separate explicit approval before any work proceeds:

- Actual brand assets (logo files, colour values, typography files, photography) — GG-BRAND-001 establishes the approach (use official assets; replaceable placeholders where unavailable) but the actual brand pack has not been supplied
- Independent verification of Cloudflare/Supabase free-tier capacity against live provider terms (GG-BUDGET-002 self-assessed against published terms; not independently verified)
- Final deployment topology and rollback procedure (GG-ARCH-001 approves the architecture artefacts requirement; the actual artefacts must be produced as a separate D0 readiness task)

## 3. Change request template

### Change ID
GG-CHG-[number]

### Requested change
[Describe the change]

### Reason
[Why is it needed?]

### Affected requirements / screens / components
[List impacted items]

### Impact assessment
- Scope:
- UX:
- Architecture:
- Security/privacy:
- Cost:
- Schedule:
- Testing/operations:

### Alternatives considered
[List options]

### Recommendation
[Clearly mark as proposed]

### Owner decision
PENDING / APPROVED / REJECTED

### Approval date
[Date]

### Implementation authorization
NOT AUTHORIZED / AUTHORIZED FOR TASK [ID ONLY]

## 4. Approval record template

**Milestone:**  
**Decision:** APPROVED / APPROVED WITH CONDITIONS / REJECTED  
**Conditions:**  
**Authorized next task:**  
**Explicitly excluded actions:**  
**Date:**  

An approval applies only to the milestone and actions explicitly stated. It does not grant blanket permission for later phases.
