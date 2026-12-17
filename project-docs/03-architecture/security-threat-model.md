# Security Threat Model (ARCH-13)

**Document ID:** GG-ARCH-13  
**Status:** DRAFT — Architecture Artefact Production  
**Date:** 2026-12-17  
**Phase:** D0 — Architecture Artefact Production  
**Authorization:** Design documentation only. No application code.

## 1. Purpose

Define the security threat model for the Grand Gardenia CMS, identifying threats, mitigations, and security controls across all system components.

## 2. Threat Model Overview

| Threat Category | Threat | Affected Component | Mitigation | Severity |
|-----------------|--------|------------------|------------|----------|
| Authentication | Credential stuffing | CMS Sign-in | Rate limiting, MFA | High |
| Authentication | Session hijacking | CMS Shell | Secure cookies, short session lifetime | High |
| Authentication | Phishing attack | CMS Sign-in | User education, MFA | Medium |
| Authorization | Privilege escalation | CMS Module Workspaces | RLS, role-based access control | High |
| Authorization | Insecure direct object reference | CMS Module Workspaces | RLS, permission checks | High |
| Data | SQL injection | Supabase Database | Parameterized queries, RLS | High |
| Data | Data exfiltration | Supabase Storage | RLS, encryption at rest | High |
| Data | Sensitive data exposure | Public Website Pages | Input validation, output encoding | Medium |
| Integration | Third-party service failure | CMS Shell | Fail-safe patterns, error handling | Medium |
| Integration | API key exposure | CMS Shell | Environment variables, secrets management | High |
| Integration | Rate limit exceeded | CMS Shell | Rate limiting, monitoring | Medium |
| Infrastructure | DDoS attack | Public Website | Cloudflare DDoS protection | High |
| Infrastructure | Server compromise | Supabase | Supabase security measures | High |

## 3. Threat Categories

### Authentication Threats

| Threat | Description | Mitigation | Owner |
|--------|-------------|------------|-------|
| Credential stuffing | Attacker uses stolen credentials from other sites to access CMS accounts | Rate limiting, MFA enforcement | Security Engineer |
| Session hijacking | Attacker steals session cookie and impersonates user | Secure cookies (HttpOnly, Secure), short session lifetime | Security Engineer |
| Phishing attack | Attacker tricks user into revealing credentials | User education, MFA | Security Engineer |

### Authorization Threats

| Threat | Description | Mitigation | Owner |
|--------|-------------|------------|-------|
| Privilege escalation | User gains access to resources beyond their role | RLS, role-based access control | Security Engineer |
| Insecure direct object reference | User accesses another user's data by manipulating IDs | RLS, permission checks | Security Engineer |

### Data Threats

| Threat | Description | Mitigation | Owner |
|--------|-------------|------------|-------|
| SQL injection | Attacker injects malicious SQL through input fields | Parameterized queries, RLS | Backend Engineer |
| Data exfiltration | Attacker extracts sensitive data from storage | RLS, encryption at rest | Database Engineer |
| Sensitive data exposure | Public website exposes sensitive information | Input validation, output encoding | Frontend Engineer |

### Integration Threats

| Threat | Description | Mitigation | Owner |
|--------|-------------|------------|-------|
| Third-party service failure | External integration fails, affecting CMS functionality | Fail-safe patterns, error handling | Integration Engineer |
| API key exposure | API key leaked in browser code or logs | Environment variables, secrets management | Backend Engineer |
| Rate limit exceeded | External integration rate limit exceeded | Rate limiting, monitoring | Integration Engineer |

### Infrastructure Threats

| Threat | Description | Mitigation | Owner |
|--------|-------------|------------|-------|
| DDoS attack | Attacker floods public website with traffic | Cloudflare DDoS protection | DevOps Engineer |
| Server compromise | Attacker gains access to Supabase infrastructure | Supabase security measures | DevOps Engineer |

## 6. Existing Sources

- `03-architecture/security-architecture.md` — Approved security rules
- `08_DECISION_AND_CHANGE_LOG.md` GG-RBAC-001 — Six RBAC roles
- `01-requirements/02_SCOPE_AND_REQUIREMENTS.md` §6 — Authentication and access

## 7. Missing Inputs

| Input | Source | Status |
|-------|--------|--------|
| Threat model scope (external attackers vs insider threats) | ARCH-D-12 | Pending |
| Threat prioritization matrix | Not defined | Pending |
| Security testing strategy | Not defined | Pending |

## 8. Acceptance Criteria

- [ ] All threat categories documented
- All threats mapped to mitigations
- All security controls documented
- Consistency with `03-architecture/security-architecture.md`
- Consistency with `08_DECISION_AND_CHANGE_LOG.md` GG-RBAC-001

## 9. Verification Method

Compare against `03-architecture/security-architecture.md` and `08_DECISION_AND_CHANGE_LOG.md` GG-RBAC-001.

## 10. Related Decision IDs

- GG-RBAC-001 (Six RBAC roles)
- GG-AUTH-002 (Authentication and MFA)
- GG-BUDGET-002 (Zero-budget architecture)
- GG-INTEGRATION-001 (Integration failure UX)

## 11. Outstanding Risks

- Threat model scope not defined (external attackers vs insider threats)
- Threat prioritization not defined
- Security testing strategy not defined
