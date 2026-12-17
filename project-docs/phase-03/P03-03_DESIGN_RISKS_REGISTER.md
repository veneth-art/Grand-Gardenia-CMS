# Phase 03 — Design Risks Register

**Document ID:** GG-P03-RISK-001  
**Status:** DRAFT FOR OWNER REVIEW (Gate 0 input)  
**Date:** 2026-12-16  
**Purpose:** Record risks that could cause Phase 03 UI/UX design to drift from approved scope, waste effort, produce unusable handoff artefacts, or create downstream rework. Every risk has a preventive control and an early-warning trigger.

## Scoring
- Likelihood and Impact: `Low`, `Medium`, `High`
- Rating: `High` = High×High, High×Medium, or Medium×High; `Medium` = Medium×Medium, High×Low, or Medium×Low; `Low` = all remaining combinations
- Owner: the person accountable for the response. The design agent is accountable for escalating and applying controls; the project owner owns decisions and scope gaps.

---

## 1. Summary

| ID | Risk | Likelihood | Impact | Rating | Stage/gate most affected |
| --- | --- | --- | --- | --- | --- |
| RSK-01 | Missing 13 CMS module register leads to invented or assumed CMS scope | High | High | High | Stage 1 (Gate 1), Stage 3, Stage 6 |
| RSK-02 | Phase leakage: design artefacts treated as authorization to code or deploy | Medium | High | High | All stages |
| RSK-03 | Zero-budget infeasibility for advanced analytics, MFA, backup, or scheduling | Medium | High | High | Stage 1, Stage 2, Gate 0 → D0 |
| RSK-04 | Deferred Phase 02 architecture items conflict with approved designs at D0 | High | High | High | Stage 6, Stage 8, D0 |
| RSK-05 | Sample/placeholder content mistaken for approved hotel facts | Medium | High | High | Stage 3, Stage 6, Stage 7 |
| RSK-06 | Duplicate handoff folders drift; agent follows stale copy | High | Medium | High | All stages |
| RSK-07 | No version control means no audit trail or rollback for design artefacts | Medium | Medium | Medium | All stages |
| RSK-08 | Scope creep through detail views, extra roles, or new integrations | Medium | High | High | Stage 1–6 |
| RSK-09 | Permission matrix missing leads to wrong permission UI and RLS rework | High | Medium | High | Stage 2, Stage 6, D0 |
| RSK-10 | Design artefact format/tooling mismatch makes Gates 3–7 evidence impossible | Medium | High | High | Stage 3–7 |
| RSK-11 | WCAG 2.2 AA treated as a checkbox; complex CMS patterns fail accessibility | Medium | High | High | Stage 5, Stage 6, Stage 8 |
| RSK-12 | "Advanced analytics" / "basic SEO" / "media management" scope ambiguity expands unbounded | Medium | Medium | Medium | Stage 1, Stage 2, Stage 6 |
| RSK-13 | Enquiry UI accidentally implies confirmed booking or guaranteed availability | Medium | High | High | Stage 2, Stage 3, Stage 6 |
| RSK-14 | Auth/MFA recovery gaps create lockout and support burden | Medium | Medium | Medium | Stage 2, Stage 6 |
| RSK-15 | Free-tier storage limits collide with "professional media management" assumptions | Medium | High | High | Stage 2, Stage 6, D0 |
| RSK-16 | Integration failure states unspecified; UI implies guaranteed notifications | Medium | Medium | Medium | Stage 2, Stage 3 |
| RSK-17 | IST/timezone edge cases confuse scheduled publishing and enquiry timelines | Medium | Low | Medium | Stage 2, Stage 6 |
| RSK-18 | Design assets (fonts, imagery, icons) chosen without licence or free-tier verification | Medium | Medium | Medium | Stage 4, Stage 5, Stage 6 |

---

## 2. Detailed risk register

### RSK-01 — Missing 13 CMS module register

