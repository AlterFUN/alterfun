# AlterFUN Frontend

Frontend application for AlterFUN, a quest and merchandise platform that connects fans with creators.

## What This App Does

- Displays creators, quests, and merchandise from Strapi CMS.
- Handles login/session flow with Privy + NextAuth.
- Lets users bookmark quests/merchandise and submit quest proofs.
- Supports purchase flow for merchandise and user profile features.

## Tech Stack

- Next.js 16 (App Router)
- React 19 + TypeScript
- Tailwind CSS 4
- NextAuth (v5 beta) for session handling
- Privy for authentication and wallet onboarding
- Strapi as CMS/backend data source
- Solana libraries for wallet/blockchain integration

## Prerequisites

- Node.js 20+
- Yarn 1.x (recommended, project is pinned to Yarn in package metadata)

## Quick Start

1. Install dependencies:

```bash
yarn install
```

2. Create local environment file:

```bash
cp .env.example .env
```

3. Fill required values in .env (see Environment Variables section).

4. Start development server:

```bash
yarn dev
```

5. Open http://localhost:3000

## Environment Variables

Source template: .env.example

### Authentication

- PRIVY_APP_SECRET: Privy server secret key.
- NEXT_PUBLIC_PRIVY_APP_ID: Privy app ID used in client.
- NEXT_PUBLIC_PRIVY_CLIENT_ID: Privy client ID (primary name in env template).
- PRIVY_CLIENT_ID: currently referenced by provider code; set this equal to NEXT_PUBLIC_PRIVY_CLIENT_ID unless code is updated.
- AUTH_SECRET: NextAuth secret.
- AUTH_URL: App auth base URL (local/dev deployment URL).
- NEXTAUTH_URL: URL used by NextAuth callback logic.
- NEXT_PUBLIC_ROOT_DOMAIN: Root domain for frontend.

### Strapi

- STRAPI_URL: Strapi API base URL, include /api.
	- Example: https://your-strapi-domain.com/api
- NEXT_PUBLIC_STRAPI_URL: Strapi public base URL without /api (used for media/image URLs).
	- Example: https://your-strapi-domain.com
- STRAPI_API_TOKEN: Strapi API token with required read/write permissions.

### RPC

- NEXT_PUBLIC_HELIUS_API_KEY: Helius RPC endpoint.
- NEXT_PUBLIC_HELIUS_WSS_API_KEY: Helius websocket endpoint.

## Available Scripts

- yarn dev: run local dev server.
- yarn dev-turbo: run dev server with Turbopack.
- yarn build: production build.
- yarn start: run production server.
- yarn lint: run ESLint.

## Project Structure

Core directories:

- app: Next.js routes and API route handlers.
	- app/api: server routes for bookmarks, creator applications, orders, quest submissions, users.
- components: UI and feature components (atoms, sections, templates).
- lib: shared services, including Strapi fetch layer.
- providers: top-level providers (session, auth, wallet, toast).
- server/auth: NextAuth configuration and exported auth helpers.
- types: shared TypeScript models for Strapi and app data.
- utils: helper utilities and validation schemas.
- data: static/dummy data used by UI sections.

## Data Flow Overview

1. Server components and route handlers call lib/strapi.ts.
2. lib/strapi.ts uses STRAPI_URL for API requests and STRAPI_API_TOKEN for authorization.
3. Media URLs are resolved from NEXT_PUBLIC_STRAPI_URL (or STRAPI_URL fallback with /api removed).
4. Auth session is provided globally through providers/account-provider.tsx and server/auth.

## Development Notes

- Keep Strapi URL split consistent:
	- STRAPI_URL includes /api
	- NEXT_PUBLIC_STRAPI_URL does not include /api
- In development, Next.js image optimization is disabled (see next.config.ts) to avoid localhost private IP image proxy issues.
- Most user-specific APIs in lib/strapi.ts are fetched with no-cache behavior for freshness.

## Common Tasks

### Add a new page route

1. Create a folder in app.
2. Add page.tsx.
3. Reuse existing section components from components where possible.

### Add a new Strapi-backed feature

1. Add/extend typed models in types.
2. Add fetch function in lib/strapi.ts.
3. Use the new fetcher in server component or route handler.
4. If needed, add API handler under app/api.

### Add a protected action

1. Implement action in app/api.
2. Validate session with auth() from server/auth.
3. Call Strapi with server-side token only.

## Troubleshooting

- Images not loading:
	- Verify NEXT_PUBLIC_STRAPI_URL points to the Strapi root domain (without /api).
	- Verify remote image domain exists in next.config.ts for production.
- 401/403 from Strapi:
	- Check STRAPI_API_TOKEN permissions.
	- Confirm STRAPI_URL is correct and reachable.
- Auth callback issues:
	- Ensure NEXTAUTH_URL and AUTH_URL match the current environment URL.

## Additional Internal Docs

- documentation.md: higher-level product and architecture notes.
