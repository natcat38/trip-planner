---
type: Integration
title: Auth & authorization
description: Auth.js OAuth for identity plus requireTripAccess/requireTripOwner, the rules that gate every nested resource.
resource: ../../docs/Trip_Planner_Tech_Scope.md
tags: [integration, auth, security]
timestamp: 2026-12-10T00:00:00Z
---

# Schema

- **Identity** — Auth.js with Google and GitHub OAuth + the Prisma adapter, so there is no
  password handling; sessions live in the DB.
- **Route protection** — `src/proxy.ts` redirects signed-out requests for `/trips` and
  `/settings`. A route it does not match is public. `/api/*` is outside it and authenticates
  itself.
- **Authorization** — `requireTripAccess(tripId)` admits the owner or an accepted
  [Collaborator](/domain/sharing.md) and gates every read and edit. `requireTripOwner(tripId)`
  admits the owner only: deleting the trip and managing its sharing.
- **Without a session** — `/api/extension/*` resolves a bearer token with
  `identifyByExtensionToken`, then checks the trip with `requireTripAccessForUser`.

⚠️ Nested resources (Day / Activity / Expense) are **always** reached through a trip gate, never
queried by their own id alone. This is what prevents the classic IDOR vulnerability.

# Citations

[Tech Scope §2.2](../../docs/Trip_Planner_Tech_Scope.md),
[ADR-0017](../../docs/adr/0017-browser-extension-token-auth.md).
