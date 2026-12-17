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

## 2. Open decisions / missing authoritative details

All open decisions from Section 2 have been formally resolved and recorded in Section 1 (see GG-CMS-001 through GG-BUDGET-002). The following items remain outside the approved scope and require separate explicit approval before any work proceeds:

- Hotel-approved brand assets, logo, colors, photography, copy, room details, facilities, prices, policies, and contact details (brand pack not yet supplied; sample content labelled as such only)
- Verified Cloudflare/Supabase free-tier capacity assumptions (free-tier feasibility self-assessed against published provider terms; not independently verified with providers)
- Final deployment topology and rollback procedure (requires separate explicit approval before any production deployment)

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
