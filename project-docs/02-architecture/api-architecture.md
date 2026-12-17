# API Architecture

## Approved API Routes

### Public API
- POST /api/bookings — Submit booking enquiry
- GET /api/bookings — List all enquiries (authenticated)
- PATCH /api/bookings/[id] — Update enquiry status (authenticated)
- GET /api/content — List content items
- POST /api/content — Create content item (authenticated)
- PATCH /api/content/[id] — Update content item (authenticated)
- GET /api/media — List media assets
- POST /api/media — Upload media asset (authenticated)

## Constraint
API contracts are approved for design only. No API implementation without explicit approval.
