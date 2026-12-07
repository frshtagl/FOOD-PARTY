# FOOD-PARTY — MVP Specification

**Status:** Draft for validation  
**Product shape:** Map-first, one-to-one mobile experience  
**Initial market:** Pakistan  
**Release principle:** A small, public-place-only pilot before broad availability.

## 1. MVP objective

Test whether adults can comfortably arrange a short, mutually agreed meeting with one other person for a quiet or low-pressure shared activity, while protecting location privacy and providing practical safety controls.

## 2. Primary user journey

### A. Onboarding
- Explain the product as companionship, not a dating promise or safety guarantee.
- The initial pilot is intended for adults aged 18 and over, subject to local legal review.
- Create an account and verify control of an email address or phone number.
- Present community rules, privacy information, location permissions, and reporting options.
- Collect only profile information necessary for the service.

### B. Profile and preferences
- Chosen display name.
- Optional profile photo.
- Account verification status displayed separately from profile photos.
- Activity interests.
- Interaction preference: Quiet / A little conversation / Open to talking.
- Preferred meeting duration.
- Approximate travel distance.
- Optional practical or accessibility preferences.
- Clear meeting boundaries.

Do not request sensitive personal information without a documented, lawful, necessary purpose.

### C. Map-first discovery
- The map is the first main experience after onboarding.
- Map markers represent public venues or sufficiently aggregated availability areas, not individual people.
- No exact live user pins or raw user coordinates are returned to the client.
- Availability is shown only when privacy thresholds prevent identification of a single person.
- Users can browse a list of public venues if map access is unavailable or denied.
- Location permission is requested only when the user chooses nearby discovery; a manual area or venue selection should remain possible.

### D. Availability
- A user chooses an activity, time window, duration, interaction preference, and approximate discovery radius.
- Availability is opt-in, temporary, and automatically expires.
- The user can pause or remove availability at any time.
- Background location tracking is not required for the MVP.

### E. One-to-one request
A request should contain:
- Activity.
- Proposed public venue.
- Time or time window.
- Expected duration.
- Interaction preference.
- Cost expectation where relevant (for example, each person pays their own way or an agreed split).
- Optional short logistical note.

The recipient can accept, decline, or let the request expire. No personal coordinates are disclosed.

### F. Mutual confirmation
- Both users must accept the same final meeting details.
- Any change to venue, time, activity, or interaction preference requires renewed acceptance from both people.
- The public venue and agreed meeting details become visible to both participants after confirmation.
- A request cannot be converted into a confirmed meeting by client-side state changes.

### G. Meeting coordination
- Provide limited logistical actions such as “I'm here”, “Running late”, and “Cancel”.
- Provide optional check-in and an end-meeting action.
- Either person can cancel or leave at any time.
- The app must not require continuous GPS tracking.
- A match does not require users to exchange phone numbers or continue contact afterward.

### H. Post-meeting feedback
- Ask privately whether the meeting happened.
- Collect structured feedback about punctuality, respect, comfort, and whether the agreed interaction preference was respected.
- Do not display public star scores or popularity rankings.
- A rating is optional and is not required to continue using the app.
- Provide report and block actions from the meeting and profile surfaces.

## 3. Functional requirements and acceptance criteria

| ID | Requirement | Acceptance condition |
|---|---|---|
| MVP-01 | Account access | Users can register, verify account control, sign in, sign out, and recover access. |
| MVP-02 | Adult pilot | Age eligibility is confirmed and the policy receives local legal review before launch. |
| MVP-03 | Preferences | Users can set activity, interaction style, duration, and practical preferences. |
| MVP-04 | Map-first screen | The map is the first main discovery surface. |
| MVP-05 | Location privacy | No exact live user pins or other users' raw coordinates are exposed. |
| MVP-06 | Availability | Availability can be started, paused, removed, and automatically expired. |
| MVP-07 | One-to-one requests | A request targets one recipient and can be accepted, declined, or expired. |
| MVP-08 | Mutual confirmation | Both users accept identical final meeting details before confirmation. |
| MVP-09 | Public venue restriction | MVP meetings are restricted to approved public venues and public spaces. |
| MVP-10 | Cost clarity | Meal-related cost expectations are visible and accepted before confirmation. |
| MVP-11 | Coordination | Users can send limited logistical updates without open-ended chat. |
| MVP-12 | Exit and cancellation | Either participant can cancel or end a meeting without giving a reason. |
| MVP-13 | Safety actions | Blocking and reporting are accessible from key screens. |
| MVP-14 | Private feedback | Optional structured post-meeting feedback is private. |
| MVP-15 | Data controls | Users can manage permissions and request account/data deletion. |

## 4. Important edge cases

- A request is ignored or expires.
- A user receives multiple requests while already committed to a meeting.
- One person cancels after acceptance.
- A person does not arrive.
- A venue is closed, inaccessible, or unsuitable.
- One participant changes their interaction preference.
- A user blocks another participant.
- A user reports harassment or feels unsafe.
- Location permission is denied, unavailable, or revoked.
- Network access is lost during a meeting.
- A user tries to enter a private home as a meeting venue.
- A user repeatedly sends unwanted requests.
- Two users attempt conflicting meeting-state changes at the same time.

The product must fail safely: no location disclosure or meeting confirmation should depend on an ambiguous or partial state.

## 5. Non-functional requirements

- Secure authentication and server-side authorization.
- Row-level access controls for user-owned data.
- Encrypted network connections.
- Minimal collection and retention of location data.
- Rate limits and abuse detection for requests and account recovery.
- Accessible typography, contrast, labels, and touch targets.
- Clear loading, offline, error, cancellation, and retry states.
- Automated tests for matching, permissions, and safety-critical flows.
- No production secrets or personal data committed to Git.

## 6. Explicitly deferred

- Private-home meetings.
- Payments, subscriptions, and restaurant booking integrations.
- Public ratings and reputation leaderboards.
- Open-ended chat, media sharing, and social feeds.
- Minors and family accounts.
- Cross-country expansion before the Pakistan pilot has been evaluated.
