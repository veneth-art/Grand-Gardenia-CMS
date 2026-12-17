# System Context Diagram (ARCH-01)

**Document ID:** GG-ARCH-01  
**Status:** DRAFT — Architecture Artefact Production  
**Date:** 2026-12-17  
**Phase:** D0 — Architecture Artefact Production  
**Authorization:** Design documentation only. No application code.

## 1. Purpose

Define the system boundary of the Grand Gardenia CMS and its interactions with external systems and actors. This artefact establishes the system boundary for all subsequent architecture artefacts.

## 2. System Boundary

**System:** Grand Gardenia CMS  
**Boundary:** All components within the CMS platform including public website, CMS authentication, CMS shell, CMS module workspaces, Supabase backend, and Supabase Storage.

## 3. External Systems

| External System | Type | Data Flow Direction | Purpose |
|-----------------|------|---------------------|---------|
| WhatsApp Business | External API | Outbound/Inbound | Enquiry notifications and staff alerts |
| Resend | External API | Outbound | Email notifications (enquiry confirmation, staff alerts) |
| Google Maps Embed | External API | Outbound | Map embed on public Contact page |
| Google Analytics 4 | External API | Outbound | Public website analytics and CMS analytics |
| Google Search Console | External API | Outbound | Public website SEO analytics |
| Google Calendar | External API | Outbound/Inbound | Calendar sync for event scheduling |
| Social Platform APIs | External API | Outbound | Social media links/feeds |

## 4. Actors

| Actor | Role | Interacts With |
|-------|------|----------------|
| Public Website Visitor | Unauthenticated user | Public website pages, Booking enquiry form |
| CMS Staff User | Authenticated user | CMS shell, CMS module workspaces |
| CMS Administrator | Authenticated user with admin role | CMS shell, CMS module workspaces, user management |
| System Administrator | Infrastructure role | Supabase configuration, backup management |

## 5. Data Flow Summary

| Data Flow | Source | Destination | Data Type | Frequency |
|-----------|--------|-------------|-----------|-----------|
| Booking enquiry submission | Public Website Visitor | CMS (booking_enquiries table) | Form data (name, email, phone, dates, guests, room interest, message) | Per enquiry submission |
| Enquiry notification | CMS | WhatsApp Business, Resend | Enquiry reference, status, contact info | Per enquiry submission |
| Enquiry status change | CMS Staff User | CMS (booking_enquiries table) | Status change, reason, timestamp | Per status change |
| Content item creation | CMS Staff User | CMS (content_items table) | Content item data (title, slug, body, status, SEO metadata) | Per content creation |
| Content preview | CMS Staff User | CMS (preview surface) | Content item data (rendered) | Per preview request |
| Media upload | CMS Staff User | Supabase Storage | Media file, metadata | Per upload |
| Analytics event | Public Website Visitor | Google Analytics 4 | Page view, event data | Per page view/event |

## 6. Existing Sources

- `03-architecture/system-architecture.md` — Approved technology stack direction
- `03-architecture/integration-architecture.md` — Approved integration categories and providers
- `01-requirements/02_SCOPE_AND_REQUIREMENTS.md` — Approved requirements

## 7. Missing Inputs

| Input | Source | Status |
|-------|--------|--------|
| Approved brand assets (logo, colours, typography, photography) | GG-BRAND-001 | Pending — OQ-09 |
| Integration provider credentials | Resend, WhatsApp Business | Pending — integration setup |
| Free-tier capacity verification | Supabase, Cloudflare | GG-BUDGET-002 — pending verification |

## 8. Acceptance Criteria

- [ ] All 7 external integration categories identified
- All data flows from public website visitor and CMS staff user identified
- System boundary clearly defined
- Data flow directions and data types specified
- Consistency with `03-architecture/integration-architecture.md`

## 9. Verification Method

Visual inspection against `03-architecture/integration-architecture.md` and `01-requirements/02_SCOPE_AND_REQUIREMENTS.md`.

## 10. Related Decision IDs

- GG-CMS-001 (13 CMS modules)
- GG-INT-002 (Seven integration categories)
- GG-BUDGET-002 (Zero-budget architecture)
- GG-AUTH-002 (Authentication and MFA)

## 11. Outstanding Risks

- External provider rate limits not yet verified against actual usage
- External provider rate limits not yet verified against actual usage
- External provider rate limits not yet verified against actual usage
- External provider rate limits not yet verified against actual usage
- External provider rate limits not yet verified against actual usage
- External provider rate limits not yet verified against actual usage
- External provider rate limits not yet verified against actual usage
