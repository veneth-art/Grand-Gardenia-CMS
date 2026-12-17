# Integration Architecture (ARCH-09)

**Document ID:** GG-ARCH-09  
**Status:** DRAFT — Architecture Artefact Production  
**Date:** 2026-12-17  
**Phase:** D0 — Architecture Artefact Production  
**Authorization:** Design documentation only. No application code.

## 1. Purpose

Define the integration architecture for the seven approved integration categories: WhatsApp, Email, Maps, Analytics, Search, Calendar, and Social.

## 2. Approved Integration Categories

| Integration | Provider | Purpose | Data Exchanged | Frequency |
|-------------|----------|---------|----------------|-----------|
| WhatsApp | WhatsApp Business | Enquiry notifications, staff alerts | Enquiry reference, status, contact info | Per enquiry |
| Email | Resend | Enquiry notifications, staff alerts | Enquiry reference, status, contact info | Per enquiry |
| Maps | Google Maps Embed | Map display on Contact page | Location data | Per page load |
| Analytics | Google Analytics 4 | Public website analytics | Page views, user events | Per page view |
| Search | Google Search Console | Public website SEO | Search queries, page data | Per search |
| Calendar | Google Calendar | Event scheduling | Event dates, times | Per event |
| Social | Official social platform APIs | Social media links/feeds | Social media posts | Per page load |

## 3. Integration Architecture Diagram

```
Public Website ──┬──> WhatsApp Business API ──┐
                 │                            │
CMS Shell ───────┼──> Resend (Email)          ├──> External Services
                 │                            │
CMS Shell ───────┼──> Google Maps Embed       │
                 │                            │
CMS Shell ───────┼──> Google Analytics 4      │
                 │                            │
CMS Shell ───────┼──> Google Search Console   │
                 │                            │
CMS Shell ───────┼──> Google Calendar         │
                 │                            │
CMS Shell ───────┼──> Social Platform APIs    │
```

## 4. Integration Failure Handling

| Integration | Failure Mode | Fallback Behavior | User Notification |
|-------------|--------------|-------------------|-------------------|
| WhatsApp | API error | Log error, continue without notification | Generic error message to staff |
| Email | API error | Log error, continue without notification | Generic error message to staff |
| Maps | API error | Show static map placeholder | Generic message to visitor |
| Analytics | API error | Log error, continue without analytics | No visitor notification |
| Search | API error | Log error, continue without search | Generic message to visitor |
| Calendar | API error | Log error, continue without sync | Generic message to staff |
| Social | API error | Log error, continue without social feed | Generic message to visitor |

## 5. Integration Failure Handling Rules

| Rule | Description |
|------|-------------|
| Fail Safely | Integration failures must not corrupt core CMS content or enquiry records |
| Graceful Degradation | UI continues to function even when integrations fail |
| Error Logging | All integration failures logged to audit_logs table |
| User Notification | Users notified of integration failures with clear messages |
| Retry Logic | Failed integrations retried with exponential backoff |
| Manual Fallback | Staff can manually perform actions if integration fails |

## 6. Existing Sources

- `03-architecture/integration-architecture.md` — Approved integration categories and providers
- `08_DECISION_AND_CHANGE_LOG.md` GG-INT-002 — Approved integration categories
- `08_DECISION_AND_CHANGE_LOG.md` GG-INTEGRATION-001 — Integration failure UX

## 7. Missing Inputs

| Input | Source | Status |
|-------|--------|--------|
| Integration provider credentials | Resend, WhatsApp Business | Pending — integration setup |
| Integration rate limits | Provider documentation | Pending |
| Integration testing strategy | Not defined | Pending |

## 8. Acceptance Criteria

- [ ] All 7 integration categories documented
- All data exchanges documented
- All failure modes documented
- All fallback behaviors defined
- Consistency with `03-architecture/integration-architecture.md`
- Consistency with `08_DECISION_AND_CHANGE_LOG.md` GG-INTEGRATION-001

## 9. Verification Method

Compare against `03-architecture/integration-architecture.md` and `08_DECISION_AND_CHANGE_LOG.md` GG-INT-002.

## 10. Related Decision IDs

- GG-INT-001 (Seven integration categories)
- GG-INT-002 (Seven integration providers)
- GG-INTEGRATION-001 (Integration failure UX)
- GG-BUDGET-002 (Zero-budget architecture)

## 11. Outstanding Risks

- External provider rate limits not verified against actual usage
- Integration provider free tier limits not verified
- Integration provider account setup not started
- Webhook endpoint URLs not defined