- **Risk:** The approved requirements reference 13 CMS modules, but the register is absent. Without it, the design agent may guess module names, merge capabilities into invented groups, or omit modules.
- **Likelihood / Impact:** High / High → **High**
- **Affected:** Stage 1 CMS sitemap (Gate 1), Stage 3 CMS wireframes, Stage 6 CMS hi-fi.
- **Linked:** `OQ-01`; `GG-TR-CMS-15`, `GG-TR-MOD-01..13`.
- **Preventive control:** Do not name or group modules. Placeholder slots only. Block CMS navigation and CMS screens until the owner supplies or approves the register.
- **Contingency:** If the register cannot be recovered, request formal change approval (GG-CHG) to define one before Stage 1 CMS work.
- **Owner:** Project owner (decision); design agent (escalation and enforcement).
- **Early-warning trigger:** Any draft document, diagram, or screen that contains named CMS modules not present in an owner-approved register.

### RSK-02 — Phase leakage into development or deployment

- **Risk:** A stakeholder or agent interprets approved designs as permission to scaffold code, install packages, create Supabase/Cloudflare resources, or deploy.
- **Likelihood / Impact:** Medium / High → **High**
- **Affected:** All stages; particularly transitions after Gate 4 and Gate 8.
- **Linked:** `06` §5; `05` Development authorization rule; `GG-TR-WF-05`, `GG-TR-WF-06`.
- **Preventive control:** Repeat the authorization boundary at the top of every stage deliverable. Refuse any instruction that is not an explicit development approval for a named task. Keep all Phase 03 output as documentation.
- **Contingency:** Stop work and request written approval before any non-documentation action.
- **Owner:** Project owner; design agent.
- **Early-warning trigger:** Request to "just prototype in code", "set up the project", "create the database", or "push a preview".

### RSK-03 — Zero-budget infeasibility discovered late

- **Risk:** Features such as advanced analytics, MFA, encrypted independent backup with 24-hour RPO, scheduled publishing, or media variants may exceed free-tier quotas, require billing details, have commercial-use restrictions, or not be available on the Cloudflare-first + Supabase stack at zero cost.
- **Likelihood / Impact:** Medium / High → **High**
- **Affected:** Stage 1 capability framing, Stage 2 automation/media flows, Gate 0 → D0 feasibility.
- **Linked:** `01` §6; `02` §7; `OQ-25`; `GG-TR-BR-07`, `GG-TR-BUD-01`, `GG-TR-ARCH-16`.
- **Preventive control:** Label all capability-dependent designs as "feasibility pending". Run a no-account, documentation-only verification of published provider terms before Stage 2 hardens assumptions. Do not activate paid tiers or enter billing details.
- **Contingency:** Report the limitation and present trade-offs to the owner for an explicit decision; do not silently reduce approved scope.
- **Owner:** Project owner (accept/defer/change scope); design agent (verification request and flagging).
- **Early-warning trigger:** Any design assumption that requires unlimited storage, long retention, paid API access, or capabilities not listed on a verified free tier.

### RSK-04 — Deferred architecture items conflict with designs at D0

- **Risk:** `03` §2 lists 14 architecture artefacts required before implementation, several of which remain unfinished from Phase 02. Designs may assume data structures, roles, permissions, or workflow behaviours that later architecture work cannot support cheaply or at all.
- **Likelihood / Impact:** High / High → **High**
- **Affected:** Stage 6 hi-fi, Stage 8 handoff, D0 development readiness.
- **Linked:** `OQ-02`, `OQ-05`, `OQ-06`, `OQ-22`, `OQ-25`, `OQ-26`; `GG-TR-ARCH-01..16`.
- **Preventive control:** Keep architecture items visible in the traceability matrix as `DEFERRED (D0)`. Do not design around unapproved data models or permissions. Flag design dependencies on architecture explicitly in Stage 8 handoff.
- **Contingency:** Escalate conflict at D0 readiness review; amend designs only through change control if architecture decisions require it.
- **Owner:** Project owner; architecture owner (not yet assigned).
- **Early-warning trigger:** Any screen or flow requiring a field, role, permission, or status transition not present in approved sources.

### RSK-05 — Sample content mistaken for approved hotel facts

