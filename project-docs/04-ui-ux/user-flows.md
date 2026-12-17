# User Flows

## Public Website Flows (F-01)
**F-01 — Public Booking Enquiry**
1. Visitor lands on Home page
2. Visitor clicks "Submit an enquiry"
3. Visitor fills out booking enquiry form
4. Client-side validation on submit
5. Form submitted to Supabase
6. Success state displayed (not a confirmed booking)
7. Staff receives enquiry in CMS

## CMS Authentication Flows (F-07)
**F-07 — Authentication and MFA**
1. Staff accesses CMS
2. Sign in with email/password or Google
3. MFA challenge/enrolment (mandatory for all roles)
4. Access granted to CMS shell

## CMS Enquiry Handling (F-02)
**F-02 — Staff Enquiry Handling**
1. Staff accesses enquiry list
2. Staff views enquiry detail
3. Staff changes status (approved transitions only)
4. Status change saved with confirmation
5. Staff notified of status change

## Content Drafting & Preview (F-03)
**F-03 — Content Drafting and Preview**
1. Staff creates content item
2. Staff edits content in editor
3. Staff launches preview
4. Staff submits for review

## Review & Approval (F-04)
**F-04 — Review and Approval**
1. Reviewer opens review queue
2. Reviewer opens review detail
3. Reviewer approves or returns
4. Decision confirmed
5. Status updated

## Scheduling & Publication (F-05)
**F-05 — Scheduling and Publication**
1. Staff schedules publication
2. Date/time set (IST)
3. Status set to Scheduled
4. Published at scheduled time

## Media Management (F-06)
**F-06 — Media Management**
1. Staff accesses media library
2. Staff uploads file
3. Asset metadata saved
4. Asset available for use

## Constraint
User flows are approved for design only. No implementation without explicit approval.
