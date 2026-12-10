---
name: feedback-measure-dont-assume-api-behavior
description: "When a security or correctness control depends on how a browser or platform API behaves in an edge case, measure what it returns before trusting the obvious check"
metadata:
  type: feedback
---

When a control's correctness hinges on a browser or platform API's return value in an edge case
(a redirect, a race, a partial failure), log the actual value for that case before shipping, and
leave a test that fails if the check stops firing.

**Why:** a wrong assumption here has no symptom. A service worker that detected sign-out by
`response.redirected` compiled, ran and did nothing, because navigation requests return an opaque
redirect (ADR-0015 §5).
