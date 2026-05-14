# 04 — Routing and Pages

Next.js App Router maps **folders in `app/` to URLs**. A folder needs a `page.tsx` to be reachable; `[id]` in a folder name means a dynamic segment.

## Public pages

| URL | File | What it shows |
|---|---|---|
| `/` | [app/page.tsx](../app/page.tsx) | Landing page: hero, featured creators, featured quests, featured merch, FAQ, "join as creator" form. |
| `/about-us` | [app/about-us/](../app/about-us) | "Learn more" / marketing page. |
| `/creators` | [app/creators/page.tsx](../app/creators/page.tsx) | Directory of all creators with filters. |
| `/creators/[id]` | [app/creators/[id]/](../app/creators/%5Bid%5D) | A single creator's profile — chapters, characters, quests, merch. `[id]` is the Strapi document ID. |
| `/quests/[id]` | [app/quests/[id]/](../app/quests/%5Bid%5D) | A single quest with submission form. (Quest browsing is on `/` and on each creator page.) |
| `/merchandise` | [app/merchandise/page.tsx](../app/merchandise/page.tsx) | All merchandise with category filters. |
| `/merchandise/[id]` | [app/merchandise/[id]/](../app/merchandise/%5Bid%5D) | Merch detail + checkout. |
| `/merchandise/success` | [app/merchandise/success/](../app/merchandise/success) | Post-purchase thank-you screen. |
| `/profile` | [app/profile/page.tsx](../app/profile/page.tsx) → [ProfileClient.tsx](../app/profile/ProfileClient.tsx) | Logged-in user's profile: bookmarks, orders, submissions, coin balance. Requires a session. |

## API routes

These live under `app/api/<name>/route.ts`. They run server-side and can use the Strapi token.

| Method + URL | File | Purpose |
|---|---|---|
| `GET /api/users` | [app/api/users/route.ts](../app/api/users/route.ts) | Lookup user by email. |
| `POST /api/users/create` | [app/api/users/create/route.ts](../app/api/users/create/route.ts) | Idempotent: find-or-create a registered user. Called from the NextAuth `signIn` callback. |
| `GET/POST /api/auth/[...nextauth]` | [app/api/auth/[...nextauth]/route.ts](../app/api/auth/%5B...nextauth%5D/route.ts) | NextAuth-managed endpoints (sign in, sign out, session). Don't touch unless you know NextAuth. |
| `POST /api/bookmarks/toggle` | [app/api/bookmarks/toggle/](../app/api/bookmarks/toggle) | Bookmark / unbookmark a quest. |
| `POST /api/merchandise-wishlist/toggle` | [app/api/merchandise-wishlist/toggle/](../app/api/merchandise-wishlist/toggle) | Add / remove merch from a user's wishlist. |
| `POST /api/orders/create` | [app/api/orders/create/](../app/api/orders/create) | Create a merchandise order. |
| `POST /api/quest-submissions/create` | [app/api/quest-submissions/create/](../app/api/quest-submissions/create) | Submit proof for a quest. |
| `POST /api/creator-applications/create` | [app/api/creator-applications/create/](../app/api/creator-applications/create) | Submit the "Join as creator" form. |

## How pages get their data

Each page is a **server component** by default. That means: when a request comes in, Next.js runs the page's function on the server, calls our Strapi helpers, and ships the resulting HTML to the browser.

Typical page shape:

```tsx
// app/creators/[id]/page.tsx
import { getCreatorById } from '@/lib/strapi';

export default async function CreatorDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const creator = await getCreatorById(id, { populate: { avatar: true, chapters: true } });
  return <CreatorDetailView creator={creator.data} />;
}
```

Two things to notice:

1. The component is `async` — server components can `await` data directly. No `useEffect`, no loading spinner state.
2. We import a function from [lib/strapi.ts](../lib/strapi.ts). All data fetching goes through that file. Details in [05-data-layer.md](05-data-layer.md).

## Layouts

[app/layout.tsx](../app/layout.tsx) is the root layout. It wraps every page with:

- `<AccountProvider>` — Privy + NextAuth session context.
- `<SonnerProvider>` — toast notifications.
- The Google fonts (Nunito Sans + Dela Gothic One).
- Global metadata (`<title>`, `<meta>`).

If you need a sub-layout (e.g. a sidebar on every `/profile/*` page), add `app/profile/layout.tsx`.

## Protecting pages

For pages that require a logged-in user (currently just `/profile`):

```tsx
import { auth } from '@/server/auth';
import { redirect } from 'next/navigation';

export default async function ProfilePage() {
  const session = await auth();
  if (!session) redirect('/');
  // ... rest of page
}
```

See [10-common-tasks.md](10-common-tasks.md) for the full recipe.
