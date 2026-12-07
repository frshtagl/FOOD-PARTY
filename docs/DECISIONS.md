# FOOD-PARTY — Product and Architecture Decision Log

This file records decisions that should remain understandable across development sessions. A decision can be revisited, but changes should include the reason and consequences.

## Confirmed product decisions

### D-001 — Product name
- **Status:** Confirmed
- **Decision:** The product and repository working name is FOOD-PARTY.
- **Reason:** Explicitly selected by the project owner.
- **Consequence:** Use FOOD-PARTY consistently in product documentation and implementation until the owner changes the name.

### D-002 — Map-first first experience
- **Status:** Confirmed
- **Decision:** The map is the first main discovery experience.
- **Reason:** The project owner wants people to discover companionship opportunities around them.
- **Consequence:** The first main product flow must be designed around safe map discovery, not a swipe feed or chat inbox.

### D-003 — One-to-one matching
- **Status:** Confirmed
- **Decision:** The initial matching model pairs one person with one other person.
- **Reason:** The project owner selected one-to-one matching.
- **Consequence:** Group matching is excluded from the first MVP.

### D-004 — Pakistan pilot
- **Status:** Confirmed
- **Decision:** The initial pilot market is Pakistan.
- **Reason:** The project owner selected Pakistan as the first market.
- **Consequence:** Venue coverage, onboarding, language choices, local legal review, moderation operations, and low-connectivity behaviour must be evaluated for the pilot market. The first pilot city is not yet selected.

### D-005 — Quiet companionship
- **Status:** Confirmed product principle
- **Decision:** The product supports company without an obligation to talk.
- **Reason:** The core idea is to share a meal or public moment with minimal or optional conversation.
- **Consequence:** Conversation preferences must be explicit and visible before meeting confirmation.

### D-006 — Public-only MVP meetings
- **Status:** Initial safety boundary
- **Decision:** The MVP supports public venues and public spaces only; private-home meetings are excluded.
- **Reason:** The first release needs a manageable and reviewable safety model.
- **Consequence:** Private addresses and isolated meeting locations must be rejected by product and server-side rules. Reconsideration requires a separate risk and legal review.

### D-007 — Competitive positioning hypothesis
- **Status:** Proposed; validate before treating as a permanent product constraint.
- **Decision hypothesis:** Position FOOD-PARTY around map-first, one-to-one peer companionship where quiet is a first-class preference, rather than restaurant-deal matching, group activity hosting, or paid companion booking.
- **Reason:** A first-pass scan found close Pakistan products in social dining and map-based activities, as well as international products offering one-to-one dining and quiet companionship.
- **Proposed launch wedge:** Start with meals and chai/coffee; keep the model extensible to quiet study, walks, and other public activities after the initial use case is validated.
- **Consequence:** Product messaging must not claim that the broad idea is unprecedented. Differentiation must be demonstrated through the actual interaction model, privacy design, and user experience.
- **Evidence:** See [Competitive Landscape](COMPETITIVE_LANDSCAPE.md).
- **Review trigger:** Revisit after direct user interviews and hands-on competitor testing.

## Provisional technical proposals

### T-001 — Mobile framework
- **Status:** Proposed, not yet adopted
- **Proposal:** Evaluate React Native with Expo and TypeScript for a shared Android and iOS codebase.
- **Validation needed:** Native capability requirements, developer workflow, accessibility, build/release process, and maintenance.

### T-002 — Backend
- **Status:** Proposed, not yet adopted
- **Proposal:** Evaluate Supabase with PostgreSQL, PostGIS, Auth, Row Level Security, and server-side functions.
- **Validation needed:** Security model, location-query design, cost, regional availability, data handling, and operational requirements.

### T-003 — Map provider
- **Status:** Open
- **Proposal:** Compare Mapbox, Google Maps, and OpenStreetMap-based options.
- **Validation needed:** Pakistan venue coverage, licensing, pricing, geocoding, privacy, and reliability.

## Change process

When a decision changes, add:
- New decision ID.
- Date and status.
- Previous decision being superseded.
- New decision and reason.
- User impact, security impact, and migration work.
