# Grand Gardenia CMS — Architecture and Technical Guardrails

## 1. Approved direction

The current architecture direction is:
- Frontend: Next.js, TypeScript, and Tailwind CSS
- Backend/data platform: Supabase, including PostgreSQL, Auth, and Storage
- Database security: PostgreSQL Row-Level Security (RLS)
- Hosting/deployment direction: Cloudflare-first
- Budget: strict zero-budget policy

This is an approved direction for further design and feasibility work.


## 2. Architecture decisions still requiring detailed specification

Before implementation, produce and review:
- System context diagram
- Container/component architecture
- Frontend route and rendering strategy
- Supabase schema and relationship model
- RLS policy matrix for every protected table and storage bucket
- Authentication and MFA enforcement design
- Role/permission matrix
- API and server-action contracts
- Integration data-flow diagrams
- Error handling and retry strategy
- Logging and audit-event specification
- Backup/restore runbook
- Environment and secret-management plan
- Deployment topology and rollback plan
- Free-tier limits and capacity assumptions

Do not infer missing details as approved decisions.

## 3. Security rules

- Apply least privilege.
- Enforce authorization on the server and database; hiding a UI control is not authorization.
- Use RLS for protected Supabase data.
- Never expose service-role keys, private API keys, or secrets in browser code, source control, logs, or screenshots.
- Validate and sanitize untrusted input at trust boundaries.
- Restrict file type, size, and upload permissions.
- Protect authentication and session flows against common abuse.
- Use secure cookie/session settings appropriate to the selected architecture.
- Log security-relevant events without recording passwords, tokens, or unnecessary personal data.
- Avoid collecting unnecessary personal information.
- Document data retention, deletion, and access policies.
- Fail safely when authorization, integration, or validation checks fail.

## 4. Integration boundaries

Only WhatsApp, email, maps, analytics, search, calendar, and social integrations are in the approved scope. Their exact providers and API products are not yet confirmed here.

Do not:
- Add a payment gateway.
- Add unapproved third-party services.
- hardcode secrets.
- assume free-tier availability without checking current provider terms.
- allow an integration failure to corrupt core CMS content or enquiry records.

## 5. Deployment and operational rules

- Cloudflare-first is the deployment direction.
- Verify compatibility of the selected Next.js features and hosting target before implementation.
- Identify any Supabase/Cloudflare runtime constraints early.
- Keep development, preview, and production environments separate.
- Use environment variables and secret storage; never commit secrets.
- Define database migration and rollback procedures.
- Define health checks, monitoring, backup verification, and incident response.
- Do not deploy to production without explicit approval.

## 6. Technical decision record

For each proposed technical choice, record:
- Decision ID
- Problem being solved
- Options considered
- Evidence and compatibility findings
- Free-tier and cost implications
- Security/privacy implications
- Operational risks
- Recommendation
- Approval status and approver

Mark unapproved decisions as **PROPOSED**, not **APPROVED**.
