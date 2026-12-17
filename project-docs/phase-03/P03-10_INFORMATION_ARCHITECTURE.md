# Phase 03 — Stage 1 Information Architecture (Public Site and CMS Navigation Framework)

**Document ID:** GG-P03-IA-001  
**Status:** DRAFT FOR OWNER REVIEW — Gate 1 input (NOT APPROVED)  
**Date:** 2026-12-16  
**Phase / Stage:** Phase 03 — UI/UX Design / Stage 1 — UX Research and Product Structure  
**Task:** Prompt 2 — Information architecture  
**Authorization:** Owner instructed "okay start now" following delivery of the Gate 0 kickoff package. This is treated as authorization to begin **Stage 1 information architecture only**. Stages 2–8 (user flows, wireframes, visual directions, design system, hi-fi, prototype, handoff) are NOT authorized until Gate 1 approval. No application code, account, database, or deployment work has been done or is authorized.

Important scope notes:

- The public page list is fixed at the 10 approved top-level pages. No top-level page has been added, removed, merged, or renamed.
- Every grouping on the public site, every navigation label, every route path, and every detail view below is **PROPOSED** for Gate 1 review unless traced directly to approved text.
- The authoritative 13 CMS module register is still missing (`OQ-01`). The CMS section therefore defines only a **navigation framework with unnamed placeholders**. No module names, counts-by-invention, or groupings are fabricated. CMS module navigation is BLOCKED at Gate 1 until `OQ-01` is resolved.
- No hotel facts, prices, policies, contacts, room names, or reviews are invented. Section purposes describe structural intent only; content is `CONTENT PENDING (OQ-10)` until supplied by the project owner or approved as labelled sample content.

---

## 1. Sources reviewed

`01_APPROVED_PROJECT_BRIEF.md`, `02_SCOPE_AND_REQUIREMENTS.md`, `03_ARCHITECTURE_AND_TECHNICAL_GUARDRAILS.md`, `04_UI_UX_DESIGN_WORKFLOW.md`, `05_DEVELOPMENT_AND_QA_WORKFLOW.md`, `06_ANTIGRAVITY_MASTER_PROMPT.md`, `07_PHASE_PROMPTS.md`, `08_DECISION_AND_CHANGE_LOG.md`, plus the Gate 0 deliverables (`P03-00` kickoff report, `P03-01` requirements traceability matrix, `P03-02` open-questions register, `P03-03` design risks register).

---

## 2. User groups and high-level goals

The brief identifies three provisional user groups (`01` §4). Exact role names, permissions, and any additional roles remain unconfirmed (`OQ-02`). Goals below are inferred only from approved outcomes (`01` §2; `02` §2–§8) and are labelled PROPOSED until approved at Gate 1.

| Group | Status | Proposed goals | Primary surfaces |
| --- | --- | --- | --- |
| Public website visitor | Approved group; detailed goals PROPOSED | Discover key hotel information easily on desktop and mobile; understand the offering across the 10 approved pages; understand that an enquiry is a request, not a confirmed booking; submit a booking enquiry | Public pages PUB-01 to PUB-10, global shell |
| Content/editorial staff | Approved group; role names and permissions PENDING (`OQ-02`) | Create and edit content; preview; submit/approve/return; manage media; work with publishing states and approved module surfaces | CMS authentication, CMS shell, 13 modules (PENDING `OQ-01`) |
| Administrator | Approved group; role names and permissions PENDING (`OQ-02`) | Manage approved content and enquiries, access control, and audit visibility according to an approved permission matrix | CMS shell, approved modules, access-management and audit surfaces (mapping PENDING `OQ-02`, `OQ-01`) |
| Any additional role | **Not assumed** | Must not be introduced without documented approval (`01` §4) | — |

**Accessibility and device context:** all groups use desktop, tablet, and mobile layouts in English with INR and IST (`01` §5); WCAG 2.2 AA is the design and QA quality target (`02` §8).

---

## 3. Public information architecture

### 3.1 Approved public page list (fixed)

