# Database ER Diagram (ARCH-04)

**Document ID:** GG-ARCH-04  
**Status:** DRAFT — Architecture Artefact Production  
**Date:** 2026-12-17  
**Phase:** D0 — Architecture Artefact Production  
**Authorization:** Design documentation only. No application code.

## 1. Purpose

Define the database schema, tables, relationships, and constraints for the Grand Gardenia CMS database. This artefact specifies the data model used by CMS surfaces and public website pages.

## 2. Existing Schema (from `03-architecture/database-architecture.md`)

The following tables already exist in the documented schema:

### booking_enquiries
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK, default uuid_generate_v4() |
| ref | TEXT | UNIQUE, NOT NULL, default 'ENQ-' || to_char(now(), 'YYYYMMDD') || '-' || lpad(uuid_generate_v4()::text, 8, '0') |
| name | TEXT | NOT NULL |
| email | TEXT | NOT NULL |
| phone | TEXT | |
| dates | TEXT | |
| guests | TEXT | |
| room_interest | TEXT | |
| message | TEXT | |
| status | TEXT | NOT NULL DEFAULT 'New Request', CHECK IN ('New Request', 'Pending Review', 'Confirmed', 'Rejected', 'Cancelled', 'Completed') |
| created_at | TIMESTAMPTZ | DEFAULT now() |
| updated_at | TIMESTAMPTZ | DEFAULT now() |

### content_items
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK, default uuid_generate_v4() |
| title | TEXT | NOT NULL |
| slug | TEXT | UNIQUE, NOT NULL |
| content_type | TEXT | NOT NULL DEFAULT 'page', CHECK IN ('page', 'article', 'block') |
| body | TEXT | |
| status | TEXT | NOT NULL DEFAULT 'Draft', CHECK IN ('Draft', 'Pending Review', 'Approved', 'Scheduled', 'Published', 'Unpublished', 'Returned') |
| seo_metadata | JSONB | DEFAULT '{}' |
| submitted_by | TEXT | |
| submitted_at | TIMESTAMPTZ | |
| approved_by | TEXT | |
| approved_at | TIMESTAMPTZ | |
| scheduled_for | TIMESTAMPTZ | |
| published_at | TIMESTAMPTZ | |
| created_at | TIMESTAMPTZ | DEFAULT now() |
| updated_at | TIMESTAMPTZ | DEFAULT now() |

### media_assets
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK, default uuid_generate_v4() |
| file_name | TEXT | NOT NULL |
| file_type | TEXT | NOT NULL |
| file_size | INTEGER | NOT NULL |
| storage_path | TEXT | UNIQUE, NOT NULL |
| alt_text | TEXT | |
| caption | TEXT | |
| uploaded_by | TEXT | |
| created_at | TIMESTAMPTZ | DEFAULT now() |
| updated_at | TIMESTAMPTZ | DEFAULT now() |

### audit_logs
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK, default uuid_generate_v4() |
| actor | TEXT | |
| action | TEXT | NOT NULL |
| target_type | TEXT | |
| target_id | TEXT | |
| details | JSONB | DEFAULT '{}' |
| created_at | TIMESTAMPTZ | DEFAULT now() |

