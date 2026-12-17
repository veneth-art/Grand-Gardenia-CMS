# High-Level Architecture Diagram (ARCH-02)

**Document ID:** GG-ARCH-02  
**Status:** DRAFT — Architecture Artefact Production  
**Date:** 2026-12-17  
**Phase:** D0 — Architecture Artefact Production  
**Authorization:** Design documentation only. No application code.

## 1. Purpose

Define the high-level architecture of the Grand Gardenia CMS, showing major components, their relationships, and data flow between them. This artefact decomposes the system boundary defined in ARCH-01 into major components.

## 2. System Components

| Component | Type | Technology | Responsibility |
|-----------|------|------------|----------------|
| Public Website | Frontend Application | Next.js 14, TypeScript, Tailwind CSS | Public-facing website serving 10 approved pages |
| CMS Shell | Frontend Application | Next.js 14, TypeScript, Tailwind CSS | Authenticated CMS shell with module navigation |
| CMS Module Workspaces | Frontend Application | Next.js 14, TypeScript, Tailwind CSS | CMS module surfaces (enquiry, content, media, etc.) |
| Supabase Auth | Backend Service | Supabase Auth | Email/password + Google authentication, MFA |
| Supabase Database | Database | PostgreSQL with RLS | Persistent storage for booking enquiries, content items, media assets, audit logs |
| Supabase Storage | Storage | Supabase Storage | Media asset storage |
| Supabase Realtime | Backend Service | Supabase Realtime | Real-time updates for status changes |

## 3. Component Diagram

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         PUBLIC WEBSITE (Next.js 14)                         │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │   Home      │  │   Rooms     │  │   Dining    │  │   Events    │        │
│  │   About     │  │   Gallery   │  │   Offers    │  │   Contact   │        │
│  │   Booking   │  │   Reviews   │  │             │  │             │        │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘        │
└─────────────────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTPS/REST
                              ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                     SUPASBASE AUTH (Authentication)                         │
│  Email/Password  │  Google OAuth  │  MFA (TOTP)  │  Session Management      │
└─────────────────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTPS/REST + RLS
                              ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                   SUPABASE DATABASE (PostgreSQL + RLS)                      │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │
│  │ booking_     │  │ content_     │  │ media_       │  │ audit_       │   │
│  │   enquiries  │  │   items      │  │   assets     │  │   logs       │   │
│  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘   │
└─────────────────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTPS/REST
                              ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                    CMS SHELL + MODULE WORKSPACES (Next.js 14)               │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │   Shell     │  │   Enquiry   │  │   Content   │  │   Review    │        │
│  │   (M01-M13) │  │   List      │  │   List/Editor │  │   Queue     │        │
│  │   Media     │  │   Scheduling│  │   Upload      │  │   User/Audit│        │
│  └─────────────┘  └─────────────┘  └─────────────┘  └─────────────┘        │
└─────────────────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTPS/REST
                              ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                    EXTERNAL INTEGRATIONS                                    │
│  WhatsApp Business  │  Resend (Email)  │  Google Maps Embed   │   GA4       │
│  Google Search Console │  Google Calendar  │  Social Platform APIs   │
└─────────────────────────────────────────────────────────────────────────────┘
```

## 4. Component Responsibilities

| Component | Responsibility | Depends On |
|-----------|----------------|------------|
| Public Website | Serve 10 approved public pages; handle booking enquiry intake | Supabase Auth (session), Supabase Database (booking_enquiries) |
| CMS Shell | Authenticated shell with module navigation; account menu | Supabase Auth (session), Supabase Database (content_items, media_assets) |
| CMS Module Workspaces | Provide module-specific functionality (enquiry list, content editor, media library, etc.) | Supabase Database, Supabase Storage |
| Supabase Auth | Authentication (email/password, Google), MFA, session management | None (external service) |
| Supabase Database | Persistent storage with Row Level Security | None (Supabase service) |
| Supabase Storage | Media asset storage | Supabase Auth (access control) |
| Supabase Realtime | Real-time status updates | Supabase Database |

## 5. Data Flow Summary

| Data Flow | Source | Destination | Protocol |
|-----------|--------|-------------|----------|
| Booking enquiry submission | Public Website Visitor → Public Website | CMS Shell → Supabase Database | HTTPS/REST |
| Enquiry status change | CMS Staff User → CMS Shell | Supabase Database | HTTPS/REST + RLS |
| Content item creation | CMS Staff User → CMS Shell | Supabase Database | HTTPS/REST + RLS |
| Media upload | CMS Staff User → CMS Shell | Supabase Storage | HTTPS/REST |
| Analytics event | Public Website Visitor | Google Analytics 4 | HTTPS/REST (external) |
| Enquiry notification | CMS Shell | WhatsApp Business, Resend | HTTPS/REST (external) |

## 6. Existing Sources

- `03-architecture/system-architecture.md` — Approved technology stack direction
- `03-architecture/integration-architecture.md` — Approved integration categories and providers
- `01-requirements/02_SCOPE_AND_REQUIREMENTS.md` — Approved requirements
- `03-architecture/system-context-diagram.md` (ARCH-01) — System boundary definition

## 7. Missing Inputs

| Input | Source | Status |
|-------|--------|--------|
| Supabase project region and free tier limits | GG-BUDGET-002 | Pending — OQ-25 |
| Authentication session storage location | ARCH-D-05 | Pending technical decision |
| MFA implementation method | ARCH-D-06 | Pending technical decision |

## 8. Acceptance Criteria

- [ ] All components identified with responsibility boundaries
- All data flows between components documented
- Technology stack specified for each component
- Consistency with `03-architecture/system-architecture.md`
- Consistency with `03-architecture/api-architecture.md`
- Consistency with `03-architecture/security-architecture.md`

## 9. Verification Method

Visual inspection against `03-architecture/system-architecture.md` and `03-architecture/api-architecture.md`.

## 10. Related Decision IDs

- GG-CMS-001 (13 CMS modules)
- GG-RBAC-001 (Six RBAC roles)
- GG-AUTH-002 (Authentication and MFA)
- GG-BUDGET-002 (Zero-budget architecture)
- GG-INT-002 (Seven integration categories)

## 11. Outstanding Risks

- Supabase free tier limits may restrict concurrent connections
- Supabase Storage free tier limits may restrict media upload volume
- Supabase Auth free tier limits may restrict monthly active users
- No multi-region deployment strategy defined yet