| IA ID | Approved page | Proposed route (PROPOSED — final route strategy is an architecture/D0 item, `GG-TR-ARCH-04`) | Primary purpose (structural, no invented content) |
| --- | --- | --- | --- |
| PUB-01 | Home | `/` | Entry point orienting visitors to Grand Gardenia and directing them to approved pages and the booking-enquiry entry |
| PUB-02 | About | `/about` | Present the property/organisation information using owner-approved content |
| PUB-03 | Rooms | `/rooms` | Present accommodation information and route visitors toward the booking enquiry |
| PUB-04 | Dining | `/dining` | Present dining information using owner-approved content |
| PUB-05 | Events | `/events` | Present events information using owner-approved content |
| PUB-06 | Gallery | `/gallery` | Present approved media collections |
| PUB-07 | Offers | `/offers` | Present owner-approved offers with their terms |
| PUB-08 | Contact | `/contact` | Provide owner-approved contact information and approved contact channels/location integration |
| PUB-09 | Booking | `/booking` | Present the booking-enquiry form, explain enquiry-only status, and show submission result states |
| PUB-10 | Reviews | `/reviews` | Present reviews/testimonials from the owner-approved source (`OQ-14`) |

Rules:

- Routes above are proposed labels for IA discussion only; they are not technical routing decisions.
- No top-level page may be added, removed, merged, or renamed without approval (`02` §1; `GG-TR-PAGE-11`).
- Legal/policy content placement (privacy, terms, consent, accessibility statement) is PENDING `OQ-17` and is not added as a top-level page here.

### 3.2 Public sitemap diagram (PROPOSED)

```mermaid
flowchart TD
    Home["PUB-01 Home / (approved)"]
    About["PUB-02 About /about (approved)"]
    Rooms["PUB-03 Rooms /rooms (approved)"]
    Dining["PUB-04 Dining /dining (approved)"]
    Events["PUB-05 Events /events (approved)"]
    Gallery["PUB-06 Gallery /gallery (approved)"]
    Offers["PUB-07 Offers /offers (approved)"]
    Contact["PUB-08 Contact /contact (approved)"]
    Booking["PUB-09 Booking /booking (approved)"]
    Reviews["PUB-10 Reviews /reviews (approved)"]

    Shell["Global shell: header, primary navigation, mobile menu, footer, enquiry CTA (PROPOSED)"]
    Shell --> Home
    Shell --> About
    Shell --> Rooms
    Shell --> Dining
    Shell --> Events
    Shell --> Gallery
    Shell --> Offers
    Shell --> Contact
    Shell --> Booking
    Shell --> Reviews

    Rooms -. "PROPOSED detail view, pending OQ-13" .-> RoomDetail["PVD-01 Room detail"]
    Dining -. "PROPOSED detail view, pending OQ-13" .-> DiningDetail["PVD-02 Dining venue detail"]
    Events -. "PROPOSED detail view, pending OQ-13" .-> EventDetail["PVD-03 Event detail"]
    Gallery -. "PROPOSED detail view, pending OQ-13" .-> Album["PVD-04 Gallery album"]
    Offers -. "PROPOSED detail view, pending OQ-13" .-> OfferDetail["PVD-05 Offer detail"]

    Rooms --> Booking
    Offers --> Booking
    Booking -.-> EnquirySuccess["Booking enquiry success state (not a confirmed booking)"]
    Booking -.-> EnquiryError["Validation error state"]
    Contact -. "location/map touchpoint only if integration approved (OQ-19/OQ-20)" .-> Map["Maps integration touchpoint (category approved, provider pending)"]
```

#### Diagram notes

- Solid nodes are the 10 approved top-level pages.
- Dashed detail nodes are **PROPOSED** and must be approved under `OQ-13`. If rejected, the same content must be expressed as reusable sections inside the parent approved page — not as new top-level pages.
- Arrows from Rooms and Offers to Booking depict navigation paths, not approved automatic flows. Whether any page pre-fills interest in the enquiry form is a Stage 2 interaction proposal.
- Success and error states are states of the Booking page, not separate top-level pages.

