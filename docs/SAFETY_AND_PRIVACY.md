# FOOD-PARTY — Safety and Privacy Principles

**Status:** Foundational policy draft. Requires local legal, security, privacy, and operational review before real-world launch.

Safety cannot be guaranteed by an app, a verification badge, a rating, or a check-in. The product must reduce foreseeable risks, make boundaries clear, and provide credible ways to report concerns and seek help.

## 1. Public-first meeting policy

- The MVP supports public, accessible meeting venues and public spaces only.
- Private homes, hotel rooms, vehicles, and isolated/private locations are not supported in the MVP.
- A user must not be able to enter a private address as a meeting venue.
- Reconsidering private-location meetings requires a separate documented risk assessment, local legal review, operational review, and explicit product decision. It is not an automatic roadmap feature.

## 2. Location privacy

- Never show a live, exact user pin to other users.
- Map markers represent public venues or sufficiently aggregated availability areas.
- Use coarse location cells or server-side proximity calculations for discovery.
- Do not expose raw latitude/longitude through public APIs, analytics, logs, or client responses.
- Do not persist precise location history unless a documented and necessary purpose is approved.
- Availability expires automatically; location access is optional and can be revoked.
- Reveal the selected public venue only after both participants accept the meeting.
- Do not reveal home, work, or routine-location patterns.
- Apply minimum aggregation thresholds and abuse controls so map counts cannot be used to identify or track a single person, especially in low-density areas.

## 3. Consent and boundaries

- A match request is not consent to meet; both participants must accept the final details.
- Interaction preferences are explicit: Quiet, A little conversation, or Open to talking.
- Either participant can decline, cancel, block, or leave without providing a reason.
- No one owes conversation, contact details, a second meeting, a rating, or continued contact.
- Do not pressure users to move communication off-platform.
- A user can pause discovery and become unavailable immediately.
- Changes to important meeting details require renewed mutual acceptance.

## 4. Account integrity

- The initial pilot is intended for adults aged 18 and over, subject to local legal review.
- Verify account control and introduce stronger identity checks only after evaluating necessity, privacy, vendor handling, retention, and exclusion risks.
- A verification badge must state exactly what was checked. It must never imply that a person is harmless or that a meeting is guaranteed safe.
- Detect repeated account creation, spam, harassment, and abusive request patterns.
- Provide a clear appeals process for enforcement decisions.

## 5. Meeting safety tools

### Before a meeting
- Show the public venue, time, duration, cost expectation, and agreed interaction preference.
- Allow cancellation and blocking.
- Consider an optional trusted-contact plan that shares only information the user explicitly chooses.

### During a meeting
- Offer optional check-in and end-meeting actions.
- Provide a clear route to report a concern or access appropriate local emergency resources.
- Never imply that the app is an emergency-response service unless a real, staffed response capability exists.
- Do not require continuous GPS tracking for check-in.

### After a meeting
- Ask privately whether the meeting occurred and whether boundaries were respected.
- Provide report, block, and support pathways.
- Preserve relevant evidence only under a documented, access-controlled retention policy.

## 6. Ratings and trust

- Feedback should focus on observable behaviour: punctuality, respect, reliability, and respect for the agreed interaction preference.
- Keep individual feedback private to the trust and moderation process.
- Do not create public popularity rankings or public star scores in the MVP.
- Prevent retaliatory feedback and provide a way to dispute abusive or inaccurate reports.
- A rating is a signal, not proof of safety.

## 7. Reporting and moderation

Before a public pilot, define:
- Report categories and severity levels.
- A staffed or otherwise operationally credible review process.
- Response targets and escalation paths.
- Temporary restrictions during credible risk investigations.
- Evidence access controls and retention periods.
- Appeals and account reinstatement procedures.
- A process for urgent safety concerns and lawful requests.

Do not launch a reporting button that no one is responsible for reviewing.

## 8. Data minimisation

- Collect only what is needed to operate the service.
- Separate identity verification data from public profile data.
- Restrict staff access by role and log sensitive administrative access.
- Define retention and deletion schedules for location, coordination messages, reports, and account records.
- Use redacted logs; never log authentication secrets or precise coordinates.
- Provide understandable privacy notices and account deletion controls.
- Review third-party SDKs and analytics for location leakage.
- Do not sell personal location data.

## 9. Security baseline

- Enforce server-side authorization; never trust client-supplied user IDs or match status.
- Use row-level security for user-owned records.
- Rate-limit requests, reports, and account recovery.
- Validate inputs and protect against injection and enumeration.
- Store secrets in managed environment configuration, never in source control.
- Test block lists, location access, meeting state transitions, and report visibility.
- Maintain a security incident response plan before pilot.

## 10. Pakistan pilot launch gate

Before a real-world pilot, obtain appropriate local legal and privacy review, assess venue and safeguarding risks, define moderation ownership, and document incident response. Review applicable requirements for data protection, online platforms, consumer protection, age eligibility, and emergency communications.

A pilot must not begin while serious safety, privacy, or operational risks remain unresolved.
