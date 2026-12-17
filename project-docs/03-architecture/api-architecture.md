# API Specification and Contracts (ARCH-05)

**Document ID:** GG-ARCH-05  
**Status:** DRAFT — Architecture Artefact Production  
**Date:** 2026-12-17  
**Phase:** D0 — Architecture Artefact Production  
**Authorization:** Design documentation only. No application code.

## 1. Purpose

Define the API contracts for the Grand Gardenia CMS, including public-facing booking enquiry API and authenticated CMS API. This artefact specifies request/response schemas, authentication requirements, error handling, and rate limits.

## 2. Existing API Endpoints

From `03-architecture/api-architecture.md`:

| Endpoint | Method | Purpose | Authentication |
|----------|--------|---------|----------------|
| /api/bookings | POST | Submit booking enquiry | Anonymous (public) |
| /api/bookings | GET | List all enquiries | Authenticated |
| /api/bookings/[id] | PATCH | Update enquiry status | Authenticated |
| /api/content | GET | List content items | Authenticated |
| /api/content | POST | Create content item | Authenticated |
| /api/content/[id] | PATCH | Update content item | Authenticated |
| /api/media | GET | List media assets | Authenticated |
| /api/media | POST | Upload media asset | Authenticated |

## 3. API Specification

### 3.1 POST /api/bookings — Submit Booking Enquiry

**Purpose:** Create a new booking enquiry from the public website.

**Authentication:** None (public endpoint)

**Request Body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| name | String | Yes | Customer name |
| email | String | Yes | Customer email address |
| phone | String | No | Customer phone number |
| dates | String | No | Preferred dates |
| guests | String | No | Number of guests |
| room_interest | String | No | Room interest |
| message | String | No | Message or requirements |

**Response (201 Created):**

| Field | Type | Description |
|-------|------|-------------|
| success | Boolean | Always true on success |
| ref | String | Booking enquiry reference |
| message | String | Success message |

**Response (400 Bad Request):**

| Field | Type | Description |
|-------|------|-------------|
| error | String | Error message |

**Validation Rules:**
- name: Required, minimum 1 character
- email: Required, valid email format
- phone: Optional, if provided must be valid phone format
- dates: Optional
- guests: Optional, must be numeric if provided
- room_interest: Optional
- message: Optional

### 3.2 GET /api/bookings — List All Enquiries

**Purpose:** Retrieve all booking enquiries for CMS staff.

**Authentication:** Required (authenticated staff)

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| status | String | No | Filter by status |
| page | Integer | No | Page number (default: 1) |
| limit | Integer | No | Items per page (default: 20) |

**Response (200 OK):**

| Field | Type | Description |
|-------|------|-------------|
| enquiries | Array | Array of enquiry records |
| total | Integer | Total number of enquiries |
| page | Integer | Current page number |
| limit | Integer | Items per page |

### 3.3 PATCH /api/bookings/[id] — Update Enquiry Status

**Purpose:** Update the status of a booking enquiry.

**Authentication:** Required (authenticated staff)

**Request Body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| status | String | Yes | New status (New Request, Pending Review, Confirmed, Rejected, Cancelled, Completed) |

**Response (200 OK):**

| Field | Type | Description |
|-------|------|-------------|
| enquiry | Object | Updated enquiry record |

**Validation Rules:**
- status: Required, must be one of: New Request, Pending Review, Confirmed, Rejected, Cancelled, Completed

### 3.4 GET /api/content — List Content Items

**Purpose:** Retrieve content items for CMS staff.

**Authentication:** Required (authenticated staff)

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| status | String | No | Filter by status |
| content_type | String | No | Filter by content type |
| page | Integer | No | Page number (default: 1) |
| limit | Integer | No | Items per page (default: 20) |

**Response (200 OK):**

| Field | Type | Description |
|-------|------|-------------|
| content_items | Array | Array of content items |
| total | Integer | Total number of items |
| page | Integer | Current page number |
| limit | Integer | Items per page |

### 3.5 POST /api/content — Create Content Item

**Purpose:** Create a new content item.

**Authentication:** Required (authenticated staff)

