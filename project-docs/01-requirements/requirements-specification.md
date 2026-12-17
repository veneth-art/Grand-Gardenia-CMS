# Requirements Specification

## Overview
This document captures the approved requirements for the Grand Gardenia CMS project. All requirements are derived from the approved project brief and scope documentation.

## Public Website Pages (10 Approved)
1. Home
2. About
3. Rooms
4. Dining
5. Events
6. Gallery
7. Offers
8. Contact
9. Booking (enquiry form)
10. Reviews

**Constraint:** No top-level page may be added, removed, merged, or renamed without approval.

## Booking Enquiry Workflow
- **Purpose:** Website supports booking enquiries only
- **Constraint:** No payment processing or automatic availability guarantee
- **Approved Statuses:** New Request → Pending Review → Confirmed / Rejected → Cancelled → Completed
- **UI Rule:** Must clearly distinguish enquiry from confirmed booking

## Editorial Workflow (6 States)
Draft → Preview → Pending Review → Approved/Returned → Scheduled → Published → Unpublished

## Capability Areas (Approved)
1. Hybrid CMS editor
2. Professional media management
3. Advanced analytics
4. Advanced booking-enquiry / CRM workflow
5. Basic SEO management
6. RBAC
7. Email/password authentication
8. Google authentication
9. Multi-factor authentication (MFA)
10. Secure sessions and login protection
11. Activity/audit logs
12. Input validation and secure file uploads
13. Advanced backup and recovery

## Approved Integration Categories (7)
1. WhatsApp
2. Email
3. Maps
4. Analytics
5. Search
6. Calendar
7. Social

**Constraint:** No payment gateway. No unapproved integrations.

## Accessibility & Responsive
- Target: WCAG 2.2 AA (quality target, not certification)
- Keyboard access, visible focus, semantic structure, clear labels
- Sufficient contrast, readable typography
- Touch-friendly mobile controls
- Responsive layouts across desktop, tablet, mobile

## Zero-Budget Constraints
- No paid subscriptions, paid APIs, paid infrastructure, paid domains
- No automatic paid upgrades without explicit approval
