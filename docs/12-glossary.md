# 12 — Glossary

Plain-English definitions for the domain terms you'll see in code, designs, and tickets.

## Product / domain

**AlterFUN** — the product. A platform where fans support digital creators by completing quests in exchange for Creator Coins, which can be redeemed for merchandise.

**Creator** — a content producer on the platform (VTuber, streamer, artist). Has a profile, characters, chapters, quests, and merchandise. Approved through the "Join as creator" application form.

**Fan / user** — anyone who signs up and completes quests. Internally the Strapi collection is called `registered-users`.

**Character** — a persona / avatar belonging to a creator. A creator can have multiple characters (think: alternate costumes or branded personas). Has an image and short description.

**Chapter** — a narrative arc or campaign for a creator. Groups quests together thematically.

**Quest** — a task fans complete (e.g. "post fan-art with #hashtag"). Fans submit proof to earn coins. Quests have a deadline and reward amount.

**Quest submission** — a fan's proof that they completed a quest. Includes a file or link and waits for approval. Approved submissions credit the fan's coin balance.

**Merchandise / merch** — physical or digital items a fan can redeem with Creator Coins. Has size variants, stock, and a price (in coins).

**Order** — a record of a merch purchase. Stored as an "order item" in Strapi.

**Bookmark** — a fan-saved quest. Stored in the `bookmarks` Strapi collection.

**Wishlist** — same idea as a bookmark, but for merchandise. Separate collection (`merchandise-wishlists`) to keep things clean.

**Coin balance** — how many of a specific creator's coins a fan owns. One row per (user, creator) pair.

**Creator Coin** — a per-creator currency. Coins for creator A are not interchangeable with coins for creator B. Each creator has their own coin economy.

## Auth & accounts

**Privy** — third-party service that handles login UI and embedded Solana wallets. Configured in [providers/account-provider.tsx](../providers/account-provider.tsx).

**Privy DID** — a user's unique ID from Privy (looks like `did:privy:abc123...`). Stored in NextAuth session as `session.user.did`. The primary key for finding a user in Strapi.

**NextAuth** — library that issues session cookies. Configured in [server/auth/config.ts](../server/auth/config.ts). We use NextAuth 5 (currently beta) with a `Credentials` provider that just trusts what Privy gives us.

**Session** — the logged-in state. Stored as an httpOnly cookie. Read via `auth()` server-side or `useAccount()` client-side.

**Registered user** — the Strapi row representing a fan. Created idempotently the first time someone logs in (see [app/api/users/create/route.ts](../app/api/users/create/route.ts)).

## Blockchain (Solana)

**Solana** — the blockchain we use. Fast, cheap, popular for consumer apps.

**Wallet** — a Solana account that can hold tokens. Each user gets an "embedded wallet" managed by Privy — they don't have to install MetaMask or similar.

**RPC** — short for "Remote Procedure Call". The endpoint we use to read/write the blockchain. We use Helius (a paid Solana RPC provider) — see `NEXT_PUBLIC_HELIUS_API_KEY`.

**Solana mainnet / devnet** — the real network vs. a free test network. The app is configured for both in [providers/account-provider.tsx](../providers/account-provider.tsx).

## Tech

**Strapi** — a headless CMS. Stores all the content (creators, quests, merch, bookmarks, orders, users). Has an admin UI for non-developers and a REST API for us.

**Headless CMS** — a CMS that gives you data via an API but doesn't render any pages itself. The frontend (this repo) is responsible for the UI.

**Server component** — a React component that runs only on the server. Can `await` data directly. Default in Next.js App Router. No `'use client'` directive.

**Client component** — a React component that ships JS to the browser. Has interactivity (`useState`, event handlers). Marked with `'use client'` at the top of the file.

**Route handler** — a file at `app/api/.../route.ts` that exports `GET`, `POST`, etc. functions. The App-Router equivalent of an Express endpoint.

**App Router** — Next.js's newer routing system (the `app/` folder). Replaces the older `pages/` system.

**Populate** — a Strapi REST query parameter telling Strapi to include related entities in the response. Without populate, relations come back empty.

**JWT** — JSON Web Token. The format NextAuth uses to encode the session. Stored in a cookie; verified on every server-side `auth()` call.

**Privy embedded wallet** — a Solana wallet that Privy creates and manages on the user's behalf. The user never sees private keys.
