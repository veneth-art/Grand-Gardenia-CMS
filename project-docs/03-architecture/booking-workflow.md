# Booking Workflow (ARCH-08)

**Document ID:** GG-ARCH-08  
**Status:** DRAFT — Architecture Artefact Production  
**Date:** 2026-12-17  
**Phase:** D0 — Architecture Artefact Production  
**Authorization:** Design documentation only. No application code.

## 1. Purpose

Define the booking enquiry workflow for the Grand Gardenia CMS, including status transitions, actor permissions, and notification triggers.

## 2. Approved Booking Statuses

| Status | Description | Allowed Transitions From | Allowed Transitions To |
|--------|-------------|--------------------------|------------------------|
| New Request | Initial status after visitor submits enquiry | None | Pending Review, Cancelled |
| Pending Review | Staff has reviewed and is processing | New Request | Confirmed, Rejected, Cancelled |
| Confirmed | Staff has confirmed the booking | Pending Review | Cancelled |
| Rejected | Staff has rejected the enquiry | Pending Review | Cancelled |
| Cancelled | Enquiry cancelled by visitor or staff | New Request, Pending Review, Confirmed, Rejected | Completed |
| Completed | Enquiry process completed | Cancelled | None |

## 3. Transition Rules

| Transition | From Status | To Status | Allowed Actors | Conditions |
|------------|-------------|-----------|--------------|------------|
| Submit Enquiry | None | New Request | Public Website Visitor | Valid form submission |
| Submit for Review | New Request | Pending Review | CMS Staff | Valid enquiry record |
| Approve | Pending Review | Confirmed | CMS Staff (Booking Manager+) | Valid enquiry record |
| Reject | Pending Review | Rejected | CMS Staff (Booking Manager+) | Valid enquiry record |
| Cancel | New Request | Cancelled | CMS Staff, Public Website Visitor | Valid enquiry record |
| Cancel | Pending Review | Cancelled | CMS Staff | Valid enquiry record |
| Cancel | Confirmed | Cancelled | CMS Staff | Valid enquiry record |
| Cancel | Rejected | Cancelled | CMS Staff | Valid enquiry record |

## 4. Actor Permissions

| Role | Can Submit Enquiry | Can View Enquiries | Can Update Status | Can Cancel |
|------|-------------------|-------------------|-------------------|------------|
| Public Website Visitor | Yes | No | No | No (own enquiry only) |
| Staff/Viewer | Yes | Yes | No | Yes (own enquiry) |
| Booking Manager | Yes | Yes | Yes | Yes |
| Content Manager | Yes | Yes | No | Yes |
| Marketing Manager | Yes | Yes | No | Yes |
| Administrator | Yes | Yes | Yes | Yes |
| Super Admin | Yes | Yes | Yes | Yes |

## 5. Status Transition Flow

```
New Request
    │
    ├─ Submit for Review ─────────────→ Pending Review
    │                                   │
    │                                 ┌───┴───┐
     Cancel ─────────────────────────→│ Approve  │──────→ Confirmed
                                      │          │          │
                                      │          │          └── Cancel ──→ Cancelled
                                      │          │
                                      │          └── Reject ──────────→ Rejected
                                      │                                    │
                                      │                                    └── Cancel ──→ Cancelled
                                      │
                                      └────────────────────────────────────────→ Cancelled
```

## 6. Actor Rules

| Rule | Description |
|------|-------------|
| Public visitors can only submit enquiries, not view or modify them |
| Staff/Viewer can view all enquiries but cannot change status |
| Booking Manager can submit, view, and update enquiry status |
| Super Admin can perform all actions on enquiries |
| Once cancelled, an enquiry cannot be re-opened |

## 7. Existing Sources

- `01-requirements/02_SCOPE_AND_REQUIREMENTS.md` §2 — Approved enquiry workflow
- `08_DECISION_AND_CHANGE_LOG.md` GG-WORKFLOW-001 — Approved statuses and transitions
- `04-ui-ux/user-flows.md` — Stage 2 user flows

## 8. Missing Inputs

| Input | Source | Status |
|-------|--------|--------|
| Notification templates | GG-INT-002 | Pending |
| Duplicate protection rules | GG-BOOK-002 | Pending |
| Duplicate detection algorithm | Not defined | Pending |

## 9. Acceptance Criteria

- [ ] All six statuses documented
- All transitions documented with actors and conditions
- All actor permissions documented
- Consistency with `01-requirements/02_SCOPE_AND_REQUIREMENTS.md` §2
- Consistency with `08_DECISION_AND_CHANGE_LOG.md` GG-WORKFLOW-001

## 10. Verification Method

Compare against `01-requirements/02_SCOPE_AND_REQUIREMENTS.md` §2 and `08_DECISION_AND_CHANGE_LOG.md` GG-WORKFLOW-001.

## 11. Related Decision IDs

- GG-WORKFLOW-001 (Six booking statuses)
- GG-BOOK-001 (Booking enquiry only, no payment gateway)
- GG-BOOK-002 (Booking enquiry fields, validation rules)
- GG-RBAC-001 (Six RBAC roles)

## 12. Outstanding Risks

- Duplicate detection algorithm not defined
- Notification templates not defined
- Enquiry confirmation email template not defined
- Staff notification routing not defined
