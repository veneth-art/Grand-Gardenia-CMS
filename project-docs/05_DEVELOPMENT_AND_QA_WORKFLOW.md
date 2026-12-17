# Grand Gardenia CMS — Development, QA, and Release Workflow

**Status:** This document defines the future development process. It does not authorize implementation.

## Development stages

### D0 — Development readiness review
Required inputs:
- Approved requirements
- Approved architecture and deployment specification
- Approved high-fidelity designs and prototype
- Confirmed CMS module register
- Approved role/permission matrix
- Approved data model and integration contracts
- Approved backup/recovery design

Output: readiness report, unresolved blockers, implementation plan.

Gate: explicit approval to begin development.

### D1 — Repository and environment setup
- Inspect workspace before changing anything.
- Propose repository structure and dependencies.
- Establish environment separation.
- Add safe configuration templates, never real secrets.
- Document exact setup commands.
- Verify versions and compatibility.

Gate: approve setup plan before changes.

### D2 — Foundation and design system
- Build shared tokens and components.
- Implement responsive layout primitives.
- Add accessibility foundations.
- Add tests for shared components.

Gate: review foundation before feature development.

### D3 — Public website
- Implement approved pages in small increments.
- Use approved content and assets only.
- Connect enquiry submission only after backend contract approval.
- Test responsive and accessibility behavior.

Gate: review each agreed page group.

### D4 — Authentication and authorization
- Implement approved email/password and Google authentication.
- Implement MFA according to approved policy.
- Implement server-side authorization and RLS.
- Test allowed and denied access paths.

Gate: security review before CMS data is exposed.

### D5 — CMS modules
- Implement only the confirmed 13-module register.
- Follow approved role permissions.
- Implement audit logging for required actions.
- Test CRUD, validation, concurrency, and error handling.

Gate: module-by-module acceptance.

### D6 — Enquiry and publishing workflows
- Implement approved enquiry statuses and transitions.
- Implement draft, preview, approval, scheduling, revisions, and auto-unpublish.
- Define and test timezone behavior using IST.
- Ensure failed jobs are observable and recoverable.

Gate: workflow acceptance tests.

### D7 — Integrations
Implement only the seven approved categories: WhatsApp, email, maps, analytics, search, calendar, and social. Confirm provider and contract before each integration. Payment gateways remain excluded.

Gate: approve each provider, data flow, and cost/security review.

### D8 — Backup, recovery, and operational readiness
- Implement encrypted independent backup strategy.
- Validate 24-hour RPO target.
- Document restore procedures.
- Run restore tests in a safe environment.
- Define monitoring, alerts, incident response, and rollback.

Gate: recovery evidence review.

### D9 — Full QA and release candidate
- Functional tests
- Integration tests
- Authorization and RLS tests
- Security checks
- Accessibility checks
- Responsive/browser checks
- Performance checks
- Backup/restore verification
- Regression suite

Gate: release candidate approval.

### D10 — Deployment
- Verify target compatibility and current free-tier limits.
- Review environment variables and secrets.
- Confirm migrations and rollback plan.
- Deploy only after explicit production approval.
- Run smoke tests and monitor.

Gate: production deployment requires separate explicit approval.

## Required task execution format

For each approved task, Antigravity must provide:
1. Task objective and scope
2. Files/components expected to change
3. Risks and dependencies
4. Proposed implementation steps
5. Approval request if changes are not yet authorized
6. Actual changes made (only after approval)
7. Commands and tests executed
8. Test results and evidence
9. Known limitations
10. Next recommended task, without starting it automatically

## Testing rules

- Never claim a test passed unless it was actually run.
- Report exact test command, result, and relevant output.
- Add regression tests for bug fixes.
- Test both permitted and denied authorization paths.
- Test RLS using realistic user roles.
- Do not use production personal data in test fixtures.
- Do not hide, delete, or weaken failing tests to obtain a green result.
- Stop and report if a change requires an unapproved scope or architecture decision.

## Git and change control

- Inspect Git status before editing.
- Do not overwrite unrelated user work.
- Keep changes small and reviewable.
- Do not commit, push, merge, or release without explicit approval.
- Never commit `.env` files, tokens, service keys, or credentials.
