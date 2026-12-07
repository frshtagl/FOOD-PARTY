# FOOD-PARTY — Initial Technical Architecture

**Status:** Provisional proposal. Validate with technical spikes before committing to production infrastructure.

## 1. Product platforms

Target: one mobile product for Android and iOS.

Proposed client:
- React Native with Expo.
- TypeScript.
- An accessible, reusable design system.
- Expo Application Services for development and release builds where appropriate.

A web-based administration and moderation interface may be added separately when operational workflows are defined.

## 2. Backend proposal

Initial candidate: Supabase.

Potential services:
- PostgreSQL for relational data.
- PostGIS for server-side geographic queries.
- Supabase Auth for account authentication.
- Row Level Security for data access boundaries.
- Edge Functions for sensitive operations such as request creation, acceptance, meeting confirmation, and location-aware discovery.
- Realtime only for narrowly scoped meeting updates where necessary.
- Object storage for optional profile media, with access controls.

This is a proposal, not a final vendor commitment. Validate cost, regional availability, privacy obligations, security model, and operational requirements first.

## 3. Maps and public venue data

Use a map-provider adapter so the application is not tightly coupled to one vendor.

Potential providers to evaluate include Mapbox, Google Maps, and OpenStreetMap-based services. Venue data may come from a licensed provider or a curated source.

Evaluate:
- Map and geocoding coverage in the intended Pakistan pilot area.
- Venue freshness and accuracy.
- Pricing and usage limits.
- Licensing and attribution requirements.
- Privacy and data-processing terms.
- Offline and low-connectivity behaviour.

Important distinction:
- Map pins identify public venues or privacy-protected availability areas.
- Nearby availability is aggregated or represented by coarse areas.
- Individual users are never represented by exact live pins.

All proximity matching should be enforced on the server. The client receives only the minimum information needed to render safe results.

## 4. Core domain entities

Proposed entities:
- profiles — minimal public profile and account state.
- user_preferences — activity, interaction style, duration, and practical preferences.
- availability_sessions — temporary opt-in availability with automatic expiry.
- public_venues — approved public meeting locations and venue metadata.
- match_requests — request, recipient, proposed activity, time, venue, cost expectation, and expiry.
- meetings — mutually accepted meeting state and optional check-in/completion status.
- blocks — user-to-user restrictions.
- reports — safety reports with restricted access.
- private_feedback — structured post-meeting feedback, not public ratings.
- trusted_contacts — optional user-controlled safety contacts.
- moderation_actions — restricted administrative audit trail.

The final schema must be derived from user journeys and access-control tests, not created wholesale before flows are understood.

## 5. Match lifecycle

Suggested state machine:

draft → pending → accepted → confirmed → in_progress → completed

Alternative terminal states:
- declined
- expired
- cancelled

A safety report is a separate record and must not erase meeting history.

Enforce transitions server-side. A client must not be able to confirm a meeting by changing local state or submitting another user's identifier. Changes to agreed meeting details require renewed acceptance from both participants.

## 6. Matching principles

Apply hard eligibility and safety constraints before compatibility scoring:
- Both accounts are eligible for the pilot.
- Neither participant has blocked the other.
- Both are available for the requested time.
- The venue is an approved public location.
- The activity and duration are compatible.
- Interaction preferences are mutually acceptable.
- Any cost expectation is clear and accepted.

Only then consider soft preferences such as distance, activity interests, and preferred duration. Keep matching explainable and avoid sensitive-trait inference.

## 7. Location handling

- Ask for location permission only when the user chooses nearby discovery.
- Explain why it is needed and provide a manual area or venue alternative.
- Convert location into a coarse cell or perform a server-side proximity query.
- Avoid retaining precise coordinates.
- Use short-lived availability records.
- Prevent location enumeration through rate limits, aggregation thresholds, and response minimisation.
- Never return another person's raw coordinates to the client.

## 8. Security boundaries

- Client applications are untrusted.
- Sensitive matching and meeting transitions run on trusted server code.
- Row Level Security is tested for every table.
- Reports and moderation records are never readable by ordinary users.
- Secrets are stored in deployment environment variables or a managed secret store.
- Use least-privilege service credentials.
- Keep audit events for sensitive administrative actions without logging private location data.

## 9. Notifications

Use push notifications for essential events only:
- A request was received.
- A request was accepted or declined.
- A meeting is approaching.
- A participant cancelled.
- A safety or account action requires attention.

Do not use manipulative streaks, urgency tricks, or excessive reminders.

## 10. Quality and observability

Potential tools to evaluate:
- Crash reporting and performance monitoring.
- Structured, redacted server logs.
- Automated unit and integration tests.
- End-to-end tests for sign-in, discovery, matching, cancellation, blocking, and reporting.
- Dependency and secret scanning in CI.

Analytics should not collect precise location or sensitive profile data.

## 11. Suggested repository structure

FOOD-PARTY/
- README.md
- CONTRIBUTING.md
- docs/
  - PRODUCT_BRIEF.md
  - MVP_SPEC.md
  - SAFETY_AND_PRIVACY.md
  - ROADMAP.md
  - TECHNICAL_ARCHITECTURE.md
  - DECISIONS.md
- apps/mobile/ — future Expo / React Native app
- services/backend/ — future server-side functions
- supabase/migrations/ — reviewed database migrations
- .github/ — issue templates and workflows

Do not create empty folders just to match this diagram. Add each directory when its first useful implementation exists.

## 12. Architecture decision process

Before a major dependency or provider is adopted, record:
- The decision and date.
- The user or engineering need.
- Alternatives considered.
- Privacy and security consequences.
- Cost and operational consequences.
- Conditions that would cause us to revisit it.