### 3.3 Navigation model (PROPOSED for Gate 1)

The brief requires easy information discovery on desktop and mobile (`01` §2). A hotel site typically needs prominence for core discovery pages and a persistent enquiry CTA, but no navigation grouping is approved yet. The following grouping is a **PROPOSED** presentation model; all 10 pages remain reachable and no page is merged.

#### Header (desktop) — PROPOSED

| Region | Contents | Rationale |
| --- | --- | --- |
| Brand | Logo placeholder `SAMPLE` / brand asset pending `OQ-09` → links to PUB-01 Home | Standard home entry |
| Primary navigation (discovery) | PUB-03 Rooms, PUB-04 Dining, PUB-05 Events, PUB-06 Gallery, PUB-07 Offers | High-intent visitor discovery paths |
| Secondary navigation | PUB-02 About, PUB-10 Reviews, PUB-08 Contact | Supporting trust and information pages |
| Persistent CTA | "Booking enquiry" → PUB-09 Booking | Makes the approved enquiry action always visible |

#### Header and mobile menu — PROPOSED

| Region | Contents | Rationale |
| --- | --- | --- |
| Top bar | Logo → Home; menu trigger (hamburger) with accessible name; persistent compact "Enquiry" CTA → Booking | Keeps the primary action reachable without expanding the mobile viewport |
| Mobile menu panel | All 10 approved pages listed in readable order: Home, About, Rooms, Dining, Events, Gallery, Offers, Contact, Reviews, Booking (CTA) | Ensures every approved page is reachable on small screens |
| Mobile menu behaviour | Modal/drawer with focus trap, escape to close, focus returns to trigger, body scroll locked; exact behaviour defined in Stage 2/3 | Accessibility requirement |

#### Footer — PROPOSED

| Region | Contents | Notes |
| --- | --- | --- |
| Page links | All 10 approved pages (Home, About, Rooms, Dining, Events, Gallery, Offers, Contact, Reviews, Booking) | Redundant discoverability |
| Legal/policy area | Privacy notice, terms, consent/accessibility information | Placement PENDING `OQ-17`; no page created |
| Contact summary | Address/phone/email/social links | CONTENT PENDING `OQ-10`; provider scope PENDING `OQ-20`; must be labelled `SAMPLE` until approved |
| Copyright | Year and hotel name placeholder | CONTENT PENDING `OQ-10` |

#### Navigation constraints

- No payment links, payment gateway entry points, or booking-engine hand-offs (excluded scope).
- An "Enquiry" label (not "Book now" / "Confirm booking") is used on any CTA leading to the enquiry form so the enquiry-only model stays visible (`02` §2). Wording will be finalised in Stage 2.
- Navigation labels must not imply guaranteed availability or confirmation.
- CMS navigation is never exposed in the public header/footer. Sign-in entry location for staff is PENDING `OQ-07` / `OQ-12` (likely a direct administrator URL; obscurity is not authorization per `03` §3).
- All grouping labels and order are PROPOSED and may be changed by the owner at Gate 1 without changing the 10-page list.

### 3.4 Content hierarchy by approved page (PROPOSED sections)

All section names, ordering, and components below are **PROPOSED** and subject to Gate 1 and content availability. No specific hotel facts are asserted. `CONTENT PENDING (OQ-10)` applies wherever owner-approved copy, imagery, pricing, or policies are required.

