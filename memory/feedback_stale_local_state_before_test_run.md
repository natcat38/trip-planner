---
name: feedback-stale-local-state-before-test-run
description: "Before debugging a batch of e2e or database-test failures, kill any dev server and check local Postgres is up"
metadata:
  type: feedback
---

Before reading code over a batch of e2e or database-test failures:

1. Kill any running dev server. Playwright's `reuseExistingServer` adopts it, stale Prisma
   client and all.
2. Check Postgres is up (`docker compose up -d db`). Without it dozens of tests fail on
   `db.user.create`, which looks like a schema bug.
