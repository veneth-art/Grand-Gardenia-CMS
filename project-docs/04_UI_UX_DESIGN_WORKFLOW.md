# Grand Gardenia CMS — Phase 03 UI/UX Design Workflow

**Phase objective:** Produce an approved, implementation-ready UI/UX specification for the public website and CMS administration experience.

**Current authorization:** Research, information architecture, flows, wireframes, visual exploration, design-system documentation, and prototypes may be prepared. Coding the product and deploying it are not authorized.

## Stage 0 — Design kickoff and source-of-truth review

Tasks:
- Read the approved project brief and requirements.
- Recover the authoritative list of all 13 CMS modules.
- Identify unresolved role names, permissions, form fields, content types, and state transitions.
- Create an assumptions and open-questions register.
- Confirm no design decision contradicts approved scope.

Deliverables:
- Design kickoff summary
- Requirements traceability matrix
- Open questions and assumptions register

Gate 0: Project owner approves the design brief and resolves scope-critical gaps.

## Stage 1 — UX research and product structure

Tasks:
- Identify key public visitor goals and CMS staff goals.
- Map information architecture for the 10 approved public pages.
- Propose CMS navigation based on confirmed modules.
- Define content hierarchy and global navigation.
- Identify accessibility and responsive requirements.

Deliverables:
- User groups and goals
- Public sitemap
- CMS sitemap/navigation
- Content hierarchy
- UX risks and accessibility checklist

Gate 1: Approve sitemap and navigation.

## Stage 2 — User journeys and interaction flows

At minimum, map:
- Visitor discovers information and submits a booking enquiry.
- Staff reviews and updates an enquiry.
- Editor creates and previews content.
- Reviewer approves or returns content.
- Authorized user schedules and publishes content.
- Authorized user manages media.
- Administrator manages access and reviews audit activity.
- User signs in using email/password or Google and completes MFA.

For every flow, specify:
- Entry point and actor
- Preconditions
- Main success path
- Alternate paths
- Validation and error states
- Permission checks
- Notifications or integration touchpoints
- Audit events where relevant

Deliverables:
- User-flow diagrams
- State-transition diagrams
- Screen inventory
- Interaction specification

Gate 2: Approve the user journeys and interaction behavior.

## Stage 3 — Wireframes

Tasks:
- Create low-fidelity wireframes for all 10 public pages.
- Create CMS wireframes for every confirmed module.
- Include responsive layout intent.
- Include empty, loading, error, success, disabled, and permission-denied states.
- Check that all approved requirements map to screens or documented system behavior.

Deliverables:
- Desktop wireframes
- Tablet/mobile wireframes
- CMS wireframes
- Screen-to-requirement traceability

Gate 3: Approve wireframes before high-fidelity design.

## Stage 4 — Visual direction

Tasks:
- Research relevant hospitality visual patterns and accessible UI patterns.
- Present exactly three distinct visual directions.
- Show representative public-site and CMS samples for each direction.
- Explain typography, color, imagery, layout, and interaction rationale.
- Avoid choosing a direction on the owner's behalf.

Deliverables:
- Three visual directions
- Reference rationale
- Representative screen concepts

Gate 4: Owner selects one visual direction.

## Stage 5 — Design system

Tasks:
- Define color tokens, typography, spacing, grid, radius, elevation, and breakpoints.
- Define components, variants, and interaction states.
- Define form, table, modal, navigation, notification, and status components.
- Include accessibility guidance and responsive behavior.
- Keep public website and CMS visually related but optimized for different tasks.

Deliverables:
- Design tokens
- Component inventory
- Component specifications
- Interaction/state rules
- Responsive rules

Gate 5: Approve design system.

## Stage 6 — High-fidelity screens

Tasks:
- Design all approved public pages.
- Design all confirmed CMS modules and critical workflows.
- Include real-world content examples without inventing factual hotel details.
- Include responsive screens.
- Include empty/loading/error/success/permission states.
- Verify consistency with the approved design system.

Deliverables:
- High-fidelity desktop screens
- High-fidelity tablet/mobile screens
- CMS screens
- Component/state coverage
- Design annotations

Gate 6: Approve high-fidelity design.

## Stage 7 — Interactive prototype

Tasks:
- Connect the important journeys.
- Prototype navigation, forms, enquiry workflow, editorial workflow, authentication, and key CMS interactions.
- Use sample data clearly marked as sample.
- Do not connect production services or real customer data.

Deliverables:
- Clickable prototype
- Prototype test scenarios
- Known limitations

Gate 7: Approve prototype and interaction behavior.

## Stage 8 — Design QA and developer handoff

Tasks:
- Check visual consistency and responsive behavior.
- Check accessibility against the agreed target.
- Check every screen against requirements and permissions.
- Document component behavior and edge cases.
- Prepare implementation-ready handoff notes.

Deliverables:
- Design QA report
- Final screen inventory
- Design-system documentation
- Interaction specifications
- Developer handoff package

Gate 8: Explicit design sign-off. Development remains separately gated.

## Required design quality checks

- Every approved requirement is mapped to a screen, flow, or documented backend behavior.
- No unapproved page, feature, integration, or payment flow is introduced.
- No placeholder content is presented as verified hotel information.
- Every form has labels, validation, and accessible error handling.
- Every important screen has loading, empty, error, and success states where relevant.
- Mobile layouts are intentionally designed, not merely compressed desktop layouts.
- Permissions are reflected in the UI and enforced by the eventual backend.