| Page | Proposed section hierarchy (top to bottom) | Proposed links / CTAs | Content & approval notes |
| --- | --- | --- | --- |
| PUB-01 Home | 1. Hero with approved brand media + concise value message `SAMPLE` · 2. Short introduction · 3. Highlights linking to Rooms, Dining, Events, Offers, Gallery, Reviews · 4. Booking-enquiry callout explaining enquiry-only status · 5. Location/contact summary with map touchpoint if approved | "Explore Rooms", "View Offers", "Submit an enquiry" | Hero/section content pending OQ-09/OQ-10. No fabricated awards, star ratings, or reviews. |
| PUB-02 About | 1. Introduction · 2. Story/experience content · 3. Gallery/media highlights referencing approved media · 4. Link to Contact / Booking | "Contact us", "Submit an enquiry" | All facts pending OQ-10. |
| PUB-03 Rooms | 1. Intro to accommodation `CONTENT PENDING` · 2. Room/suite overview cards or list (names/prices pending OQ-10) · 3. Overview of included information per room type (fields pending OQ-03/OQ-10) · 4. Booking-enquiry CTA | "View details" (PVD-01, pending OQ-13), "Enquire about a stay" → Booking | No room types, prices, amenities, or occupancy invented. |
| PUB-04 Dining | 1. Dining introduction · 2. Venue overview list/cards (names, cuisines, hours pending OQ-10) · 3. Optional venue details (PVD-02, pending OQ-13) · 4. Related CTA or contact path | "View venue" (proposed), "Contact us" | Venue names, cuisines, timings, menus/reservations policy pending OQ-10. |
| PUB-05 Events | 1. Events introduction · 2. Event spaces/types overview (pending OQ-10) · 3. Event detail/section (PVD-03, pending OQ-13) · 4. Enquiry CTA — target/route PENDING `OQ-15`/`OQ-03` | "Plan your event" enquiry path — whether this uses Booking or Contact is PENDING `OQ-15` | Capacity, packages, and policies pending OQ-10. Does not claim online event booking. |
| PUB-06 Gallery | 1. Title/intro · 2. Media collection grid (albums/photos pending OQ-10) · 3. Album detail (PVD-04, pending OQ-13) · 4. Media viewer/lightbox interaction (Stage 2) | "View album" (proposed) | Media supply and usage rights pending OQ-10/OQ-18. Free-tier storage limits apply (OQ-25). |
| PUB-07 Offers | 1. Intro · 2. Offer cards/list (titles, validity, price/terms pending OQ-10) · 3. Offer detail (PVD-05, pending OQ-13) · 4. Enquiry CTA with offer context (proposed) | "Enquire about this offer" → Booking | No prices, discounts, validity dates, or terms invented. Offers are enquiries, not online purchases. |
| PUB-08 Contact | 1. Contact introduction · 2. Contact methods (phone/email/address pending OQ-10) · 3. Map embed touchpoint (provider pending OQ-19, scope OQ-20) · 4. Contact form or enquiry routing — scope PENDING `OQ-15` · 5. Response-time expectations — only if approved by owner | "Send message" (pending OQ-15), links to Booking | No contact details invented. No unlimited availability or response-time promises. |
| PUB-09 Booking | 1. Clear title + explanation that this is an **enquiry, not a confirmed booking or payment** · 2. Enquiry form fields — structure PENDING `OQ-03` · 3. Validation/error summary (Stage 2) · 4. Explicit consent/privacy link placement — PENDING `OQ-17`/`OQ-18` · 5. Submit action · 6. Post-submit success state with enquiry reference and "not confirmed" reminder; error/failure state | "Submit enquiry" | Fields, labels, consent wording, notification templates pending `OQ-03`, `OQ-04`. No payment fields. No automatic availability guarantee. |
| PUB-10 Reviews | 1. Intro · 2. Review/testimonial display from approved source (`OQ-14`) · 3. Source attribution/links if approved | — | Review text, ratings, names, photos pending `OQ-14`/`OQ-10`. No fabricated reviews or analytics. |

### 3.5 Proposed detail views (pending OQ-13)

Detail views are not top-level pages and are not approved until `OQ-13` is resolved. If approved, they must be reachable only from their parent approved page and mapped back to it in navigation (breadcrumb/back link, Stage 2/3).

