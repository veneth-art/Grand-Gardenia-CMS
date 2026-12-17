# Grand Gardenia CMS — Approved Scope and Requirements

## 1. Public website pages

The approved public page list contains these 10 pages:

1. Home
2. About
3. Rooms
4. Dining
5. Events
6. Gallery
7. Offers
8. Contact
9. Booking
10. Reviews

Do not add, remove, merge, or rename top-level pages without approval. Reusable sections and detail views may be proposed, but must be mapped back to the approved page structure.

## 2. Booking enquiry workflow

The website supports booking enquiries only. It does not process payments or automatically guarantee availability.

Approved enquiry statuses:
- New Request
- Pending Review
- Confirmed
- Rejected
- Cancelled
- Completed

The UI must make the distinction between an enquiry and a confirmed booking clear to visitors and staff.

The detailed form fields, validation rules, notification templates, and status-transition permissions must be documented during design/specification. Do not invent operational policies.

## 3. Content management and publishing

Approved editorial workflow:
1. Draft content
2. Preview
3. Submit for approval / review
4. Approve or return for changes
5. Schedule publication
6. Publish at the scheduled time
7. Support revisions/history
8. Support automatic unpublishing where configured

The UI must visibly distinguish draft, pending review, approved, scheduled, published, and unpublished states where applicable. Exact state transitions and role permissions must be confirmed in the detailed workflow specification.

## 4. Approved capability areas

The requirements include:
- Hybrid CMS editor
- Professional media management
- Advanced analytics
- Advanced booking-enquiry / CRM workflow
- Basic SEO management
- Role-based access control (RBAC)
- Email/password authentication
- Google authentication
- Multi-factor authentication (MFA)
- Secure sessions and login protection
- Activity/audit logs
- Input validation and secure file uploads
- Advanced backup and recovery
- Preview, approval, scheduled publishing, revisions, and auto-unpublish

The approved requirements record refers to 13 CMS modules, but the full authoritative module-by-module names and definitions are not available in this handoff. Do not fabricate a list of 13 modules. Recover the approved module register from the project decision record before finalizing detailed navigation and module screens.

## 5. Approved external integrations

Only these seven integration categories are approved:
1. WhatsApp
2. Email
3. Maps
4. Analytics
5. Search
6. Calendar
7. Social

No other integrations are approved. Payment gateway integration is explicitly excluded.

For each approved integration, document purpose, data exchanged, consent/privacy implications, failure behavior, free-tier limits, and configuration ownership before implementation.

## 6. Authentication and access

Approved authentication options:
- Email and password
- Google sign-in
- MFA

Both email/password and Google authentication are required. MFA is also required. Design the screens and flows, but do not assume the final role matrix or exact MFA enforcement policy. Those must be explicitly specified and approved.

## 7. Backup and recovery

- Advanced backup and recovery capability is required.
- Preferred Recovery Point Objective (RPO): 24 hours.
- Backup direction: independent external backup, encrypted.
- The backup/recovery design must cover backup verification, restore testing, access control, retention, failure alerts, and documented recovery steps.
- The detailed retention period, Recovery Time Objective (RTO), and provider choice must be confirmed in the approved technical specification.

## 8. Accessibility and responsive behavior

Design for:
- Keyboard access and visible focus
- Semantic structure and clear labels
- Sufficient contrast
- Readable typography
- Accessible validation and error messages
- Touch-friendly mobile controls
- Responsive layouts across desktop, tablet, and mobile

Use WCAG 2.2 AA as the design and QA target unless the project owner approves another target. Treat this as a quality target, not a claim of certification.
