# 05 — Data Layer

Everything content-related (creators, quests, merch, bookmarks, orders) lives in **Strapi**, a separate headless CMS service. This document explains how we read from and write to it.

## The big picture

```
┌──────────────┐   server-side    ┌─────────────────┐    HTTPS    ┌───────────┐
│ Page / Route │ ───────────────▶ │  lib/strapi.ts  │ ──────────▶ │  Strapi   │
│ Handler      │                  │  (fetch wrapper)│             │  CMS      │
└──────────────┘                  └─────────────────┘             └───────────┘
       │                                  │
       │                                  ├─ adds STRAPI_API_TOKEN to Authorization header
       │                                  ├─ builds Strapi query string (populate, filters, sort)
       │                                  └─ returns typed result
       │
       └─ renders HTML, sends to browser
```

**Key idea**: data fetching happens on the **server**. The browser never sees the Strapi token, and we don't ship Strapi calls to the client. The user receives ready-made HTML.

## The one file you need to know: [lib/strapi.ts](../lib/strapi.ts)

This file is the **only** place Strapi URLs and tokens are referenced. Two pieces:

1. A generic `fetchFromStrapi()` helper that builds the URL, adds the auth header, and parses the JSON.
2. A long list of named functions (`getCreators`, `getQuestById`, etc.) that wrap the generic helper for one specific entity.

### Read functions you'll use

Defined in [lib/strapi.ts](../lib/strapi.ts):

| Function | Returns |
|---|---|
| `getCreators(options)` | List of creators |
| `getCreatorById(id, options)` | One creator |
| `getCharactersByCreator(creatorId)` | Characters tied to a creator |
| `getQuests(options)` | List of quests |
| `getQuestsByCreator(creatorId)` | Quests for a creator |
| `getQuestById(id, options)` | One quest |
| `getMerchandise(options)` | List of merch |
| `getMerchandiseByCreator(creatorId)` | Merch for a creator |
| `getMerchandiseById(id, options)` | One merch item |
| `getChapters`, `getChaptersByCreator` | Chapter info |
| `getCategories()` | Merch / quest categories |
| `getVideos`, `getVideosByCreator` | Embedded videos on creator pages |
| `getMissions(options)` | Onboarding missions |
| `getBookmarksByUser(userId)` | Quest bookmarks for a user |
| `getMerchandiseWishlistByUser(userId)` | Merch wishlist for a user |
| `getCoinBalancesByUser(userId)` | All coin balances |
| `getOrderItemsByUser(userId)` | Past orders |
| `getRegisteredUserByEmail(email)` | User lookup |
| `getQuestSubmissionsByUser(userId)` | User's quest submissions |
| `getQuestSubmissionCountByQuest(questId)` | Submissions counter |

### Helper

| Function | Purpose |
|---|---|
| `getStrapiMediaUrl(media)` | Turn a Strapi media object (a `{ url: "/uploads/..." }`) into a full absolute URL. Always use this — don't concatenate strings yourself. |
| `STRAPI_MEDIA_URL` | The public Strapi domain (no `/api`), exported for cases where you need it directly. |

### How to call one

```tsx
// Inside a server component (page.tsx, layout.tsx, route.ts)
import { getQuests } from '@/lib/strapi';

const { data: quests } = await getQuests({
  populate: { thumbnail: true, creator: true },
  filters: { isActive: { $eq: true } },
  sort: ['createdAt:desc'],
  pagination: { page: 1, pageSize: 10 },
});
```

The shape of `options` (populate / filters / sort / pagination / fields) is defined by `FetchOptions` in [lib/strapi.ts](../lib/strapi.ts). It mirrors Strapi's REST query syntax — see Strapi docs if you need exotic filters.

## Caching strategy

Strapi responses are cached **per request** in Next.js by default. We deliberately **opt out of caching for user-specific data** by passing `cache: 'no-store'` (or revalidating on every request). You'll see `no-cache` references in functions like `getBookmarksByUser` — that's why.

Why: bookmarks, orders, and submissions need to reflect the user's latest actions immediately. Caching them would show stale data.

For public data (the list of creators, etc.) the default short-lived cache is fine.

## Writes: how to POST to Strapi

We don't write to Strapi directly from server components. Instead:

1. The client (a form or button) calls an internal API route at `/api/<feature>/<action>`.
2. The route handler in `app/api/.../route.ts` validates the session with `auth()`, then calls Strapi using the same token.

Example: bookmarking a quest

```
[client]  user clicks bookmark button
    │
    ▼
POST /api/bookmarks/toggle  ────▶  app/api/bookmarks/toggle/route.ts
                                     │
                                     ├─ const session = await auth()
                                     ├─ if no session → 401
                                     └─ fetch(`${STRAPI_URL}/bookmarks`, { method: 'POST', body, token })
```

Why this indirection? Two reasons:

- **Security**: the Strapi token must stay on the server. A direct browser → Strapi call would leak it.
- **Authorisation**: the route handler can check the NextAuth session before forwarding to Strapi.

Recipe for adding a new write endpoint is in [10-common-tasks.md](10-common-tasks.md).

## Types

All Strapi entities have TypeScript types in [types/strapi.ts](../types/strapi.ts). When you add a new entity in Strapi, also add its type here.

The two generic wrappers you'll see:

- `StrapiResponse<T>` — a paginated list response (`{ data: T[]; meta: { pagination } }`).
- `StrapiSingleResponse<T>` — a single item response (`{ data: T }`).

## Environment variables (refresher)

| Variable | Used by | Includes `/api`? |
|---|---|---|
| `STRAPI_URL` | Server only — building API request URLs in [lib/strapi.ts](../lib/strapi.ts). | **Yes** |
| `NEXT_PUBLIC_STRAPI_URL` | Both server and client — building media URLs. | **No** |
| `STRAPI_API_TOKEN` | Server only — `Authorization: Bearer` header. | n/a |

Mixing these up is the #1 newcomer trap. See [11-gotchas-and-troubleshooting.md](11-gotchas-and-troubleshooting.md).