| IA ID | Proposed detail view | Parent approved page | Proposed route (PROPOSED) | Content fields PENDING | If rejected at Gate 1 |
| --- | --- | --- | --- | --- | --- |
| PVD-01 | Room detail | PUB-03 Rooms | `/rooms/[room-slug]` (PROPOSED) | Name, description, occupancy, amenities, images, price basis, policies — all OQ-10/OQ-03 | Content becomes expandable sections/room detail panel within PUB-03 |
| PVD-02 | Dining venue detail | PUB-04 Dining | `/dining/[venue-slug]` (PROPOSED) | Venue name, description, cuisine, hours, media, policies — OQ-10 | Venue sections within PUB-04 |
| PVD-03 | Event detail | PUB-05 Events | `/events/[event-slug]` (PROPOSED) | Event type/space, description, capacity, media, policies — OQ-10 | Event sections within PUB-05 |
| PVD-04 | Gallery album | PUB-06 Gallery | `/gallery/[album-slug]` (PROPOSED) | Album title, description, media items, alt text — OQ-10 | Album grouping within PUB-06 |
| PVD-05 | Offer detail | PUB-07 Offers | `/offers/[offer-slug]` (PROPOSED) | Offer title, description, validity, terms, media, price basis — OQ-10 | Offer cards/sections within PUB-07 |

**Not proposed as detail views:** Booking (form states only), Contact, About, Reviews, Home. No detail view is a new top-level page.

### 3.6 System states (not top-level pages)

States such as form validation errors, enquiry submission success/failure, empty states, loading states, permission-denied, and generic 404/error responses are **system states** of pages or flows. They are not top-level public pages and do not change the approved page list. Their full treatment belongs to Stage 2 (flows) and Stage 3 (wireframes).

---

## 4. Conceptual content and object hierarchy (no database schema)

This hierarchy is conceptual only, to align IA with approved requirements before architecture defines schema (`GG-TR-ARCH-05` is D0).

```mermaid
flowchart LR
    Site["Public website (10 approved pages)"]
    Site --> Page["Approved page (fixed top-level list)"]
    Page --> Section["Reusable section (PROPOSED)"]
    Page --> Detail["Proposed detail view (PENDING OQ-13)"]
    Section --> Media["Media asset (approved source, rights & limits pending OQ-10/OQ-11/OQ-25)"]
    Detail --> Media
    Page --> SEOMeta["Basic SEO metadata per page (field scope pending OQ-11)"]

    Enquiry["Booking enquiry record (structured, 6 approved statuses)"]
    Enquiry --> Status["New Request → Pending Review → Confirmed / Rejected / Cancelled → Completed (transitions/roles PENDING OQ-05)"]
    Enquiry --> Event["Audit/activity event (security-relevant; retention/views pending OQ-08)"]

    ContentItem["Editorial content item"]
    ContentItem --> Editorial["Draft → Preview → Pending Review → Approved/Returned → Scheduled → Published → Unpublished (exact transitions PENDING OQ-05)"]
    ContentItem --> Revision["Revision/history entry"]
    ContentItem --> Media

    CMSUser["CMS user account (email/password or Google + MFA, policy pending OQ-06/OQ-07)"]
    CMSUser --> Role["Role → permissions (PENDING OQ-02)"]
    CMSUser --> ContentItem
    CMSUser --> Enquiry

    Modules["13 CMS modules (NAMES/DEFINITIONS BLOCKED — OQ-01)"] -.-> ContentItem
    Modules -.-> Enquiry
    Modules -.-> Media
    Modules -.-> CMSUser
```

### Notes

- The 13 modules are intentionally not represented as named boxes. Their domain ownership of the conceptual objects above must come from the approved register.
- Enquiry status transitions and editorial transitions remain PENDING (`OQ-05`); the arrows above show approved status vocabulary only, not permissioned transitions.
- Media storage/upload limits and formats are PENDING (`OQ-11`, `OQ-25`).

---

## 5. CMS information architecture — navigation framework (module navigation BLOCKED)

### 5.1 Current blockers and what can and cannot be specified

