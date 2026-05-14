# AlterFUN Frontend — Developer Documentation

AlterFUN is a Web3 creator–fan platform on Solana. Fans complete **quests** to earn coins from their favourite creators, then redeem those coins for **merchandise**. This repository is the customer-facing web frontend.

These docs are written for a developer who has just been added to the project. The goal is that, after ~30 minutes of reading, you can:

1. Run the project locally.
2. Find any feature or file without asking around.
3. Understand how login and data fetching work end-to-end.
4. Add a new page, component, or API route by copying an existing pattern.

## Suggested reading order

| When to read | Doc | What it covers |
|---|---|---|
| **Day 1 — must read** | [01-getting-started.md](01-getting-started.md) | Installing, environment variables, running the dev server. |
| **Day 1 — must read** | [03-project-structure.md](03-project-structure.md) | What every top-level folder is for. |
| **Day 1 — must read** | [06-auth-flow.md](06-auth-flow.md) | How login works (Privy + NextAuth). |
| **Day 1 — must read** | [05-data-layer.md](05-data-layer.md) | How we fetch data from the Strapi CMS. |
| Day 2 | [02-tech-stack.md](02-tech-stack.md) | What every library does, in plain English. |
| Day 2 | [04-routing-and-pages.md](04-routing-and-pages.md) | Every URL the app serves. |
| Day 2 | [07-features.md](07-features.md) | The product features and where their code lives. |
| Day 2 | [08-ui-and-styling.md](08-ui-and-styling.md) | Tailwind, fonts, and the atom/molecule/organism convention. |
| Day 2 | [09-state-and-forms.md](09-state-and-forms.md) | How we manage state and validate forms. |
| Reference | [10-common-tasks.md](10-common-tasks.md) | Cookbook: "How do I add X?" |
| Reference | [11-gotchas-and-troubleshooting.md](11-gotchas-and-troubleshooting.md) | Things that have bitten people before. |
| Reference | [12-glossary.md](12-glossary.md) | Plain-English definitions of domain terms. |

If you only have 10 minutes, read [01-getting-started.md](01-getting-started.md) and [03-project-structure.md](03-project-structure.md), then come back to the rest as you need it.

## How to use these docs

- Every code reference is a clickable file path so you can jump straight to the source.
- When a doc says "see X", click the link. Don't try to memorise.
- Found something wrong or out of date? Update the doc in the same PR as your code change.

## Where this fits in the wider system

```
┌────────────────────┐       ┌─────────────────────┐       ┌─────────────────────┐
│  Browser           │ <───> │  This repo          │ <───> │  Strapi CMS         │
│  (React, client)   │       │  (Next.js server)   │       │  (content + DB)     │
└────────────────────┘       └─────────────────────┘       └─────────────────────┘
                                       │
                                       └──> Privy (login + Solana wallet)
                                       └──> NextAuth (session cookie)
                                       └──> Solana RPC (Helius)
```

This repo is **only the frontend**. Content (creators, quests, merch) lives in Strapi, which is a separate project. Login is handled by Privy. We never store passwords.
