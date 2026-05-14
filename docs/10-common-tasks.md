# 10 — Common Tasks (Cookbook)

Copy-paste-friendly recipes for the things you'll do most often.

---

## Recipe 1 — Add a new page

**Goal**: create `/leaderboard` showing the top quest finishers.

1. Create the folder + file:

   ```
   app/leaderboard/page.tsx
   ```

2. Write it as a server component:

   ```tsx
   // app/leaderboard/page.tsx
   import { getQuestSubmissionsByUser } from '@/lib/strapi';

   export default async function LeaderboardPage() {
     // ...fetch data...
     return (
       <main className="px-4 py-8">
         <h1 className="text-3xl font-display">Leaderboard</h1>
         {/* render data */}
       </main>
     );
   }
   ```

3. The route is live at `http://localhost:3000/leaderboard` immediately — no router config needed.

For dynamic segments use folder names like `[id]` (see [04-routing-and-pages.md](04-routing-and-pages.md)).

---

## Recipe 2 — Add a new component

**Decide which layer it belongs in** (see [03-project-structure.md](03-project-structure.md)):

| If the component is... | Put it in |
|---|---|
| A tiny one-purpose UI bit (button, icon) | `components/atoms/` |
| A composition of atoms (card, pagination) | `components/molecules/` |
| A whole section / modal / form | `components/organisms/` |
| Used by only one page | `components/<feature>/` |

Then:

1. Create the file: `components/atoms/MyBadge.tsx`.
2. If you want it auto-exported, add a line to the folder's `index.ts`.
3. Import as `import { MyBadge } from '@/components'` (or the specific folder).

Style with Tailwind + the `cn()` helper:

```tsx
import { cn } from '@/utils/utils';

export function MyBadge({ className, children }: { className?: string; children: React.ReactNode }) {
  return <span className={cn('inline-block px-2 py-0.5 rounded bg-purple-100', className)}>{children}</span>;
}
```

---

## Recipe 3 — Add a new Strapi entity

Say Strapi has a new collection `creator-events`. To expose it:

1. **Add the TypeScript type** in [types/strapi.ts](../types/strapi.ts):

   ```ts
   export interface CreatorEvent {
     id: number;
     documentId: string;
     title: string;
     startsAt: string;
     creator?: Creator;
   }
   ```

2. **Add a fetch function** in [lib/strapi.ts](../lib/strapi.ts) following the pattern of existing functions:

   ```ts
   export async function getCreatorEvents(
     options: FetchOptions = {},
   ): Promise<StrapiResponse<CreatorEvent[]>> {
     return fetchFromStrapi<StrapiResponse<CreatorEvent[]>>('/creator-events', options);
   }
   ```

3. **Use it from a server component**:

   ```tsx
   const { data: events } = await getCreatorEvents({
     populate: { creator: true },
     sort: ['startsAt:asc'],
   });
   ```

---

## Recipe 4 — Add a new API (write) route

For mutations that need session validation.

1. Create the folder/file: `app/api/my-thing/route.ts`.
2. Pattern:

   ```ts
   import { auth } from '@/server/auth';
   import { NextResponse } from 'next/server';

   export async function POST(req: Request) {
     const session = await auth();
     if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

     const body = await req.json();
     // ... validate body ...

     const res = await fetch(`${process.env.STRAPI_URL}/my-things`, {
       method: 'POST',
       headers: {
         'Content-Type': 'application/json',
         Authorization: `Bearer ${process.env.STRAPI_API_TOKEN}`,
       },
       body: JSON.stringify({ data: { ...body, user: session.user.id } }),
     });

     if (!res.ok) return NextResponse.json({ error: 'Strapi error' }, { status: 500 });
     return NextResponse.json(await res.json());
   }
   ```

3. Call from the client:

   ```ts
   await fetch('/api/my-thing', { method: 'POST', body: JSON.stringify({ ... }) });
   router.refresh();
   ```

See existing examples in [app/api/bookmarks/toggle/](../app/api/bookmarks/toggle), [app/api/orders/create/](../app/api/orders/create), [app/api/quest-submissions/create/](../app/api/quest-submissions/create).

---

## Recipe 5 — Add a new environment variable

1. Add to `.env.example` with an empty value and a comment explaining what it's for.
2. Add to your local `.env`.
3. Reference it via `process.env.MY_VAR`.
4. **If the browser needs it, prefix with `NEXT_PUBLIC_`**. Without the prefix Next.js never ships it to the client.
5. Document it in [01-getting-started.md](01-getting-started.md).
6. Make sure ops/deployment knows to add it to production secrets too.

---

## Recipe 6 — Protect a page behind auth

```tsx
// app/admin/page.tsx
import { auth } from '@/server/auth';
import { redirect } from 'next/navigation';

export default async function AdminPage() {
  const session = await auth();
  if (!session) redirect('/');

  return <main>Hello {session.user.email}</main>;
}
```

For client components, use `useAccount()`:

```tsx
'use client';
import { useAccount } from '@/hooks/use-account';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ClientOnlyAdmin() {
  const { session, authenticated, ready } = useAccount();
  const router = useRouter();

  useEffect(() => {
    if (ready && !authenticated) router.replace('/');
  }, [ready, authenticated, router]);

  if (!session) return null;
  return <div>Hello {session.user.email}</div>;
}
```

Prefer the server-component version when possible — it avoids a flash of unauthenticated content.

---

## Recipe 7 — Trigger a toast notification

```tsx
import { toast } from 'sonner';

toast.success('Saved!');
toast.error('Failed to save');
toast.info('Heads up: …');
```

`<SonnerProvider>` is already mounted in [providers/sonner.tsx](../providers/sonner.tsx) / [app/layout.tsx](../app/layout.tsx) — just import and call.

---

## Recipe 8 — Show an image from Strapi

```tsx
import Image from 'next/image';
import { getStrapiMediaUrl } from '@/lib/strapi';

<Image
  src={getStrapiMediaUrl(creator.avatar)}
  alt={creator.name}
  width={120}
  height={120}
/>
```

If the image is on a new external domain, add it to `remotePatterns` in [next.config.ts](../next.config.ts).