| Question | Impact on CMS IA | Status |
| --- | --- | --- |
| Authoritative 13 modules: exact names, definitions, order/grouping | Cannot define sidebar/module navigation, landing module, or module sub-navigation | **BLOCKED — OQ-01** |
| Final roles and permission matrix | Cannot define role-specific landing, visible menu items, or access-denied variants | **BLOCKED — OQ-02** |
| MFA enforcement/recovery policy and account provisioning | Cannot finalize auth screen set/sequence and account menu details | **BLOCKED — OQ-06, OQ-07** |
| Capability scope of analytics/SEO/media | Cannot define sub-navigation, fields, or dashboards within those modules | **BLOCKED — OQ-11** |
| Whether admin screens exist for backup, audit logs, etc. | Their existence depends on the module register; do not assume | **BLOCKED — OQ-01, OQ-08** |

What **can** be stated from approved sources:

- Authentication options required: email/password and Google, with MFA (`02` §6).
- The CMS is for authorized staff only; RBAC and server/database enforcement are required (`02` §4; `03` §3).
- The editorial workflow states and enquiry statuses must be visibly distinguishable in the UI (`02` §2, §3).
- Activity/audit, validation, upload controls, and backup are approved capability areas (`02` §4, §7).

### 5.2 Draft CMS shell framework (structure only, PROPOSED)

```text
CMS entry
  └─ Authentication surface (CMS-A01 Sign in: email/password + Google)
       └─ CMS-A02 MFA challenge/enrolment (policy pending OQ-06)
            └─ CMS shell (PROPOSED)
                 ├─ Top bar: product name, environment indicator (D0), account menu (profile, sign out)
                 ├─ Primary navigation: [13 module slots — names/order PENDING OQ-01]
                 │     ├─ M01 [UNNAMED — PENDING OQ-01]
                 │     ├─ ... (M02–M12 reserved)
                 │     └─ M13 [UNNAMED — PENDING OQ-01]
                 ├─ Cross-cutting utility areas (existence/labels PENDING OQ-01/OQ-02/OQ-08):
                 │     ├─ Signed-in user/account
                 │     ├─ Notifications/feedback pattern
                 │     └─ Access-denied / unauthorised state
                 └─ Workspace per module (content pending register)
```

**Placeholder slots:** `M01`–`M13` are **unnamed slots reserved solely to track the gap** recorded in `02` §4. They are not a module register, an ordering, or a grouping. No name may be attached until the owner supplies or approves the authoritative register (`OQ-01`).

```mermaid
flowchart TD
    Entry["CMS entry (staff only)"] --> SignIn["CMS-A01 Sign in: email/password or Google (approved auth options)"]
    SignIn --> MFA["CMS-A02 MFA challenge / enrolment (policy pending OQ-06)"]
    MFA --> Deny["CMS-A04 Access denied / insufficient permission state (Stage 2 permission model pending OQ-02)"]
    MFA --> Shell["CMS shell (PROPOSED)"]

    Shell --> TopBar["Top bar: product mark, environment indicator, account menu"]
    Shell --> Nav["Primary navigation: module list — BLOCKED pending OQ-01"]
    Shell --> Utility["Cross-cutting: notifications, help/support placeholder, sign out"]

    Nav --> Slot["M01 … M13 UNNAMED module slots — PENDING OQ-01"]
    Slot -.-> Pending["Do not name, group, or design module screens until register approved"]

    Shell -.-> AuthStates["Auth-related states: validation error, invalid credentials, MFA failed, session expired, locked (policy pending OQ-06/OQ-07)"]
    Shell -.-> PermissionState["Permission-denied / read-only states (matrix pending OQ-02)"]
```

### 5.3 Proposed CMS navigation principles (for when the register is approved)

These are PROPOSED design principles, not module definitions:

1. **Register-driven only.** Sidebar entries and grouping will mirror the approved 13-module register exactly. No extra top-level CMS entries will be invented; cross-cutting access to account/profile/sign-out sits in the account menu.
2. **Permission-aware presentation.** Menu items and actions reflect the user's role, but the design must show and annotate that authorization is enforced server-side/RLS and hiding a control is not authorization (`03` §3).
3. **Consistent status language.** Enquiry statuses (six approved) and editorial statuses (draft, pending review, approved, scheduled, published, unpublished) use one shared status-vocabulary system across modules.
4. **Preview is distinct from published view.** Preview surfaces must be clearly labelled as preview and must not be indexable/public as final content (annotation for Stage 6/D0).
5. **Module naming and grouping deferred.** No IA diagram in this pack names CMS modules; all such content is withheld pending `OQ-01`.
6. **CMS route structure deferred.** CMS base path, nested routing, and rendering strategy are architecture/D0 decisions (`GG-TR-ARCH-04`); IA uses screen IDs only.

