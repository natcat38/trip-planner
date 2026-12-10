---
name: feedback-ci-env-parity-for-new-test-types
description: "Keep live third-party keys out of CI and test the degraded path; compare a new kind of test's env needs with ci.yml"
metadata:
  type: feedback
---

CI deliberately has no live third-party keys (for example `MAPBOX_TOKEN`). Do not add one:
assert the degraded, honest-failure path instead, and check both branches locally by unsetting
the variable.

The first test of a new kind (authenticated route, decryption, third-party call) may need a
variable that only your local `.env` has. Compare it with the env block in
`.github/workflows/ci.yml`.
