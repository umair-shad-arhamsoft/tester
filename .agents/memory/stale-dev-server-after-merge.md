---
name: Stale dev server after task merges
description: Why a form/route can fail validation in dev even though shared/schema.ts is correct — the long-running dev server runs pre-merge code until restarted.
---

# Stale dev server after task merges

When a Project Task merges a change to `shared/schema.ts` (or other server-loaded
modules), the post-merge setup runs `db:push` but does **not** restart the
"Start application" workflow. The long-running `tsx server/index.ts` process keeps
executing the **pre-merge** compiled schema/routes.

**Symptom seen:** Contact form submissions failed with a server 400
`{"errors":{"phone":"Required"}}` even though `contactEnquirySchema.phone` was
already `optionalPhoneSchema` in source. The form "wasn't sending" because the
running server still required phone. Endpoint returned 200 immediately after a
workflow restart — no code change needed.

**Why:** Server-side Zod validation lives in the Node process; merged source on
disk isn't picked up until the process reloads.

**How to apply:** When debugging a route/validation/email failure that contradicts
the current source, first restart the "Start application" workflow and re-test the
endpoint with `curl` before changing any code. Production deploys start a fresh
process, so this staleness is a dev-only artifact.