### 5.4 CMS authentication and access screens (IA-level list)

| IA ID | Screen/purpose | Approval status | Notes |
| --- | --- | --- | --- |
| CMS-A01 | Sign in — email/password fields + Google sign-in option | Required capabilities approved (`02` §6); layout DETAILS PROPOSED | Fields, error states, lockout copy pending OQ-07 |
| CMS-A02 | MFA challenge and enrolment | MFA required (`02` §6); policy PENDING `OQ-06` | Methods, recovery paths pending OQ-06 |
| CMS-A03 | Auth recovery / account help | EXISTS only if approved policy requires (`OQ-06`, `OQ-07`) | Not assumed |
| CMS-A04 | Access denied / insufficient permission state | Required by `03` §3 fail-safe rule; role contexts PENDING `OQ-02` | Generic state |
| CMS-A05 | Session expired / signed out confirmation | Session security is approved capability (`02` §4); exact values PENDING `OQ-07` | Generic state |
| CMS-A06 | Account menu: profile, sign out | Structural element of any authenticated shell; PROPOSED | No extra settings scope assumed |

No CMS screens for the 13 modules are listed here because module names/scope are unknown until `OQ-01`.

---

## 6. Accessibility and responsive checklist for IA (Stage 1)

Target: WCAG 2.2 AA as a design/QA quality target, not a certification claim (`02` §8). Items below are design checks for IA, wireframes, and later stages.

### 6.1 Structure and navigation

- [ ] One `h1` per page; heading hierarchy is logical and does not skip levels (proposed page outlines above to be validated in Stage 3/5).
- [ ] Landmark regions: header/banner, primary navigation, main, contentinfo/footer; skip-to-main link as first focusable element.
- [ ] Every page is reachable by keyboard; focus order follows visual order; focus is always visible.
- [ ] Current page/section is indicated in navigation by more than colour alone (e.g., `aria-current` + visual treatment).
- [ ] Mobile menu: accessible name, expanded state communicated, focus trapped while open, Escape closes, focus returns to trigger; no keyboard trap when closed.
- [ ] Touch targets meet at least WCAG 2.2 AA 2.5.8 minimum sizing (24×24 CSS px) with project-preferred larger targets (e.g., 44×44) proposed for mobile controls.
- [ ] Sticky headers/elements do not obscure focused elements (WCAG 2.2 2.4.11 Focus Not Obscured).
- [ ] Navigation labels are descriptive and consistent across header, mobile menu, and footer.
- [ ] No horizontal scrolling at 320 CSS px width or at 400% zoom (reflow intent, WCAG 1.4.10) — to be verified in Stage 3/6.
- [ ] Text spacing and zoom do not clip or overlap content.

### 6.2 Forms and status

- [ ] Booking enquiry form fields have persistent visible labels (not placeholder-only), instructions, and error messages associated programmatically (Stage 2/5/6).
- [ ] Error summary and field-level errors use text + icon, not colour alone.
- [ ] Required vs optional fields are clearly indicated in text.
- [ ] Status badges (enquiry/workflow states) pair colour with text label and are not distinguished by colour alone.
- [ ] Success state for enquiry clearly states "enquiry" and is announced/placed predictably; no time-limited success message alone.
- [ ] Redundant entry avoided where reasonably possible (WCAG 3.3.7) — to be tested in Stage 7.
- [ ] Accessible authentication: no cognitive-function test as sole login mechanism; allow paste into password/one-time-code fields; provide alternative MFA methods per approved policy (WCAG 3.3.8) — depends on OQ-06/OQ-07.
- [ ] Alternative content/description exists for meaningful media (alt text fields in media management — scope pending OQ-11).
- [ ] Language attribute set to English; page titles unique and descriptive (`01` §5; basic SEO is an approved capability — field scope pending OQ-11).

