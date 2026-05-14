# 03 — Project Structure

A tour of every top-level folder. Read this once, then refer back when you can't find something.

```
frontend/
├── app/              # Pages (URLs) and API routes — Next.js App Router
├── components/       # Reusable React components
├── data/             # Static / dummy data used by some sections
├── hooks/            # Custom React hooks
├── lib/              # Shared libraries (data fetching, etc.)
├── providers/        # Top-level React context providers
├── public/           # Static assets (images, fonts) served at /
├── server/           # Server-only code (auth config)
├── types/            # Shared TypeScript types
├── utils/            # Small helper functions
├── docs/             # This documentation
├── next.config.ts    # Next.js configuration (image domains, dev tweaks)
├── tailwind.config.js  # Tailwind theme (colours, fonts, spacing)
├── tsconfig.json     # TypeScript configuration
├── eslint.config.mjs # Lint rules
└── package.json      # Dependencies and scripts
```

## `app/` — pages and API routes

Each folder is a URL. A `page.tsx` file inside the folder is what gets rendered.

```
app/
├── page.tsx              → /
├── layout.tsx            → root layout (wraps every page)
├── globals.css           → global CSS (Tailwind directives)
├── about-us/             → /about-us
├── creators/
│   ├── page.tsx          → /creators
│   └── [id]/page.tsx     → /creators/123  (dynamic route)
├── quests/[id]/          → /quests/<id>
├── merchandise/
│   ├── page.tsx          → /merchandise
│   ├── [id]/             → /merchandise/<id>
│   └── success/          → /merchandise/success
├── profile/              → /profile
└── api/                  → backend routes (see below)
    ├── auth/[...nextauth]/  → NextAuth internals
    ├── bookmarks/toggle/    → POST /api/bookmarks/toggle
    ├── merchandise-wishlist/toggle/
    ├── creator-applications/create/
    ├── orders/create/
    ├── quest-submissions/create/
    └── users/ + users/create/
```

A full breakdown of every route is in [04-routing-and-pages.md](04-routing-and-pages.md).

## `components/` — UI building blocks

We use a loose **atomic design** layering:

| Folder | What goes here | Example |
|---|---|---|
| [atoms/](../components/atoms) | Tiny one-purpose pieces. Buttons, icons, inputs. | `LoginButton`, `Spinner`, `FormInput` |
| [molecules/](../components/molecules) | A few atoms combined. Cards, pagination. | `QuestCard`, `MerchandiseCard` |
| [organisms/](../components/organisms) | Full sections / modals. Carries business logic. | `Navbar`, `CreatorForm`, `CheckoutModal` |
| [templates/](../components/templates) | Page-level layouts that compose organisms. | `MainLayout` |
| `home/`, `creators/`, `quests/`, `merchandise/`, `profile/`, `about-us/` | Feature-specific sections used by exactly one page. | Hero, FAQ, etc. |

**Rule of thumb**: if a component is used by only one page, put it in that feature folder. If it's used by multiple pages, promote it to atoms/molecules/organisms.

There's a barrel re-export at [components/index.ts](../components/index.ts) so you can `import { QuestCard } from '@/components'`.

## `lib/` — shared services

Currently contains just [lib/strapi.ts](../lib/strapi.ts), the data fetching layer. This is the **single source of truth** for talking to the CMS. See [05-data-layer.md](05-data-layer.md).

## `server/` — server-only code

[server/auth/config.ts](../server/auth/config.ts) and [server/auth/index.ts](../server/auth/index.ts) configure NextAuth. Anything in `server/` must never be imported into a client component.

## `providers/` — global React context

- [account-provider.tsx](../providers/account-provider.tsx) wires up Privy + NextAuth `SessionProvider` + Solana wallet connectors. Wrapped around the whole app in [app/layout.tsx](../app/layout.tsx).
- [sonner.tsx](../providers/sonner.tsx) sets up toast notifications.

## `hooks/` — custom React hooks

- [use-account.ts](../hooks/use-account.ts) — the only hook you'll use often. Returns `session`, `user`, `login`, `logout`, plus Privy auth state. Always reach for this instead of using `useSession()` or `usePrivy()` directly.

## `types/` — TypeScript models

- [types/strapi.ts](../types/strapi.ts) — every entity in the CMS (Creator, Quest, Merchandise, Bookmark, etc.) as a TypeScript type. When you add a Strapi entity, add the type here first.
- [types/index.ts](../types/index.ts) — re-exports.

## `utils/` — small helpers

- [utils/strapi.ts](../utils/strapi.ts) — small Strapi-related helpers (URL building, etc.).
- [utils/image.ts](../utils/image.ts) — image URL resolution.
- [utils/formik.ts](../utils/formik.ts) — Formik initial-value helpers.
- [utils/validationSchema.ts](../utils/validationSchema.ts) — Yup schemas.
- [utils/utils.ts](../utils/utils.ts) — generic helpers (`cn()` for classes, etc.).

## `data/` — static / dummy data

Hardcoded data used where the CMS doesn't make sense (e.g. FAQ entries that rarely change). Don't add new things here lightly — prefer Strapi.

## `public/` — static files

Anything here is served at the URL root. `public/images/logo.svg` → `https://app/images/logo.svg`. Used for logos, decorative images, and OG/favicon assets.

## Where new code should go

| You're adding... | Put it in... |
|---|---|
| A new page | `app/<route>/page.tsx` |
| A tiny reusable UI piece | `components/atoms/` |
| A card or compound UI | `components/molecules/` |
| A whole section, modal, or form | `components/organisms/` |
| A section used by only one page | `components/<feature>/` |
| A new Strapi entity type | [types/strapi.ts](../types/strapi.ts) |
| A new data-fetching function | [lib/strapi.ts](../lib/strapi.ts) |
| A backend API route | `app/api/<name>/route.ts` |
| A new env var | `.env.example` **and** [01-getting-started.md](01-getting-started.md) |

Step-by-step recipes for each of these are in [10-common-tasks.md](10-common-tasks.md).
