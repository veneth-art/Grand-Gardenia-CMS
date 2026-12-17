# Container/Component Architecture (ARCH-03)

**Document ID:** GG-ARCH-03  
**Status:** DRAFT — Architecture Artefact Production  
**Date:** 2026-12-17  
**Phase:** D0 — Architecture Artefact Production  
**Authorization:** Design documentation only. No application code.

## 1. Purpose

Define the container/component architecture of the Grand Gardenia CMS, including frontend components, backend services, database containers, and their relationships. This artefact decomposes the high-level architecture into concrete components with clear responsibilities and interfaces.

## 2. Component Inventory

### Public Website Components

| Component | Technology | Responsibility | Depends On |
|-----------|------------|----------------|------------|
| Public Pages (PUB-01..PUB-10) | Next.js App Router, React | Render approved public pages | Supabase Database (content_items, media_assets) |
| Booking Enquiry Form | Next.js App Router, React | Collect booking enquiry data | Supabase Database (booking_enquiries) |
| Header Navigation | React | Navigation across 10 approved pages | None |
| Footer | React | Footer links and contact information | None |
| Mobile Menu | React | Mobile navigation drawer | None |
| Skip Link | React | Accessibility skip-to-main | None |

### CMS Shell Components

| Component | Technology | Responsibility | Depends On |
|-----------|------------|----------------|------------|
| CMS Shell | Next.js App Router, React | Authenticated shell with module navigation | Supabase Auth (session) |
| CMS Account Menu | React | Profile and sign-out controls | Supabase Auth (session) |
| Module Navigation | React | Navigation to module workspaces | Supabase Auth (session, role-based filtering) |

### CMS Module Workspace Components

| Component | Technology | Responsibility | Depends On |
|-----------|------------|----------------|------------|
| Enquiry List | Next.js App Router, React | Display booking enquiry list | Supabase Database (booking_enquiries) |
| Enquiry Detail | Next.js App Router, React | Display enquiry detail and status update | Supabase Database (booking_enquiries) |
| Content List | Next.js App Router, React | Display content item list | Supabase Database (content_items) |
| Content Editor | Next.js App Router, React | Edit content items | Supabase Database (content_items) |
| Preview Surface | Next.js App Router, React | Preview content item | CMS Content Editor |
| Review Queue | Next.js App Router, React | Display pending review queue | Supabase Database (content_items) |
| Review Decision Panel | Next.js App Router, React | Review decision (approve/return) | Supabase Database (content_items) |
| Scheduling Panel | Next.js App Router, React | Schedule publication | Supabase Database (content_items) |
| Publication Status View | Next.js App Router, React | Display publication status | Supabase Database (content_items) |
| Media Library | Next.js App Router, React | Display media asset grid | Supabase Storage, Supabase Database (media_assets) |
| Upload Dialog | Next.js App Router, React | Upload media assets | Supabase Storage |
| Asset Detail/Metadata Panel | Next.js App Router, React | Display and edit asset metadata | Supabase Storage, Supabase Database (media_assets) |

## 3. Component Relationships

```
Public Website
├── Home Page
├── About Page
├── Rooms Page
├── Dining Page
├── Events Page
├── Gallery Page
├── Offers Page
├── Contact Page
├── Booking Enquiry Page → Supabase Database (booking_enquiries)
└── Reviews Page

CMS Shell
├── Shell Navigation → Supabase Auth (session)
├── Account Menu → Supabase Auth (session)
└── Module Navigation → Supabase Auth (session, role-based filtering)

CMS Module Workspaces
├── Enquiry List → Supabase Database (booking_enquiries)
├── Enquiry Detail → Supabase Database (booking_enquiries)
├── Content List → Supabase Database (content_items)
├── Content Editor → Supabase Database (content_items)
├── Preview Surface → CMS Content Editor
├── Review Queue → Supabase Database (content_items)
├── Review Decision Panel → Supabase Database (content_items)
├── Scheduling Panel → Supabase Database (content_items)
├── Publication Status View → Supabase Database (content_items)
├── Media Library → Supabase Storage, Supabase Database (media_assets)
├── Upload Dialog → Supabase Storage
└── Asset Detail/Metadata Panel → Supabase Storage, Supabase Database (media_assets)
```

## 4. Component Interface Definitions

| Component | Input | Output | Dependencies |
|-----------|-------|--------|------------|
| Public Website Pages | URL path, user session | Rendered HTML page | Supabase Database (content_items, media_assets) |
| Booking Enquiry Form | Form data (name, email, phone, dates, guests, room interest, message) | Enquiry record in Supabase Database | Supabase Database (booking_enquiries) |
| Enquiry List | User session, role permissions | List of enquiry records | Supabase Database (booking_enquiries) |
| Enquiry Detail | Enquiry ID, user session, role permissions | Enquiry detail view, status update form | Supabase Database (booking_enquiries) |
| Content List | User session, role permissions | List of content items | Supabase Database (content_items) |
| Content Editor | Content item ID, user session, role permissions | Content item edit form | Supabase Database (content_items) |
| Preview Surface | Content item ID, user session | Preview rendering | CMS Content Editor |
| Review Queue | User session, role permissions | List of pending review items | Supabase Database (content_items) |
| Review Decision Panel | Content item ID, user session, role permissions | Decision (approve/return) form | Supabase Database (content_items) |
| Scheduling Panel | Content item ID, date/time, user session | Scheduled publication record | Supabase Database (content_items) |
| Publication Status View | User session, role permissions | List of publication statuses | Supabase Database (content_items) |
| Media Library | User session, role permissions | List of media assets | Supabase Storage, Supabase Database (media_assets) |
| Upload Dialog | File, user session | Uploaded media asset | Supabase Storage |
| Asset Detail/Metadata Panel | Asset ID, user session | Asset metadata form | Supabase Storage, Supabase Database (media_assets) |

## 5. Existing Sources

- `03-architecture/system-architecture.md` — Approved technology stack direction
- `03-architecture/api-architecture.md` — Approved API routes
- `01-requirements/02_SCOPE_AND_REQUIREMENTS.md` — Approved requirements
- `phase-03/P03-80_HANDOFF_PART1.md` — Screen inventory
- `phase-03/P03-82_HANDOFF_PART3.md` — Screen traceability

## 6. Missing Inputs

| Input | Source | Status |
|-------|--------|--------|
| Component interface specifications | ARCH-05 (API Specification) | Pending |
| Component security policies | ARCH-13 (Security Threat Model) | Pending |
| Component deployment topology | ARCH-12 (Deployment Architecture) | Pending |

## 7. Acceptance Criteria

- [ ] All CMS module workspaces identified
- All component responsibilities documented
- All component dependencies identified
- All component input/output defined
- Consistency with `03-architecture/system-architecture.md`
- Consistency with `03-architecture/api-architecture.md`
- Consistency with `03-architecture/security-architecture.md`

## 8. Verification Method

Visual inspection against `03-architecture/system-architecture.md` and `03-architecture/api-architecture.md`.

## 9. Related Decision IDs

- GG-CMS-001 (13 CMS modules)
- GG-RBAC-001 (Six RBAC roles)
- GG-AUTH-002 (Authentication and MFA)

## 10. Outstanding Risks

- Component coupling between CMS shell and module workspaces not yet defined
- Error handling between components not specified
- Caching strategy not defined
