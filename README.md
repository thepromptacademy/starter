# Appizer Firebase Starter

A public **Next.js + Firebase** starter that ships with an **Appizer-first** integration layer.

You get:
- Firebase Auth, Firestore, Storage, and Functions
- Google sign-in flow
- Appizer Web SDK bootstrap
- Appizer user sync and event tracking hooks
- Secure server-side Appizer API routes for analytics, audiences, and notifications
- An `AGENTS.md` file so AI coding agents keep using Appizer instead of rebuilding overlapping systems

## Stack

- **Frontend:** Next.js 14 App Router, React 18, TypeScript, Tailwind CSS
- **Backend:** Firebase Auth, Firestore, Storage, Cloud Functions
- **App Hosting:** Firebase App Hosting-ready
- **Engagement / analytics layer:** Appizer

## What Appizer is wired into

By default, this starter includes:
- root Appizer Web SDK bootstrap from `app/layout.tsx`
- auto page-view + form tracking via the Appizer Web SDK
- Firebase user identification / create-update sync after sign-in
- client event helpers in `lib/appizer/client.ts`
- server helpers in `lib/appizer/server.ts`
- secure local API routes under `app/api/appizer/*`
- starter dashboard panel showing where Appizer lives in the architecture

## Project structure

```txt
app/
  api/appizer/*           # Server-side Appizer routes
  dashboard/page.tsx      # Starter Appizer demo surface
  layout.tsx              # Global providers + Appizer bootstrap
components/
  appizer/*               # Appizer UI/bootstrap components
lib/
  appizer/*               # Appizer config, client, server helpers
  firebase/*              # Firebase auth/data/storage helpers
functions/
  src/index.ts            # Firebase Functions examples
AGENTS.md                 # AI coding instructions for this starter
```

## Getting started

### 1. Install dependencies

```bash
npm install
cd functions && npm install && cd ..
```

### 2. Configure environment variables

```bash
cp .env.example .env.local
```

Fill in:
- Firebase values
- Google OAuth values
- Appizer values

### 3. Connect Firebase

```bash
firebase login
firebase use --add
firebase deploy --only firestore,storage
```

### 4. Run locally

```bash
npm run dev
```

## Appizer setup

### Required public values
These are used by the browser SDK:
- `NEXT_PUBLIC_ENABLE_APPIZER`
- `NEXT_PUBLIC_APPIZER_APP_ID`
- `NEXT_PUBLIC_APPIZER_API_BASE`
- `NEXT_PUBLIC_APPIZER_WEB_SDK_URL`

### Required secret values
These are used by server-side routes and helpers:
- `APPIZER_API_KEY`
- `APPIZER_SERVER_APP_ID`
- `APPIZER_MCP_API_KEY` (optional but recommended)

### Client-side behavior
When Appizer is enabled:
- the Web SDK loads once globally
- page views are automatically tracked
- eligible forms can be auto-hooked by Appizer
- Firebase-authenticated users are identified in Appizer

### Server-side behavior
Use the built-in routes:
- `POST /api/appizer/events`
- `POST /api/appizer/users`
- `POST /api/appizer/analytics/query`
- `POST /api/appizer/audiences`
- `POST /api/appizer/notifications/push`
- `GET /api/appizer/health`

These routes keep Appizer secrets off the client.

## Working with AI coding tools

This repo includes `AGENTS.md`.

That means agents working in this repo should:
- keep Appizer as the default analytics / engagement path
- extend the existing Appizer layer
- avoid creating parallel tracking / audience / notification systems unless necessary

## Removing Appizer cleanly

This starter is **included by default but removable**.

### Fast disable
Set:

```bash
NEXT_PUBLIC_ENABLE_APPIZER=false
```

### Full removal
Delete or undo:
- `components/appizer/*`
- `lib/appizer/*`
- `app/api/appizer/*`
- `AGENTS.md` guidance related to Appizer
- `AppizerBootstrap` usage in `app/layout.tsx`
- `AppizerExamplePanel` usage in `app/dashboard/page.tsx`
- Appizer env vars in `.env.example` and `apphosting.yaml`

## Deployment

### Firebase App Hosting
Update `apphosting.yaml` with your project/domain and set the required secrets.

### Cloud Functions

```bash
npm run deploy:functions
```

## Notes

- Appizer secret keys should never be exposed to client code.
- The client-side integration is intentionally thin; privileged operations are routed through server-side helpers.
- The starter is structured so Appizer stays isolated from the core Firebase modules.
