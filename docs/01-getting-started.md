# 01 — Getting Started

This guide takes you from a fresh `git clone` to a running dev server.

## Prerequisites

| Tool | Version | Why |
|---|---|---|
| Node.js | 20 or newer | Next.js 16 requires it. Check with `node -v`. |
| Yarn | 1.22.x | Project is pinned to Yarn classic (see `packageManager` in [package.json](../package.json)). Do **not** use npm or pnpm — the lockfile won't be respected. |
| Git | any modern version | To clone. |

If you don't have Yarn 1: `npm install -g yarn`.

## 1. Install dependencies

```bash
git clone <repo-url>
cd frontend
yarn install
```

Expect this to take a couple of minutes the first time. The Solana SDK pulls a lot of packages.

## 2. Set up environment variables

```bash
cp .env.example .env
```

Then open `.env` and fill in each value. There are four groups:

### Privy (login + Solana wallet)

| Variable | Where to get it |
|---|---|
| `PRIVY_APP_SECRET` | Privy dashboard → your app → API keys (server secret). |
| `NEXT_PUBLIC_PRIVY_APP_ID` | Privy dashboard → your app → App ID. |
| `NEXT_PUBLIC_PRIVY_CLIENT_ID` | Privy dashboard → your app → Client ID. |

Ask a teammate for the dev Privy app credentials — don't create your own.

### NextAuth (session)

| Variable | Value |
|---|---|
| `AUTH_SECRET` | Any long random string. Generate with `openssl rand -base64 32`. |
| `AUTH_URL` | `http://localhost:3000` for local dev. |
| `NEXTAUTH_URL` | `http://localhost:3000` for local dev. |
| `NEXT_PUBLIC_ROOT_DOMAIN` | `localhost` for local dev. |

### Strapi (CMS — content & data)

> ⚠️ **The most common newcomer mistake.** `STRAPI_URL` includes `/api`. `NEXT_PUBLIC_STRAPI_URL` does **not**. Get this wrong and either data fetching or image loading will break. See [11-gotchas-and-troubleshooting.md](11-gotchas-and-troubleshooting.md).

| Variable | Example | Note |
|---|---|---|
| `STRAPI_URL` | `https://cms.example.com/api` | Server-only. **Must end with `/api`.** |
| `NEXT_PUBLIC_STRAPI_URL` | `https://cms.example.com` | Public (browser sees it). Used for image URLs. **No `/api`.** |
| `STRAPI_API_TOKEN` | (a long string) | Strapi → Settings → API Tokens. Read + write access. |

### Solana RPC

| Variable | Where to get it |
|---|---|
| `NEXT_PUBLIC_HELIUS_API_KEY` | Helius dashboard. Free tier is fine for dev. |
| `NEXT_PUBLIC_HELIUS_WSS_API_KEY` | Same Helius dashboard. |

## 3. Run the dev server

```bash
yarn dev
```

Open <http://localhost:3000>. You should see the landing page.

> If the dev server crashes with `JavaScript heap out of memory`, see [11-gotchas-and-troubleshooting.md](11-gotchas-and-troubleshooting.md). The `dev` script already caps memory to 1 GB on purpose.

## All available scripts

| Command | What it does |
|---|---|
| `yarn dev` | Start the development server with hot reload (port 3000). |
| `yarn dev-turbo` | Same as `dev` but using Turbopack — faster rebuilds, sometimes flakier. |
| `yarn build` | Production build. Run before deploying. Fails on TypeScript or lint errors. |
| `yarn start` | Run the production build (after `yarn build`). |
| `yarn lint` | Run ESLint. Do this before opening a PR. |

## What to read next

- [03-project-structure.md](03-project-structure.md) — find your way around the folders.
- [06-auth-flow.md](06-auth-flow.md) — how login works.
- If something doesn't work: [11-gotchas-and-troubleshooting.md](11-gotchas-and-troubleshooting.md).