- **Risk:** Wireframes, hi-fi screens, and prototypes use placeholder names, prices, room details, policies, contact information, or reviews that readers later treat as real.
- **Likelihood / Impact:** Medium / High → **High**
- **Affected:** Stage 3 wireframes, Stage 6 hi-fi, Stage 7 prototype, Stage 8 handoff.
- **Linked:** `06` §6; `04` quality checks; `OQ-10`; `GG-TR-NG-04`.
- **Preventive control:** Use explicit `SAMPLE` labels and watermark/annotation in all mock-ups; maintain a sample-content register; never publish designs as final content.
- **Contingency:** Replace sample blocks with owner-approved content or roll back affected screens.
- **Owner:** Design agent; project owner (content approval).
- **Early-warning trigger:** A screen containing specific prices, phone numbers, addresses, or reviews without a `SAMPLE` label.

### RSK-06 — Duplicate handoff folders drift

- **Risk:** Two copies of the handoff pack exist (`project-docs/` and the nested `Grand_Gardenia_CMS_Antigravity_Handoff/Grand_Gardenia_CMS_Antigravity_Handoff/`). Future edits in one copy make the other stale, and `06` refers to "this folder" as the source of truth.
- **Likelihood / Impact:** High / Medium → **High**
- **Affected:** All stages and any new agent sessions.
- **Linked:** `OQ-23`; `A-01`.
- **Preventive control:** Use `project-docs/` as working documents; do not edit the nested copy; flag the duplication to the owner. All new Phase 03 files reference the `project-docs/` path.
- **Contingency:** Consolidate to one canonical copy after owner approval; never delete without explicit authorization.
- **Owner:** Project owner.
- **Early-warning trigger:** A source reference pointing to the nested copy or differing hashes between the two folders.

### RSK-07 — No version control

- **Risk:** The workspace is not a git repository. Design iterations, decision changes, and approvals have no history, branching, or rollback, and downstream rules assume git inspection before edits.
- **Likelihood / Impact:** Medium / Medium → **Medium**
- **Affected:** All stages, especially Stage 4–8 iteration.
- **Linked:** `OQ-24`; `05` Git and change control.
- **Preventive control:** Keep changes small and documented in the decision log/change template. Recommend the owner authorize a separate version-control setup task.
- **Contingency:** If a bad edit occurs, reconstruct from prior versions in conversation or asks owner for a snapshot copy.
- **Owner:** Project owner.
- **Early-warning trigger:** Repeated manual edits of the same large document without a recorded change history.

### RSK-08 — Scope creep via detail views, roles, or integrations

- **Risk:** Additional top-level pages, extra user roles, extra integrations, or new capabilities appear during IA/flows, expanding approved scope.
- **Likelihood / Impact:** Medium / High → **High**
- **Affected:** Stage 1 IA (Gate 1), Stage 2 flows, Stage 6 screens.
- **Linked:** `02` §1, §5; `01` §7; `GG-TR-PAGE-11`, `GG-TR-INT-08`, `GG-TR-NG-02`, `GG-TR-NG-03`.
- **Preventive control:** Every proposal outside the approved 10 pages, three provisional user groups, six enquiry statuses, or seven integration categories requires a GG-CHG change request and owner approval before it appears in the design. Label proposals **PROPOSED**.
- **Contingency:** Remove unapproved items from deliverables and record them in the change log as pending.
- **Owner:** Design agent; project owner.
- **Early-warning trigger:** A new top-level nav item, new role name, or eighth integration category in a draft.

### RSK-09 — Permission matrix missing

- **Risk:** Without a final role and permission matrix, permission-reflecting UI, permission-denied paths, annotations, and downstream RLS policies may be designed incorrectly.
- **Likelihood / Impact:** High / Medium → **High**
- **Affected:** Stage 2 flows, Stage 6 annotations, D0 security.
- **Linked:** `OQ-02`; `GG-TR-CMS-06`, `GG-TR-SEC-09`, `GG-TR-ARCH-08`.
- **Preventive control:** Mark all permission-specific screens and annotations `PERMISSION MODEL PENDING`. Show only generic roles from the brief. Do not grant or deny access assumptions in final handoff without approval.
- **Contingency:** Re-run Stage 2/3 permission states when matrix is approved.
- **Owner:** Project owner.
- **Early-warning trigger:** Any annotation stating a specific role can or cannot perform an action without an approved source.

### RSK-10 — Design artefact format/tooling mismatch

