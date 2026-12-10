---
name: feedback-upsert-create-update-payload-divergence
description: "An upsert's create and update payloads need separate review: a field defaulted to empty on one path erases data on the other"
metadata:
  type: feedback
---

Write the `create` and `update` payloads of an upsert separately. For each field a caller may
send empty, ask whether the update must keep the stored value, and if so leave the field out.

**Why:** the browser extension reused one payload, so saving a page again silently erased notes
typed in the app (see `src/server/extensionApi.ts`).
