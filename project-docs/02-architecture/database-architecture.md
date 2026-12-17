# Database Architecture

## Approved Tables

### booking_enquiries
- id (UUID, PK)
- ref (TEXT, unique)
- name, email, phone, dates, guests, room_interest, message
- status (New Request, Pending Review, Confirmed, Rejected, Cancelled, Completed)
- created_at, updated_at

### content_items
- id (UUID, PK)
- title, slug, content_type, body, status
- seo_metadata (JSONB)
- submitted_by, submitted_at, approved_by, approved_at
- scheduled_for, published_at
- created_at, updated_at

### media_assets
- id (UUID, PK)
- file_name, file_type, file_size, storage_path
- alt_text, caption, uploaded_by
- created_at, updated_at

### audit_logs
- id (UUID, PK)
- actor, action, target_type, target_id, details (JSONB)
- created_at

## Row Level Security (RLS)
All tables have RLS enabled. Public (anon) role: read published content + media, insert booking enquiries. Authenticated role: full access.

## Constraint
Schema is approved for design only. No database creation without explicit approval.
