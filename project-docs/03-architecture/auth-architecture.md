# Authentication Architecture (ARCH-06)

**Document ID:** GG-ARCH-06  
**Status:** DRAFT — Architecture Artefact Production  
**Date:** 2026-12-17  
**Phase:** D0 — Architecture Artefact Production  
**Authorization:** Design documentation only. No application code.

## 1. Purpose

Define the authentication architecture for the Grand Gardenia CMS, including sign-in options, MFA enforcement, session management, and security controls.

## 2. Authentication Options

| Option | Type | Required | Status |
|--------|------|----------|--------|
| Email/password | Password-based | Yes | Approved |
| Google sign-in | OAuth 2.0 | Yes | Approved |
| MFA (TOTP) | Multi-factor | Yes (mandatory for all roles) | Approved |

## 3. Authentication Flow

```
User Accesses CMS
        │
        ▼
   Sign-In Page
        │
        ├─ Email/Password ──► Validate Credentials ──► MFA Challenge (if enrolled)
        │                                      │
        │                                      ▼
        │                              MFA Code Verification
        │                                      │
        │                                      ▼
        │                              Session Created
        │                                      │
        │                                      ▼
        │                              CMS Shell Access
        │
        ├─ Google Sign-In ──► Google OAuth Redirect ──► Google Callback
        │                                      │
        │                                      ▼
        │                              Session Created
        │                                      │
        │                                      ▼
        │                              CMS Shell Access
```

## 4. Authentication Components

| Component | Technology | Responsibility | Depends On |
|-----------|------------|----------------|------------|
| Sign-in Page | Next.js, React | Render sign-in form | None |
| Sign-in Form | React | Collect credentials | None |
| Sign-in Handler | Next.js API Route | Validate credentials, create session | Supabase Auth |
| MFA Challenge Page | Next.js, React | Display MFA challenge form | Supabase Auth |
| MFA Verification Form | React | Validate MFA code | Supabase Auth |
| Session Management | Next.js Middleware | Manage session state | Supabase Auth |
| Account Menu | React | Profile and sign-out controls | Supabase Auth (session) |

## 5. MFA Configuration

| Setting | Value | Source |
|---------|-------|--------|
| MFA Required | Yes (all roles) | GG-AUTH-002 |
| MFA Method | TOTP | GG-AUTH-002 |
| Idle Timeout | 30 minutes | GG-AUTH-002 |
| Absolute Session Lifetime | 12 hours | GG-AUTH-002 |
| Remember-Me Limit | 7 days | GG-AUTH-002 |

## 6. Authentication Flow States

| State | Description | Next State |
|-------|-------------|------------|
| Unauthenticated | User not signed in | Sign-in |
| Signing In | User entering credentials | Authenticated or Error |
| MFA Challenge | User prompted for MFA code | Authenticated or Error |
| Authenticated | User signed in | CMS Shell Access |
| Session Expired | Session expired | Sign-in |
| Access Denied | User lacks permission | CMS Shell Access (denied) |

## 7. Existing Sources

- `03-architecture/security-architecture.md` — Approved security rules
- `01-requirements/02_SCOPE_AND_REQUIREMENTS.md` §6 — Approved authentication options
- `08_DECISION_AND_CHANGE_LOG.md` GG-AUTH-002 — Approved authentication decision

## 8. Missing Inputs

| Input | Source | Status |
|-------|--------|--------|
| MFA implementation method (TOTP library vs service) | ARCH-D-06 | Pending |
| Password policy (minimum length, complexity) | Not defined | Pending |
| Lockout thresholds | Not defined | Pending |
| Google domain restrictions | Not defined | Pending |

## 9. Acceptance Criteria

- [ ] All authentication options documented
- All MFA configuration specified
- All authentication states defined
- All session management rules specified
- Consistency with `03-architecture/security-architecture.md`
- Consistency with `08_DECISION_AND_CHANGE_LOG.md` GG-AUTH-002

## 10. Verification Method

Compare against `03-architecture/security-architecture.md` and `08_DECISION_AND_CHANGE_LOG.md` GG-AUTH-002.

## 11. Related Decision IDs

- GG-AUTH-001 (Email/password + Google authentication + MFA)
- GG-AUTH-002 (Email/password + Google authentication; mandatory TOTP MFA for all six roles; 30-min idle timeout, 12-hour absolute lifetime, 7-day remember-me limit)

## 12. Outstanding Risks

- MFA implementation method not selected (TOTP library vs service)
- Password policy (minimum length, complexity) not defined
- Lockout thresholds not defined
- Google domain restrictions not defined