**Request Body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| title | String | Yes | Content item title |
| slug | String | Yes | Content item slug (URL-safe) |
| content_type | String | No | Content type (default: 'page') |
| body | TEXT | No | Content body |
| status | String | No | Content status (default: 'Draft') |
| seo_metadata | JSONB | No | SEO metadata |

**Response (201 Created):**

| Field | Type | Description |
|-------|------|-------------|
| content_item | Object | Created content item |

### 3.6 PATCH /api/content/[id] — Update Content Item

**Purpose:** Update an existing content item.

**Authentication:** Required (authenticated staff)

**Request Body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| title | String | No | Content item title |
| slug | String | No | Content item slug |
| content_type | String | No | Content type |
| body | TEXT | No | Content body |
| status | String | No | Content status |
| seo_metadata | JSONB | No | SEO metadata |

**Response (200 OK):**

| Field | Type | Description |
|-------|------|-------------|
| content_item | Object | Updated content item |

### 3.7 GET /api/media — List Media Assets

**Purpose:** Retrieve media assets for CMS media library.

**Authentication:** Required (authenticated staff)

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| page | Integer | No | Page number (default: 1) |
| limit | Integer | No | Items per page (default: 20) |

**Response (200 OK):**

| Field | Type | Description |
|-------|------|-------------|
| media_assets | Array | Array of media assets |
| total | Integer | Total number of assets |
| page | Integer | Current page number |
| limit | Integer | Items per page |

### 3.8 POST /api/media — Upload Media Asset

**Purpose:** Upload a media asset.

**Authentication:** Required (authenticated staff)

**Request Body:**

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| file_name | String | Yes | File name |
| file_type | String | Yes | File type (MIME type) |
| file_size | Integer | Yes | File size in bytes |
| storage_path | String | Yes | Storage path in Supabase Storage |
| alt_text | String | No | Alt text for accessibility |
| caption | String | No | Caption |
| uploaded_by | String | No | User who uploaded |

**Response (201 Created):**

| Field | Type | Description |
|-------|------|-------------|
| media_asset | Object | Created media asset |

## 4. Error Response Format

All API errors return the following format:

| Field | Type | Description |
|-------|------|-------------|
| error | String | Human-readable error message |

HTTP Status Codes:
- 400: Bad Request (validation error)
- 401: Unauthorized (missing or invalid authentication)
- 403: Forbidden (insufficient permissions)
- 404: Not Found (resource not found)
- 500: Internal Server Error (unexpected error)

## 5. Authentication Requirements

| Endpoint | Authentication Required | Role Required |
|----------|------------------------|---------------|
| POST /api/bookings | No | None (public) |
| GET /api/bookings | Yes | Authenticated staff |
| PATCH /api/bookings/[id] | Yes | Authenticated staff |
| GET /api/content | Yes | Authenticated staff |
| POST /api/content | Yes | Authenticated staff |
| PATCH /api/content/[id] | Yes | Authenticated staff |
| GET /api/media | Yes | Authenticated staff |
| POST /api/media | Yes | Authenticated staff |

## 6. Existing Sources

- `03-architecture/api-architecture.md` — Approved API routes
- `03-architecture/system-architecture.md` — Approved technology stack
- `03-architecture/security-architecture.md` — Approved security rules
- `01-requirements/02_SCOPE_AND_REQUIREMENTS.md` — Approved requirements

## 7. Missing Inputs

| Input | Source | Status |
|-------|--------|--------|
| API rate limiting strategy | ARCH-12 (Deployment Architecture) | Pending |
| API versioning strategy | ARCH-05 (this document) | Pending |
| API documentation format | ARCH-05 (this document) | Pending |

## 8. Acceptance Criteria

- [ ] All API routes documented
- All request/response schemas defined
- All authentication requirements documented
- All error responses defined
- Consistency with `03-architecture/api-architecture.md`
- Consistency with `03-architecture/security-architecture.md`

## 9. Verification Method

Compare against `03-architecture/api-architecture.md` and `03-architecture/security-architecture.md`.

## 10. Related Decision IDs

- GG-CMS-001 (13 CMS modules)
- GG-RBAC-001 (Six RBAC roles)
- GG-AUTH-002 (Authentication and MFA)
- GG-BUDGET-002 (Zero-budget architecture)

## 11. Outstanding Risks

- API rate limiting strategy not defined
- API versioning strategy not defined
- API documentation format not standardized