- **Risk:** Phase 03 requires wireframes, three visual directions, design system, hi-fi screens, and a clickable prototype, while coding and paid tools are not authorized. If the output format and review medium are not agreed, Gates 3–7 cannot be evidenced or approved.
- **Likelihood / Impact:** Medium / High → **High**
- **Affected:** Stage 3, 4, 5, 6, 7.
- **Linked:** `OQ-12`; `A-02`.
- **Preventive control:** Flag the decision before Stage 3. Propose only zero-budget, non-code documentation formats for owner approval. Do not purchase tools or start implementation-style prototypes.
- **Contingency:** If no acceptable medium is approved for Gate 6/7, report the limitation; do not claim hi-fi or prototype delivery.
- **Owner:** Project owner.
- **Early-warning trigger:** Stage 3 start date approaching with no approved format/tool/location.

### RSK-11 — Accessibility treated superficially

- **Risk:** Complex CMS tables, dialogs, status transitions, drag/drop media, and multi-step auth flows fail WCAG 2.2 AA expectations; accessibility is deferred to QA and becomes expensive to fix.
- **Likelihood / Impact:** Medium / High → **High**
- **Affected:** Stage 2 patterns, Stage 5 design system, Stage 6 screens, Stage 8 QA.
- **Linked:** `02` §8; `GG-TR-A11Y-01..08`.
- **Preventive control:** Build accessibility rules into Stage 2 interaction specs and Stage 5 component definitions (focus order, labels, error association, target sizes, contrast pairs). Stage 8 QA checks each requirement against WCAG 2.2 AA criteria.
- **Contingency:** Rework affected components before handoff; record residual limitations rather than claiming compliance.
- **Owner:** Design agent; project owner (acceptance).
- **Early-warning trigger:** A component specification without focus, keyboard, error, or contrast guidance.

### RSK-12 — Capability scope ambiguity

- **Risk:** "Advanced analytics", "basic SEO management", and "professional media management" are broad terms with no approved functional breakdown, causing unbounded screen designs, privacy issues, or free-tier overruns.
- **Likelihood / Impact:** Medium / Medium → **Medium**
- **Affected:** Stage 1 structure, Stage 2 flows, Stage 6 module screens.
- **Linked:** `OQ-11`, `OQ-01`, `OQ-18`.
- **Preventive control:** Do not design these areas in detail until the module register and scope definitions are approved. Record scope questions in the OQ register.
- **Contingency:** If design starts with provisional scope, label every element as `PLACEHOLDER/SCOPE PENDING`.
- **Owner:** Project owner.
- **Early-warning trigger:** Designs showing analytics dashboards or SEO field lists with no approved source.

### RSK-13 — Enquiry misrepresented as confirmed booking

- **Risk:** Copy, buttons, or status treatments on the public site or staff screens imply that an enquiry is a confirmed reservation or guaranteed availability.
- **Likelihood / Impact:** Medium / High → **High**
- **Affected:** Stage 2 flows, Stage 3 wireframes, Stage 6 hi-fi.
- **Linked:** `02` §2; `GG-TR-BOOK-01`, 02, 03, 04, 08.
- **Preventive control:** Use enquiry language consistently ("enquiry", "request", "staff will contact you"). Confirmation screen must state enquiry is not a confirmed booking. Visually distinct treatments for each of the six statuses. Stage 8 negative check for payment/availability promises.
- **Contingency:** Correct copy/status patterns globally through the design system; update all screens.
- **Owner:** Design agent; project owner.
- **Early-warning trigger:** Words such as "book now", "confirmed", "pay", "guaranteed" in enquiry copy without qualification.

### RSK-14 — Authentication/MFA recovery gaps

- **Risk:** Designing sign-in and MFA without a confirmed enforcement/recovery policy can produce dead-end states (lost authenticator, disabled account, locked out admin) and an unmanageable support burden.
- **Likelihood / Impact:** Medium / Medium → **Medium**
- **Affected:** Stage 2 auth flows, Stage 3/6 auth screens.
- **Linked:** `OQ-06`, `OQ-07`; `GG-TR-AUTH-01..03`.
- **Preventive control:** Mark MFA policy-dependent steps as `POLICY PENDING`; ensure every auth flow includes error, lockout, recovery, and permission-denied branches.
- **Contingency:** Update flows after policy approval.
- **Owner:** Project owner.
- **Early-warning trigger:** Auth flow with no recovery/lockout branch.

