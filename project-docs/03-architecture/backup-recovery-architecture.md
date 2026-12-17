# Backup and Recovery Architecture (ARCH-11)

**Document ID:** GG-ARCH-11  
**Status:** DRAFT — Architecture Artefact Production  
**Date:** 2026-12-17  
**Phase:** D0 — Architecture Artefact Production  
**Authorization:** Design documentation only. No application code.

## 1. Purpose

Define the backup and recovery architecture for the Grand Gardenia CMS, including backup schedules, retention policies, encryption, and restore procedures.

## 2. Backup Configuration

| Parameter | Value | Source |
|-----------|-------|--------|
| RPO (Recovery Point Objective) | 24 hours | GG-BACKUP-002 |
| Target RTO (Recovery Time Objective) | 24 hours | GG-BACKUP-002 |
| Backup Frequency | Daily | GG-BACKUP-002 |
| Daily Retention | 7 days | GG-BACKUP-002 |
| Weekly Retention | 4 weeks | GG-BACKUP-002 |
| Monthly Retention | 3 months | GG-BACKUP-002 |
| Encryption | Encrypted off-site | GG-BACKUP-002 |
| Restore Verification | Monthly | GG-BACKUP-002 |

## 3. Backup Schedule

| Schedule | Frequency | Retention | Storage |
|----------|-----------|-----------|---------|
| Daily Backup | Every 24 hours | 7 days | Encrypted off-site |
| Weekly Backup | Every 7 days | 4 weeks | Encrypted off-site |
| Monthly Backup | Every 30 days | 3 months | Encrypted off-site |

## 4. Backup Components

| Component | Backup Method | Frequency | Retention |
|-----------|---------------|-----------|-----------|
| booking_enquiries table | Supabase point-in-time recovery | Daily | 7 days |
| content_items table | Supabase point-in-time recovery | Daily | 7 days |
| media_assets table | Supabase point-in-time recovery | Daily | 7 days |
| audit_logs table | Supabase point-in-time recovery | Daily | 7 days |
| Supabase Storage bucket | Supabase Storage backup | Daily | 7 days |
| Supabase Auth users | Supabase Auth export | Daily | 7 days |

## 5. Recovery Procedures

| Scenario | Recovery Procedure | RTO Target |
|----------|------------------|------------|
| Single record corruption | Restore from point-in-time recovery | < 4 hours |
| Table corruption | Restore table from backup | < 8 hours |
| Full database corruption | Restore full database from backup | < 24 hours |
| Storage bucket corruption | Restore storage from backup | < 24 hours |
| Complete region failure | Restore to alternate region | < 24 hours |

## 6. Existing Sources

- `03-architecture/database-architecture.md` — Approved database schema
- `08_DECISION_AND_CHANGE_LOG.md` GG-BACKUP-002 — Approved backup architecture
- `01-requirements/02_SCOPE_AND_REQUIREMENTS.md` §7 — Backup and recovery requirements

## 7. Missing Inputs

| Input | Source | Status |
|-------|--------|--------|
| Backup storage location | ARCH-D-10 | Pending |
| Encryption key management | ARCH-D-10 | Pending |
| Restore test schedule | Not defined | Pending |
| Alert recipients | Not defined | Pending |

## 8. Acceptance Criteria

- [ ] Backup schedule defined (daily, weekly, monthly)
- All tables included in backup scope
- Retention periods defined (7 days, 4 weeks, 3 months)
- Encryption specified (encrypted off-site)
- Restore test schedule defined (monthly)
- Consistency with `08_DECISION_AND_CHANGE_LOG.md` GG-BACKUP-002

## 9. Verification Method

Compare against `08_DECISION_AND_CHANGE_LOG.md` GG-BACKUP-002 and `03-architecture/database-architecture.md`.

## 10. Related Decision IDs

- GG-BACKUP-002 (Advanced backup architecture)
- GG-BUDGET-002 (Zero-budget architecture)
- GG-BOOK-001 (Booking enquiry only, no payment gateway)

## 11. Outstanding Risks

- Supabase Free does not provide automatic backups — independent backup procedures required
- Backup storage location not defined
- Encryption key management not defined
- Restore test schedule not defined
- Alert recipients not defined
