---
name: project-form-errors-banner-only
description: "Forms show one top-of-form error banner by design; per-field error wiring was deliberately deferred"
metadata:
  type: project
---

Every form reports errors through one top-of-form `role="alert"` banner, and focus moves to it
on submit. Fields carry no `aria-invalid` and are not linked to the error.

**Why:** deliberate (2026-08 UI audit, finding #3). Doing it properly needs one shared field
component with error slots, so do not wire it into a single form.
