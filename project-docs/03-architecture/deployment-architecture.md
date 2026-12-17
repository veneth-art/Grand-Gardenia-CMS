# Deployment Architecture (ARCH-12)

**Document ID:** GG-ARCH-12  
**Status:** DRAFT — Architecture Artefact Production  
**Date:** 2026-12-17  
**Phase:** D0 — Architecture Artefact Production  
**Authorization:** Design documentation only. No application code.

## 1. Purpose

Define the deployment architecture for the Grand Gardenia CMS, including deployment topology, environments, and rollback procedures.

## 2. Deployment Environment

| Environment | Purpose | URL Pattern | Access |
|-------------|---------|-------------|--------|
| Development | Developer testing | localhost:3000 | Developers only |
| Preview | Pull request previews | preview.grandgardenia.com | Developers, reviewers |
| Production | Live production site | https://www.grandgardenia.com | Public access |

## 3. Deployment Topology

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         Cloudflare Edge Network                              │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐                          │
│  │   Edge      │  │   Edge      │  │   Edge      │                          │
│  │   Node 1    │  │   Edge Node │  │   Edge Node │                          │
│  │   (Global)  │  │   (Global)  │  │   (Global)  │                          │
│  └─────────────┘  └─────────────┘  └─────────────┘                          │
└─────────────────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTPS
                              ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                    Next.js Application (Vercel/Cloudflare Pages)            │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐                          │
│  │   Edge      │  │   Edge      │  │   Edge      │                          │
│  │   Function  │  │   Edge      │  │   Edge      │                          │
│  │   1         │  │   Function  │  │   Function  │                          │
│  │             │  │   2         │  │   3         │                          │
│  └─────────────┘  └─────────────┘  └─────────────┘                          │
└─────────────────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTPS/REST
                              ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                     Supabase (PostgreSQL + Auth + Storage)                  │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐                          │
│  │   Region    │  │   Region    │  │   Region    │                          │
│  │   1         │  │   Region 2  │  │   Region 3  │                          │
│  └─────────────┘  └─────────────┘  └─────────────┘                          │
└─────────────────────────────────────────────────────────────────────────────┘
```

## 4. Environment Configuration

| Environment | URL | Authentication | Data |
|-------------|-----|----------------|------|
| Development | localhost:3000 | Local Supabase | Test data |
| Preview | preview.grandgardenia.com | Supabase Auth | Test data |
| Production | https://www.grandgardenia.com | Supabase Auth | Production data |

## 5. Environment Variables

| Variable | Development | Preview | Production |
|----------|-------------|---------|------------|
| NEXT_PUBLIC_SUPABASE_URL | Local Supabase | Preview Supabase | Production Supabase |
| NEXT_PUBLIC_SUPABASE_ANON_KEY | Local key | Preview key | Production key |
| SUPABASE_SERVICE_ROLE_KEY | Local key | Preview key | Production key |

## 6. Existing Sources

- `03-architecture/system-architecture.md` — Approved technology direction (Cloudflare-first)
- `08_DECISION_AND_CHANGE_LOG.md` GG-BUDGET-002 — Zero-budget architecture
- `01-requirements/02_SCOPE_AND_REQUIREMENTS.md` §5 — Approved integrations

## 7. Missing Inputs

| Input | Source | Status |
|-------|--------|--------|
| Deployment topology details | Not defined | Pending |
| Rollback procedure | Not defined | Pending |
| Health check strategy | Not defined | Pending |
| Monitoring and alerting | Not defined | Pending |

## 8. Acceptance Criteria

- [ ] Deployment topology documented
- All environments defined (development, preview, production)
- Environment variables documented
- Consistency with `03-architecture/system-architecture.md`
- Consistency with `08_DECISION_AND_CHANGE_LOG.md` GG-BUDGET-002

## 9. Verification Method

Compare against `03-architecture/system-architecture.md` and `08_DECISION_AND_CHANGE_LOG.md` GG-BUDGET-002.

## 10. Related Decision IDs

- GG-BUDGET-002 (Zero-budget architecture)
- GG-TECH-001 (Next.js, TypeScript, Tailwind, Supabase, RLS, Cloudflare-first direction)
- GG-BACKUP-002 (Advanced backup/recovery)

## 11. Outstanding Risks

- Supabase free tier limits may restrict concurrent connections
- Cloudflare free tier limits may restrict traffic volume
- Deployment topology not fully defined
- Rollback procedure not defined
- Health check strategy not defined
- Monitoring and alerting not defined
