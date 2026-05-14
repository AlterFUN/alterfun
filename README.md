# AlterFUN Frontend

Web frontend for **AlterFUN** — a Web3 creator–fan platform on Solana where fans complete quests to earn Creator Coins and redeem them for creator merchandise.

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind 4**, **Strapi** (CMS), **Privy** (login + Solana wallet), and **NextAuth 5** (sessions).

## Quick start

```bash
yarn install
cp .env.example .env   # then fill in the values
yarn dev
```

Open <http://localhost:3000>.

Full setup (env vars, Privy/Strapi credentials, troubleshooting) is in [docs/01-getting-started.md](docs/01-getting-started.md).

## Documentation

All developer documentation lives in [docs/](docs/). Start here:

- [docs/README.md](docs/README.md) — index and suggested reading order.
- [docs/01-getting-started.md](docs/01-getting-started.md) — install, env vars, scripts.
- [docs/03-project-structure.md](docs/03-project-structure.md) — what every folder is for.
- [docs/06-auth-flow.md](docs/06-auth-flow.md) — how login (Privy + NextAuth) works.
- [docs/05-data-layer.md](docs/05-data-layer.md) — how we fetch from Strapi.
- [docs/10-common-tasks.md](docs/10-common-tasks.md) — "How do I add X?" recipes.
- [docs/11-gotchas-and-troubleshooting.md](docs/11-gotchas-and-troubleshooting.md) — when something breaks.

## Available scripts

| Command | Purpose |
|---|---|
| `yarn dev` | Start dev server (port 3000). |
| `yarn dev-turbo` | Dev server with Turbopack (faster rebuilds). |
| `yarn build` | Production build. |
| `yarn start` | Run the production build. |
| `yarn lint` | Run ESLint. 