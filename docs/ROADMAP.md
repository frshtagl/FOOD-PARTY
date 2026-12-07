# FOOD-PARTY — Development Roadmap

**Planning horizon:** 12 months from project kickoff  
**Status:** Proposed; priorities and dates will change as evidence arrives.

This roadmap is a sequence of learning and delivery stages, not a promise of a production launch on a fixed date. Safety, usability, and technical quality take priority over calendar targets.

## 1. Proposed stages

| Stage | Focus | Expected output |
|---|---|---|
| Month 1 | Product foundation | Product brief, MVP requirements, safety principles, research plan, architecture decisions |
| Month 2 | UX and prototype | Map-first wireframes, request flow, clickable prototype, usability feedback |
| Month 3 | App foundation | Mobile project, design system, navigation, authentication, profile and preferences |
| Month 4 | Location foundation | Permission flows, public venue data, coarse discovery, location privacy tests |
| Month 5 | Matching | Availability, one-to-one request lifecycle, compatibility rules, mutual acceptance |
| Month 6 | Meeting experience | Public venue confirmation, cost agreement, minimal coordination, check-in, cancellation and exit |
| Month 7 | Trust and safety | Block/report, moderation workflow, trusted-contact design, incident procedures |
| Month 8 | Feedback | Private structured feedback, anti-retaliation controls, reliability signals |
| Month 9 | Hardening | Security review, automated tests, monitoring, performance and accessibility |
| Month 10 | Controlled pilot | Small opt-in pilot in a selected Pakistan location, feedback and incident review |
| Month 11 | Mobile readiness | Android and iOS release candidates, store assets, operational readiness |
| Month 12 | Release decision | Final quality review and a documented go/no-go decision for limited launch |

## 2. Milestones and exit criteria

### M1 — Product foundation
- Core user problem and product principles are documented.
- Map-first, one-to-one, Pakistan pilot decisions are recorded.
- Public-only MVP scope is agreed.
- Threat model and privacy principles are reviewed.
- Technical decisions are documented with alternatives.

### M2 — Prototype
- Users can understand the quiet-companionship concept without explanation.
- Users can complete a prototype discovery and request flow.
- Users understand that silence is optional and boundaries must be respected.
- Map markers cannot be mistaken for exact live people locations.
- The map-first UX specification is reviewed, including empty states and manual location fallback.
- Prototype venue data is clearly labelled as sample data and is not presented as real availability.

### M3 — Functional alpha
- Authentication, profiles, preferences, and availability work.
- Access-control tests pass.
- No production location exposure exists.

### M4 — Matching and meetings
- Both participants must accept the same meeting details.
- Requests expire and can be cancelled.
- Public venue restrictions are enforced server-side.
- Cost expectations are visible before confirmation.

### M5 — Safety readiness
- Reporting and blocking are operational.
- Moderation ownership and escalation are defined.
- Privacy and security reviews are completed.
- A pilot is not approved if serious unresolved risks remain.

### M6 — Pilot and release decision
- Pilot participants understand the product and its limits.
- Safety incidents and near misses are reviewed.
- Feedback demonstrates genuine value without pressure to talk or continue contact.
- A launch decision is documented; postponement is an acceptable outcome.

## 3. Working rhythm

- Every milestone or coherent feature starts on a new branch from the latest main branch.
- Use small, focused commits with clear messages.
- Review and test the branch before merging.
- Keep product and technical decisions in the repository.
- Update this roadmap when evidence changes priorities.
- Do not mark a feature complete until its acceptance conditions and tests are met.
