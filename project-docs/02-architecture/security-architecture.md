# Security Architecture

## Approved Security Rules
- Least privilege applied to all roles
- Authorization enforced server-side and database-side (RLS)
- Hiding UI controls is NOT authorization
- No secrets in browser code, source control, logs, or screenshots
- Input validation and sanitization at trust boundaries
- File type, size, and upload restrictions
- Auth/session protection against common abuse
- Security event logging without secrets or unnecessary PII
- Minimize personal information collection
- Fail safely on authorization/integration/validation failure

## Authentication
- Email/password authentication
- Google sign-in authentication
- MFA (mandatory for all six roles)
- Secure session management

## Constraint
Security design is approved for documentation only. No security implementation without explicit approval.