### RSK-15 — Free-tier storage limits vs media management

- **Risk:** "Professional media management" may imply large originals, unlimited versions, long retention, and high-bandwidth delivery that exceed Supabase/Cloudflare free-tier storage, bandwidth, or transform limits.
- **Likelihood / Impact:** Medium / High → **High**
- **Affected:** Stage 2 upload flows, Stage 6 media screens, D0 feasibility.
- **Linked:** `OQ-11`, `OQ-25`; `01` §6; `GG-TR-CMS-02`.
- **Preventive control:** Design media screens around configurable limits to be confirmed; flag file-size/type/retention assumptions as pending verification; do not assume image transformations or unlimited variants on free tiers.
- **Contingency:** Report trade-off to owner (limits, alternative free service, or accept scope constraint).
- **Owner:** Project owner.
- **Early-warning trigger:** Media screen showing unlimited uploads, bulk processing, or long-term version history without a "limits pending" note.

### RSK-16 — Integration failure UX unspecified

- **Risk:** Designs may assume emails, WhatsApp messages, calendar syncs, or maps embeds always succeed. Failure could confuse staff or visitors, or be mistaken for data loss.
- **Likelihood / Impact:** Medium / Medium → **Medium**
- **Affected:** Stage 2 interaction specs, Stage 3 states.
- **Linked:** `03` §4; `OQ-21`; `GG-TR-INT-10`.
- **Preventive control:** Design generic failure/retry/fallback states for each integration touchpoint and state that core enquiry/content records remain saved when notifications fail.
- **Contingency:** Approve per-touchpoint error copy with the owner.
- **Owner:** Project owner; design agent.
- **Early-warning trigger:** A flow showing a notification as guaranteed delivery or blocking form submission.

### RSK-17 — IST/timezone edge cases

- **Risk:** Scheduled publishing, audit timestamps, analytics ranges, and enquiry timelines may be misread if timezone rules are not explicit; DST is not applicable to IST, but server/display timezone differences can still cause confusion.
- **Likelihood / Impact:** Medium / Low → **Medium**
- **Affected:** Stage 2 interaction spec, Stage 6 annotations.
- **Linked:** `01` §5; `GG-TR-LOC-03`; `GG-TR-PUB-10`.
- **Preventive control:** Annotate every date/time mock-up as IST; define display format conventions in Stage 5 design system; note that schedules execute/display in IST.
- **Contingency:** Correct annotations globally in the design system.
- **Owner:** Design agent.
- **Early-warning trigger:** Date/time fields without timezone label in drafts.

### RSK-18 — Unverified design assets

- **Risk:** Fonts, imagery, illustrations, icons, or UI kits chosen for visual directions or design system may require paid licences, have commercial-use restrictions, or violate zero-budget policy.
- **Likelihood / Impact:** Medium / Medium → **Medium**
- **Affected:** Stage 4 visual directions, Stage 5 design system, Stage 6 assets inventory.
- **Linked:** `01` §6; `GG-TR-BUD-01`; `GG-TR-BR-07`.
- **Preventive control:** Prefer open-licensed or owner-supplied assets; record licence and source for each asset in the Stage 8 assets inventory; no paid fonts or stock purchases.
- **Contingency:** Replace restricted assets with verified free alternatives and update designs.
- **Owner:** Design agent; project owner (brand asset provision).
- **Early-warning trigger:** Asset without recorded source/licence, or any suggestion to buy a font, stock photo, or UI kit.

---

## 3. Risk review cadence

- Review this register at the end of every Phase 03 stage and before every gate.
- Add new risks in the OQ register's style; close risks only when evidenced (e.g., register supplied, format approved, feasibility verified).
- Any risk realizing into an issue must be reported to the project owner in the stage response under "Open issues", without continuing past a gate.

## 4. Counts

| Rating | Count |
| --- | --- |
| High | 12 (RSK-01, 02, 03, 04, 05, 06, 08, 09, 10, 11, 13, 15) |
| Medium | 6 (RSK-07, 12, 14, 16, 17, 18) |
| Low | 0 |
| Total | 18 |

Reviewers should prioritize by the Likelihood × Impact columns rather than the rating label alone.
