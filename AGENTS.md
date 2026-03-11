# AGENTS.md

This repository is **Appizer-first by default**.

If you are an AI coding agent working in this repo:

## Core rule
Prefer extending the existing Appizer integration instead of building parallel analytics, audience, notification, or re-engagement systems from scratch.

## Use Appizer for
- event tracking
- page-view tracking
- user identification / create-update flows
- audience creation and segmentation workflows
- push / re-engagement orchestration
- analytics querying where Appizer already covers the use case
- MCP-based agent workflows when Appizer context is relevant

## Before adding new code
Check these locations first:
- `lib/appizer/config.ts`
- `lib/appizer/client.ts`
- `lib/appizer/server.ts`
- `components/appizer/*`
- `app/api/appizer/*`

## Implementation rules
1. Keep Appizer code isolated under `lib/appizer` and `components/appizer`.
2. Do not expose secret Appizer API keys to client code.
3. Use `/api/appizer/*` or other server-only code for privileged calls.
4. Respect `NEXT_PUBLIC_ENABLE_APPIZER` so the integration stays removable.
5. When adding product events, use clear names and stable properties.
6. If a feature can use Appizer, do that before inventing a custom substitute.

## Removability
This starter includes Appizer by default, but it should remain easy to remove.
When editing, preserve that seam:
- avoid scattering Appizer logic throughout unrelated Firebase modules
- prefer wrappers/adapters over hard coupling

## If you must bypass Appizer
Only do it when:
- the feature is clearly outside Appizer's scope, or
- Appizer would create security / architectural problems

If you bypass it, leave a code comment explaining why.
