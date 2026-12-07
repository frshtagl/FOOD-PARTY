# FOOD-PARTY — Map-First UX Specification

**Status:** Design proposal for the first interactive prototype  
**Product decisions:** Map first · One-to-one · Pakistan pilot  
**Scope:** Discovery, request, mutual acceptance, and meeting lifecycle

## 1. UX objective

Make it possible for an adult to find one other person for a meal, chai, or coffee without the pressure of a social feed, dating interface, or compulsory conversation.

The map is the first main screen. It should help users choose a suitable public place and start a private matching request. It must not turn into a live map of identifiable strangers.

## 2. Core design principle: map places, not people

The map should show public venues and, only if privacy safeguards allow, aggregated companionship opportunities.

It must not show:
- Exact live pins for individual users.
- A profile's home or work location.
- A single-person availability marker that reveals someone is present at a specific place or time.
- A route or movement trail for another user.
- Counts or filters that allow repeated searches to infer an individual's presence.

The initial prototype should use clearly labelled synthetic venue data. Production availability indicators require a separate privacy threat model, aggregation policy, and anti-enumeration tests.

**User-facing explanation:** "Explore places nearby. We'll look for one compatible person without showing anyone's live location."

## 3. Primary navigation

Keep the first release focused. Suggested bottom navigation:
- **Map** — primary discovery surface.
- **Requests** — pending, accepted, and expired requests.
- **Activity** — current or upcoming confirmed meeting.
- **Profile** — preferences, privacy, safety, and account settings.

Do not add a social feed, follower list, public activity wall, or open-ended chat in the first prototype.

## 4. Screen specifications

### Screen 0 — Welcome and onboarding

Purpose: explain the concept before asking for permissions.

Content:
- FOOD-PARTY wordmark and short product statement.
- "Find one person to share a meal or a quiet moment."
- Explain that conversation is optional and meeting details require mutual acceptance.
- Adult eligibility confirmation for the intended pilot, subject to local legal review.
- Community boundaries and public-place-only MVP policy.
- Sign up / sign in.

Location permission must not be requested on the welcome screen. Ask only when the user chooses nearby discovery and explain the purpose.

### Screen 1 — Map (home)

This is the first main screen after onboarding.

Layout:
- Map occupies most of the screen.
- Top area: selected area/city and a manual location selector.
- Compact activity filter: Meal, Chai/Coffee.
- Interaction preference chip: Quiet, A little conversation, Open to talking.
- Time and duration controls in a bottom sheet.
- Public venue markers with clear category icons.
- Bottom venue preview card when a venue is selected.
- Primary action: **Find one person**.

Map rules:
- Venue markers are public places, not people.
- Do not render exact user pins.
- Do not display "one person here" or similar single-person counts.
- Aggregated activity indicators are disabled until a privacy threshold is defined and tested.
- The map must have a list alternative for accessibility and users who prefer it.
- A manual area/venue selector must work when location permission is denied.

Suggested empty-state copy:
"No matching opportunities are visible yet. Choose a place and time, or widen your search."

Never invent live availability or imply a person is waiting when no matching session exists.

### Screen 2 — Activity and meeting preferences

Purpose: let the user describe the experience they want.

Initial activity options:
- Meal
- Chai / coffee

Later activities such as quiet study, reading, and public walks remain planned extensions, not required first-release choices.

Fields:
- Activity.
- Preferred time or time window.
- Duration.
- Interaction preference.
- Search radius or selected area.
- Public venue or venue category.
- Cost expectation for a meal.

Interaction preference:
- **Quiet:** a greeting is optional; conversation is not expected.
- **A little conversation:** brief conversation is welcome, but not required.
- **Open to talking:** conversation is welcome if both people want it.

The user must confirm their selected preference before submitting a request. The preference must be shown to the other person before acceptance.

Cost options should be explicit and neutral, for example:
- Each person pays their own share.
- Agree on another arrangement before confirming.

Do not assume one participant will pay for the other.

### Screen 3 — Matching in progress

Purpose: communicate that the app is searching without creating false urgency.

Display:
- Selected activity, area, time, duration, and interaction preference.
- A calm matching state.
- Cancel search action.
- A clear indication that the user is not publicly visible as a live map pin.

Do not show a fake radar of individual people or fabricated nearby-user counts.

If no match is found:
"We haven't found a compatible person yet. You can keep looking, change the time, or stop here."

Availability and requests must expire predictably. Never leave a user unknowingly discoverable.

### Screen 4 — Match proposal

