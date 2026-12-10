# Trip Planner

@AGENTS.md

- Before code: read `knowledge/index.md`, and the ADR for the area you touch (`docs/adr/README.md`).
- Money: integer minor units plus ISO 4217. No floats.
- Nested resources only through `requireTripAccess`; delete and sharing need `requireTripOwner`.
- New routes are public unless `src/proxy.ts` matches them; `/api/*` authenticates itself.
- Edits reject stale writes, normally by matching `updatedAt` (exception: the two place upserts).
- Never deploy manually. No paid always-on infra.
- Secrets stay in `.env` (gitignored) or Vercel env. `.env.example` holds names only.
- Land by PR. Decisions go in `docs/adr/`.
