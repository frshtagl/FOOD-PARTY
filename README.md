# FOOD-PARTY

**Together, without having to talk.**

FOOD-PARTY is a map-first companionship app concept for adults who sometimes want to share a meal, coffee, study session, walk, or quiet moment with one other person nearby — without the pressure of conventional social networking.

The goal is simple: make it easier to find mutually agreed company, while respecting silence, personal boundaries, privacy, and the freedom to leave.

## Confirmed product direction

| Decision | Direction |
|---|---|
| Product name | FOOD-PARTY |
| First experience | Map-first discovery |
| Matching | One-to-one |
| Initial pilot | Pakistan |
| Core experience | Quiet, low-pressure companionship |
| Initial meeting locations | Public venues and public spaces |
| Target platforms | Android and iOS |

## What makes FOOD-PARTY different?

- **Presence, not performance:** conversation is optional.
- **Map first:** discover public places and privacy-protected companionship opportunities nearby.
- **One-to-one:** the first release focuses on two people sharing one experience.
- **Mutual consent:** both people must accept the same meeting details.
- **Easy exits:** either person can decline, cancel, or leave without explaining why.
- **Privacy by default:** the map never exposes another person's exact live location.
- **No dating assumption:** the product is not designed around romantic matching, follower counts, or engagement streaks.

## Initial MVP boundary

The first MVP is limited to adult users and public meeting locations. Private-home meetings, exact live user pins, public popularity scores, and open-ended social feeds are out of scope. The adult-only pilot and operating model require local legal and safety review before real-world launch.

## Project status

**Current stage: product foundation.** The repository is being developed incrementally. The first milestone documents the product, MVP, safety principles, roadmap, and provisional technical architecture. A documented feature is not considered implemented until working code and relevant tests exist.

## Mobile prototype

The first Expo / React Native prototype is in [apps/mobile](apps/mobile/README.md). It currently uses clearly labelled demo venues and simulated matching; it is not connected to real users or a backend.

## Documentation

- [Product brief](docs/PRODUCT_BRIEF.md)
- [MVP specification](docs/MVP_SPEC.md)
- [Safety and privacy principles](docs/SAFETY_AND_PRIVACY.md)
- [Development roadmap](docs/ROADMAP.md)
- [Technical architecture proposal](docs/TECHNICAL_ARCHITECTURE.md)
- [Product decisions](docs/DECISIONS.md)
- [Competitive landscape](docs/COMPETITIVE_LANDSCAPE.md)
- [Map-first UX specification](docs/UX_SPEC.md)
- [Contribution guide](CONTRIBUTING.md)

## Development approach

Work is organised into small milestones. Each milestone gets a new branch from the latest main branch, focused commits, review, and testing. Changes are merged only after review and acceptance checks.

See CONTRIBUTING.md before contributing.

## Important

FOOD-PARTY can reduce some risks through product design, but no app, identity check, rating, or check-in can guarantee a person's safety. Safety, moderation, privacy, and local legal readiness are release requirements — not optional future enhancements.
