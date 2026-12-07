# Contributing to FOOD-PARTY

FOOD-PARTY is a long-term product project. We prefer small, reviewable increments over rushed rewrites.

## 1. Before starting work

1. Read the product brief, MVP specification, safety principles, and relevant architecture decisions.
2. Check existing GitHub Issues and pull requests before opening duplicates.
3. Define the user problem and acceptance criteria before implementing a feature.
4. For a significant technical choice, record the alternatives and trade-offs in the decision log.

## 2. Branching policy

Create a new branch for each milestone or coherent feature, based on the latest main branch.

Suggested names:
- foundation/short-description
- feature/short-description
- fix/short-description
- docs/short-description
- test/short-description

Do not develop unrelated features on one long-lived branch. Do not commit directly to main during normal feature development.

## 3. Commit messages

Use clear, focused messages:
- docs: define product vision
- feat: add activity preferences
- fix: prevent duplicate match requests
- test: cover meeting cancellation
- refactor: isolate map provider

A commit should represent one coherent change. If a milestone contains multiple independent changes, use multiple commits on that milestone branch.

## 4. Pull request process

Each completed branch should be reviewed before merging into main.

A pull request should explain:
- The user problem being solved.
- What changed.
- How it was tested.
- Screenshots or recordings for interface changes.
- Any privacy, safety, data-model, or operational implications.
- Known limitations and follow-up work.

Do not merge a feature merely because it compiles or looks correct.

## 5. Definition of done

A feature is complete only when it:
- Meets its acceptance criteria.
- Handles loading, empty, offline, error, cancellation, and retry states where relevant.
- Enforces permissions on the server, not only in the client.
- Respects location privacy and user boundaries.
- Includes appropriate automated tests.
- Has updated documentation where behaviour or architecture changed.

## 6. Security and privacy rules

- Never commit passwords, API keys, access tokens, signing keys, or private credentials.
- Never commit real user profiles, identity documents, exact location histories, or private safety reports.
- Use synthetic data for development and tests.
- Never expose another user's raw coordinates to the client.
- Do not weaken access controls to make a demo easier.
- Treat safety-critical changes as requiring explicit tests and review.

## 7. Working together

Keep decisions in the repository so development can continue across sessions. Discuss significant product changes before implementing them. Update the roadmap when new evidence changes priorities.