Purpose: allow both people to assess whether the proposed experience suits them.

Show only information needed for a safe, informed decision:
- Chosen display name.
- Profile details the user intentionally made visible.
- Account verification status with a precise explanation of what was checked.
- Activity, proposed venue, time, duration, cost expectation.
- Interaction preference.
- Block and report access.

Do not show exact distance from a person's current location, their live coordinates, or their routine locations.

A verification indicator is not a safety guarantee.

Actions:
- Accept proposed details.
- Decline.
- Let the request expire.

### Screen 5 — Mutual confirmation

A meeting becomes confirmed only when both participants accept the same:
- Public venue.
- Time.
- Activity.
- Duration.
- Interaction preference.
- Cost expectation.

If any of these details changes, request renewed acceptance from both participants.

Reveal the agreed public venue details only after mutual confirmation. No private address or exact personal location is shared.

### Screen 6 — Meeting coordination

Keep communication minimal and logistical.

Suggested quick actions:
- "I'm here."
- "Running a little late."
- "I need to cancel."
- "I'd like to end the meeting."

Do not require open-ended chat, phone-number exchange, or contact sharing.

Check-in is optional. Continuous GPS tracking is not required. Either participant can end the meeting at any time without explaining why.

A safety/report action must remain accessible.

### Screen 7 — Post-meeting feedback

Ask:
- Did the meeting happen?
- Was the other person respectful?
- Was the agreed interaction preference respected?
- Did you feel comfortable?
- Would you voluntarily meet again?

Feedback is private to the trust and moderation process. Do not show public star scores, popularity rankings, or retaliatory review content. Rating is optional.

### Screen 8 — Profile and settings

Include:
- Profile details and visibility.
- Activity preferences.
- Default interaction preference.
- Availability controls.
- Location permission explanation and manual area selection.
- Blocked accounts.
- Report history/support entry point.
- Account deletion and privacy controls.

## 5. Key state and edge-case designs

The prototype must include designs for:
- Location permission not granted.
- Location permission revoked.
- Manual area selection.
- No public venues found.
- No compatible person found.
- Poor or no network connection.
- Request pending, declined, or expired.
- A participant cancels after acceptance.
- Venue becomes unsuitable.
- User blocks another person.
- User submits a safety report.
- A user wants to leave the meeting early.
- A meeting detail changes and needs renewed acceptance.

## 6. Visual direction

Proposed visual character:
- Calm, welcoming, mature, and non-dating.
- Warm neutral backgrounds with a restrained deep-green or teal accent.
- Clear map markers and readable venue cards.
- Rounded but not childish controls.
- Generous spacing and simple typography.
- No hearts, swipe decks, follower counts, or gamified streaks.
- Avoid a surveillance aesthetic: no pulsing human dots, live movement trails, or "people watching you" cues.

This is a design direction, not a final brand system. Colours and typography can be refined after the first prototype review.

## 7. Pakistan pilot considerations

- Keep the first pilot city configurable; it has not yet been selected.
- Validate map and venue coverage in the selected area before choosing a map provider.
- Provide a manual area and venue fallback when GPS or map data is unreliable.
- Design for intermittent mobile connectivity and lower-end Android devices.
- Evaluate English and Urdu language needs with actual pilot users; do not assume a language preference.
- Display cost expectations clearly and avoid surprise payment flows.
- Review age eligibility, venue suitability, privacy, safety operations, and local legal obligations before real-world testing.
- Do not hardcode emergency contacts or imply emergency-response coverage until numbers and operational procedures have been verified for the launch area.

## 8. Prototype acceptance criteria

The first interactive prototype is acceptable when:
- A user can navigate from welcome to the map.
- A user can select a public venue without enabling location permission.
- A user can choose Meal or Chai/Coffee.
- A user can choose Quiet, A little conversation, or Open to talking.
- A user can set time, duration, and cost expectations.
- A user can enter and cancel a simulated matching state.
- A simulated match displays the full proposed meeting details.
- Confirmation requires a simulated mutual acceptance.
- A user can cancel or end a simulated meeting.
- A user can submit private feedback.
- All sample venues and simulated availability are clearly identified as demo data.
- No screen displays another user's exact live location.

## 9. Not part of this prototype

- Production GPS matching.
- Real user accounts or identity verification.
- Real-time map availability.
- Push notifications.
- Payments or restaurant reservations.
- Production moderation or emergency response.
- Private-home meetings.

These require separate implementation, security review, and operational readiness.