### 6.3 Responsive behaviour

- [ ] Desktop, tablet, and mobile layouts are designed intentionally; mobile is not a compressed desktop (approved quality check from `04`).
- [ ] Navigation transforms without hiding any of the 10 pages: desktop header → mobile menu + persistent CTA.
- [ ] Tables/dense CMS surfaces have a defined small-screen strategy (Stage 3/5; details pending module register).
- [ ] No dependence on hover for access to navigation or critical information.

---

## 7. IA-specific UX risks and linked open questions

Existing risks are maintained in `P03-03_DESIGN_RISKS_REGISTER.md`. Stage 1-specific exposures:

| IA concern | Linked risk | Linked open question | Control applied in this document |
| --- | --- | --- | --- |
| CMS navigation cannot be designed without the 13-module register | RSK-01 | OQ-01 | Unnamed placeholder slots only; CMS module navigation marked BLOCKED at Gate 1 |
| Proposed detail views could be mistaken for approved pages | RSK-08 | OQ-13 | All detail views labelled PROPOSED and mapped to parent approved page; fallback as sections documented |
| Proposed navigation grouping could be mistaken for a page merge/rename | RSK-08 | — | Grouping labelled PROPOSED presentation only; all 10 pages remain reachable; rename requires approval |
| CMS screen names implied by capability language (e.g., "audit log screen") | RSK-01 | OQ-01, OQ-08 | No CMS module screens listed; utility areas marked pending register |
| Placeholder "SAMPLE" content in page hierarchy could be mistaken for facts | RSK-05 | OQ-10 | No facts invented; `CONTENT PENDING` labels used throughout |
| Reviews/Contact sections depend on unconfirmed source decisions | RSK-08 | OQ-14, OQ-15 | Section purpose recorded; source/route marked pending, no submission/moderation UI assumed |
| Page purposes may assume roles/permission behaviour | RSK-09 | OQ-02 | No role-specific public UX assumed; CMS permissions marked pending |
| Navigation CTA wording could imply confirmed booking | RSK-13 | — | Proposed CTA uses "Enquiry"/"Submit an enquiry" language; wording finalised in Stage 2 |

**Open questions that block parts of Gate 1:** OQ-01 (CMS navigation), OQ-13 (detail-view model), OQ-14 (Reviews source affects content structure), OQ-15 (Contact/Event enquiry routing), OQ-17 (placement of policy/legal content), OQ-11 (capability scope affects content fields). Other open questions affect later stages.

---

## 8. Gate 1 approval request

Gate 1 requires the owner to approve the public sitemap and navigation. The following items are submitted for decision:

1. **Approve the public sitemap of 10 fixed top-level pages** as shown in §3.1 and §3.2 (routes PROPOSED).
2. **Approve, revise, or reject the proposed navigation grouping and labels** in §3.3 (all 10 pages remain reachable).
3. **Approve, revise, or reject the proposed detail-view model** PVD-01 to PVD-05 in §3.5 — or defer with the fallback (sections within parent pages).
4. **Approve, revise, or reject the proposed page section hierarchies** in §3.4 as the basis for Stage 2 user flows and Stage 3 wireframes. (Section content itself remains pending OQ-09/OQ-10.)
5. **CMS navigation:** confirm that CMS navigation remains BLOCKED until the 13-module register (`OQ-01`) is supplied or approved; or supply the register now so the CMS sitemap can be completed in a follow-up Stage 1 task.
6. **User groups and goals** in §2: confirm or amend.

**Stopping point:** Per Prompt 2 and the master prompt, this task stops here. Stage 2 — user journeys and flows (Prompt 3) — will not start until Gate 1 approval is given.

---

## 9. Document history

| Date | Version | Change | Author |
| --- | --- | --- | --- |
| 2026-12-16 | 0.1 DRAFT | Initial Stage 1 IA prepared from approved docs and Gate 0 registers | Design agent |
