# Data Lifecycle Diagram (ARCH-14)

**Document ID:** GG-ARCH-14  
**Status:** DRAFT — Architecture Artefact Production  
**Date:** 2026-12-17  
**Phase:** D0 — Architecture Artefact Production  
**Authorization:** Design documentation only. No application code.

## 1. Purpose

Define the data lifecycle for the Grand Gardenia CMS, covering data creation, storage, retention, archival, and deletion across all data types.

## 2. Data Lifecycle Stages

| Stage | Description | Applies To | Retention |
|-------|-------------|------------|-----------|
| Creation | Data is created through user action | All data types | Immediate |
| Storage | Data is stored in database or storage | All data types | Until deletion or retention expiration |
| Access | Data is accessed by authorized users | All data types | Ongoing |
| Modification | Data is updated by authorized users | All data types | Ongoing |
| Archival | Data is moved to archive storage | Enquiry records, content items | According to retention schedule |
| Deletion | Data is permanently deleted | All data types | According to retention schedule |

## 3. Data Lifecycle Flow

```
Data Creation
      │
      ▼
Data Storage (Supabase Database/Storage)
      │
      ▼
Data Access (Authorized Users)
      │
      ▼
Data Modification (Optional)
      │
      ▼
Data Archival (According to Retention Schedule)
      │
      ▼
Data Deletion (Permanent Removal)
```

## 4. Data Lifecycle by Data Type

| Data Type | Creation Source | Retention Period | Deletion Method | Archival Method |
|-----------|-----------------|------------------|---------------|-----------------|
| Booking Enquiry | Public website form submission | 7 years (legal requirement) | Secure deletion | Archive to cold storage |
| Content Item | CMS staff user | Until deleted by staff | Secure deletion | Archive to cold storage |
| Media Asset | CMS staff upload | Until deleted by staff | Secure deletion | Archive to cold storage |
| Audit Log | System-generated | 1 year | Secure deletion | Archive to cold storage |
| Session Data | CMS staff authentication | 12 hours (absolute), 30 minutes (idle) | Automatic expiration | Not applicable |

## 5. Data Flow Diagram

```
User Action
      │
      ▼
Data Creation (Supabase Database/Storage)
      │
      ▼
Data Storage (Encrypted at Rest)
      │
      ▼
Data Access (Authorized Users via CMS Shell)
      │
      ▼
Data Modification (Optional)
      │
      ▼
Data Archival (According to Retention Schedule)
      │
      ▼
Data Deletion (Permanent Removal via Secure Deletion)
```

## 6. Existing Sources

- `03-architecture/database-architecture.md` — Approved database schema
- `03-architecture/backup-recovery-architecture.md` (ARCH-11) — Backup and recovery architecture
- `08_DECISION_AND_CHANGE_LOG.md` GG-BACKUP-002 — Backup and recovery decisions

## 7. Missing Inputs

| Input | Source | Status |
|-------|--------|--------|
| Data retention periods | ARCH-D-13 | Pending |
| Data archival procedure | Not defined | Pending |
| Secure deletion procedure | Not defined | Pending |

## 8. Acceptance Criteria

- [ ] All data types documented
- All lifecycle stages defined
- All retention periods specified
- All deletion methods defined
- Consistency with `03-architecture/database-architecture.md`
- Consistency with `08_DECISION_AND_CHANGE_LOG.md` GG-BACKUP-002

## 9. Verification Method

Compare against `03-architecture/database-architecture.md` and `08_DECISION_AND_CHANGE_LOG.md` GG-BACKUP-002.

## 10. Related Decision IDs

- GG-BACKUP-002 (Advanced backup architecture)
- GG-BUDGET-002 (Zero-budget architecture)
- GG-BOOK-001 (Booking enquiry only, no payment gateway)

## 11. Outstanding Risks

- Data retention periods not defined
- Data archival procedure not defined
- Secure deletion procedure not defined
- Data migration strategy not defined
