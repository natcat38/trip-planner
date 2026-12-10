# Japan/Europe Trip Planner — Tech Scope

> The code-level rules behind the app. Product scope: `Trip_Planner_Product_Scope.md`.
> Decisions: `docs/adr/`.
>
> **Stack:** Next.js (App Router) + TypeScript + Tailwind, Prisma + PostgreSQL, Auth.js (Google
> and GitHub), Mapbox. Runs on Vercel + Neon, released by GitHub Actions (ADR-0001, ADR-0002).
>
> The original Phase 1 task plan (Tasks 1-10, on an AWS runtime) was removed once it had shipped
> or been superseded. ADRs that cite a task number mean that version, which is in git history.

## 2. Core logic

### 2.1 Data model

`prisma/schema.prisma` is the model. Two rules it follows:

- Money is stored as integer **minor units** plus an ISO 4217 code, never floats (JPY has 0
  decimals, EUR has 2).
- Every mutable model carries `updatedAt` (ADR-0003).

### 2.2 Authorization

Two gates in `src/server/auth-scope.ts`:

| Gate | Who passes | Used for |
| --- | --- | --- |
| `requireTripAccess(tripId)` | Owner or accepted collaborator | Every read and edit |
| `requireTripOwner(tripId)` | Owner only | Deleting the trip, managing sharing |

Days, activities, expenses and every other nested row are reached through one of them, never by
their own id. The two paths without a session have their own checks: the share link
(`src/server/sharing.ts`) and `/api/extension/*` (`identifyByExtensionToken`, then
`requireTripAccessForUser`).

### 2.3 Budget roll-up and currency

Spend is the sum of costed activities and expenses, each converted to the trip's base currency
**on read**, so a rate change never rewrites a stored cost. A cost with no available rate is left
out of the total and listed with its original amount; it never blocks the page
(`src/lib/budgetSummary.ts`).
