# RBAC Architecture (ARCH-07)

**Document ID:** GG-ARCH-07  
**Status:** DRAFT — Architecture Artefact Production  
**Date:** 2026-12-17  
**Phase:** D0 — Architecture Artefact Production  
**Authorization:** Design documentation only. No application code.

## 1. Purpose

Define the Role-Based Access Control (RBAC) architecture for the Grand Gardenia CMS, including roles, permissions, and access control rules.

## 2. Role Definitions

| Role | Description | Default Permissions |
|------|-------------|---------------------|
| Super Admin | Full system access | All actions on all resources |
| Administrator | Full CMS access except user management | All CMS actions except user management |
| Content Manager | Content creation and management | Content create/read/update/delete, media management |
| Booking Manager | Booking enquiry management | Enquiry list, detail, status update |
| Marketing Manager | Content and offers management | Content create/read/update/delete, offers management |
| Staff/Viewer | Read-only access | Read-only access to all surfaces |

## 3. Role-Permission Matrix

| Resource | Super Admin | Administrator | Content Manager | Booking Manager | Marketing Manager | Staff/Viewer |
|----------|-------------|-----------------|-----------------|-----------------|-------------------|-------------|
| Public Pages | Read | Read | Read | Read | Read | Read |
| Booking Enquiries | CRUD | CRUD | Read | CRUD | Read | Read |
| Content Items | CRUD | CRUD | CRUD | Read | CRUD | Read |
| Media Assets | CRUD | CRUD | CRUD | Read | CRUD | Read |
| Reviews | CRUD | CRUD | CRUD | Read | Read | Read |
| Settings | CRUD | CRUD | Read | Read | Read | Read |
| Users | CRUD | Read | Read | Read | Read | Read |
| Audit Logs | Read | Read | Read | Read | Read | Read |

## 4. Permission Definitions

| Permission | Description | Roles |
|------------|-------------|-------|
| bookings.read | View booking enquiries | All roles |
| bookings.create | Create booking enquiries | All roles (public) |
| bookings.update | Update enquiry status | Super Admin, Administrator, Booking Manager |
| bookings.delete | Delete booking enquiries | Super Admin, Administrator |
| content.read | View content items | All roles |
| content.create | Create content items | Super Admin, Administrator, Content Manager |
| content.update | Update content items | Super Admin, Administrator, Content Manager |
| content.delete | Delete content items | Super Admin, Administrator |
| media.read | View media assets | All roles |
| media.create | Upload media assets | Super Admin, Administrator, Content Manager, Marketing Manager |
| media.update | Update media metadata | Super Admin, Administrator, Content Manager |
| media.delete | Delete media assets | Super Admin, Administrator |
| reviews.read | View reviews | All roles |
| reviews.create | Create reviews | Super Admin, Administrator |
| reviews.update | Update reviews | Super Admin, Administrator |
| reviews.delete | Delete reviews | Super Admin, Administrator |
| users.read | View user accounts | Super Admin |
| users.create | Create user accounts | Super Admin |
| users.update | Update user accounts | Super Admin |
| users.delete | Delete user accounts | Super Admin |
| audit_logs.read | View audit logs | All roles |

## 5. Access Control Rules

| Rule | Description | Enforcement |
|------|-------------|-------------|
| Deny by Default | All actions are denied unless explicitly permitted | Server-side (RLS) |
| Role Inheritance | Higher roles inherit permissions of lower roles | Application layer |
| Permission Checking | All actions checked against role permissions | Server-side (RLS) |
| Access Denied UI | Generic message, no resource existence revelation | Frontend + Backend |
| Session Expiry | Session expires after 30 minutes idle, 12 hours absolute | Middleware |

## 6. Existing Sources

- `03-architecture/security-architecture.md` — Approved security rules
- `08_DECISION_AND_CHANGE_LOG.md` GG-RBAC-001 — Six RBAC roles
- `01-requirements/02_SCOPE_AND_REQUIREMENTS.md` §6 — Authentication and access

## 7. Missing Inputs

| Input | Source | Status |
|-------|--------|--------|
| Role-to-permission mapping detail level | ARCH-D-07 | Pending |
| Permission inheritance rules | Not defined | Pending |
| Session storage location | ARCH-D-05 | Pending |

## 8. Acceptance Criteria

- [ ] All six roles defined
- All permissions mapped to roles
- All resource actions covered
- Deny-by-default rule documented
- Consistency with `03-architecture/security-architecture.md`
- Consistency with `08_DECISION_AND_CHANGE_LOG.md` GG-RBAC-001

## 9. Verification Method

Compare against `03-architecture/security-architecture.md` and `08_DECISION_AND_CHANGE_LOG.md` GG-RBAC-001.

## 10. Related Decision IDs

- GG-RBAC-001 (Six RBAC roles)
- GG-AUTH-002 (Authentication and MFA)
- GG-CMS-001 (13 CMS modules)

## 11. Outstanding Risks

- Role-to-permission mapping not fully specified
- Session storage location not defined
- Permission inheritance rules not defined