## 3. Entity-Relationship Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                    booking_enquiries                                │
├─────────────────────────────────────────────────────────────────────┤
│ id (UUID, PK)                                                       │
│ ref (TEXT, UNIQUE, NOT NULL)                                        │
│ name (TEXT, NOT NULL)                                               │
│ email (TEXT, NOT NULL)                                              │
│ phone (TEXT)                                                        │
│ dates (TEXT)                                                        │
│ guests (TEXT)                                                       │
│ room_interest (TEXT)                                                │
│ message (TEXT)                                                      │
│ status (TEXT, NOT NULL, CHECK)                                      │
│ created_at (TIMESTAMPTZ, NOT NULL)                                  │
│ updated_at (TIMESTAMPTZ, NOT NULL)                                  │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                    content_items                                    │
├─────────────────────────────────────────────────────────────────────┤
│ id (UUID, PK)                                                       │
│ title (TEXT, NOT NULL)                                              │
│ slug (TEXT, UNIQUE, NOT NULL)                                       │
│ content_type (TEXT, NOT NULL, DEFAULT 'page')                       │
│ body (TEXT)                                                         │
│ status (TEXT, NOT NULL, DEFAULT 'Draft')                            │
│ seo_metadata (JSONB, DEFAULT '{}')                                  │
│ submitted_by (TEXT)                                                 │
│ submitted_at (TIMESTAMPTZ)                                          │
│ approved_by (TEXT)                                                  │
│ approved_at (TIMESTAMPTZ)                                           │
│ scheduled_for (TIMESTAMPTZ)                                         │
│ published_at (TIMESTAMPTZ)                                          │
│ created_at (TIMESTAMPTZ, NOT NULL)                                  │
│ updated_at (TIMESTAMPTZ, NOT NULL)                                  │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                    media_assets                                     │
├─────────────────────────────────────────────────────────────────────┤
│ id (UUID, PK)                                                       │
│ file_name (TEXT, NOT NULL)                                          │
│ file_type (TEXT, NOT NULL)                                          │
│ file_size (INTEGER, NOT NULL)                                       │
│ storage_path (TEXT, UNIQUE, NOT NULL)                               │
│ alt_text (TEXT)                                                     │
│ caption (TEXT)                                                      │
│ uploaded_by (TEXT)                                                  │
│ created_at (TIMESTAMPTZ, NOT NULL)                                  │
│ updated_at (TIMESTAMPTZ, NOT NULL)                                  │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                    audit_logs                                       │
├─────────────────────────────────────────────────────────────────────┤
│ id (UUID, PK)                                                       │
│ actor (TEXT)                                                        │
│ action (TEXT, NOT NULL)                                             │
│ target_type (TEXT)                                                  │
│ target_id (TEXT)                                                    │
│ details (JSONB, DEFAULT '{}')                                       │
│ created_at (TIMESTAMPTZ, NOT NULL)                                  │
└─────────────────────────────────────────────────────────────────────┘
```

## 5. Relationships

| Source Table | Source Column | Target Table | Target Column | Relationship Type | Cascade |
|--------------|---------------|--------------|---------------|-------------------|---------|
| content_items | submitted_by | audit_logs | actor | One-to-Many | CASCADE |
| content_items | approved_by | audit_logs | actor | One-to-Many | CASCADE |
| media_assets | uploaded_by | audit_logs | actor | One-to-Many | CASCADE |
| booking_enquiries | id | audit_logs | target_id | One-to-Many | CASCADE |
| content_items | id | audit_logs | target_id | One-to-Many | CASCADE |
| media_assets | id | audit_logs | target_id | One-to-Many | CASCADE |

## 6. Row Level Security (RLS) Policies

| Table | Policy Name | Role | Operation | Condition |
|-------|-------------|------|-----------|-----------|
| booking_enquiries | Public can insert booking enquiries | anon | INSERT | true |
| booking_enquiries | Authenticated staff can manage booking enquiries | authenticated | ALL | true |
| content_items | Public can read published content | anon | SELECT | status = 'Published' |
| content_items | Authenticated staff can manage content | authenticated | ALL | true |
| media_assets | Public can read media assets | anon | SELECT | true |
| media_assets | Authenticated staff can manage media | authenticated | ALL | true |
| audit_logs | Authenticated staff can read audit logs | authenticated | SELECT | true |
| audit_logs | System can insert audit logs | authenticated | INSERT | true |

## 7. Existing Sources

- `03-architecture/database-architecture.md` — Approved database schema
- `03-architecture/system-architecture.md` — Approved technology stack (PostgreSQL)
- `01-requirements/02_SCOPE_AND_REQUIREMENTS.md` — Approved requirements
- `08_DECISION_AND_CHANGE_LOG.md` GG-BACKUP-002 (backup requirements)

## 8. Missing Inputs

| Input | Source | Status |
|-------|--------|--------|
| RLS policy matrix details | ARCH-13 (Security Threat Model) | Pending |
| Backup storage encryption keys | ARCH-11 (Backup and Recovery Architecture) | Pending |
| Data retention periods | ARCH-14 (Data Lifecycle Diagram) | Pending |

## 9. Acceptance Criteria

- [ ] All tables from `03-architecture/database-architecture.md` documented
- All table columns, types, and constraints documented
- All RLS policies documented
- All entity relationships defined
- Consistency with `03-architecture/database-architecture.md`
- Consistency with `03-architecture/security-architecture.md`

## 10. Verification Method

Compare against `03-architecture/database-architecture.md` and `03-architecture/security-architecture.md`.

## 11. Related Decision IDs

- GG-CMS-001 (13 CMS modules)
- GG-RBAC-001 (Six RBAC roles)
- GG-BACKUP-002 (Backup architecture)
- GG-AUTH-002 (Authentication and MFA)

## 12. Outstanding Risks

- Database schema versioning strategy not defined
- Backup encryption key management not defined
- Data retention periods not defined
- RLS policy testing strategy not defined
