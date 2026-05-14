# 02 — Tech Stack

Plain-English explanation of every library you'll see imported in this codebase, and **why** we use it. Exact versions are pinned in [package.json](../package.json).

## Core framework

### Next.js 16 (App Router)
The framework that ties everything together. It does two jobs at once: it's a React framework for the UI, and it's also a small Node.js web server that can render pages on the server and expose API routes. We use the **App Router** (the `app/` folder, not `pages/`) — every folder under [app/](../app) is a URL.

### React 19
The UI library. If you've used React before, you already know it. The new thing in React 19 is that components can be **server components** by default — they run on the server, fetch data directly, and ship only HTML to the browser. We rely on this heavily (see [05-data-layer.md](05-data-layer.md)).

### TypeScript 5
JavaScript with types. Catches typos at compile time. All `.ts`/`.tsx` files are type-checked at build time. Configuration in [tsconfig.json](../tsconfig.json).

## Styling

### Tailwind CSS 4
Utility-first CSS. Instead of writing `.button { padding: 1rem; background: blue }`, you write `<button class="p-4 bg-blue-500">`. The custom colour palette is in [tailwind.config.js](../tailwind.config.js). Global styles live in [app/globals.css](../app/globals.css).

### `clsx` + `tailwind-merge` + `class-variance-authority` (cva)
Three helpers for combining Tailwind classes. `clsx` joins class strings conditionally. `tailwind-merge` removes conflicting classes (e.g. `p-2 p-4` → `p-4`). `cva` lets you define button/card variants in one place. See examples in [components/atoms/](../components/atoms).

## Authentication

### `@privy-io/react-auth` (Privy)
The login UI and Solana wallet manager. Think of Privy as the "Sign in with Google/email" widget that also gives the user a Solana wallet under the hood. Wired up in [providers/account-provider.tsx](../providers/account-provider.tsx).

### NextAuth 5 (beta)
After Privy verifies the user's identity, NextAuth issues a **session cookie** so subsequent requests know who you are. Config in [server/auth/config.ts](../server/auth/config.ts). Full flow in [06-auth-flow.md](06-auth-flow.md).

## Data layer

### `@strapi/client` (Strapi)
Strapi is a headless CMS — basically a database with an admin UI and an auto-generated REST API. It holds all our content: creators, quests, merchandise, FAQs, etc. We mostly skip the official client and use plain `fetch` in [lib/strapi.ts](../lib/strapi.ts), but the package is installed for future use.

### SWR
A React hook for client-side data fetching with caching (`useSWR('/api/foo', fetcher)`). Used sparingly — most data is fetched on the server. Reach for SWR only when data needs to update without a page reload.

### Axios
A friendlier `fetch`. Used in a few client-side places where we want interceptors or simpler error handling.

## Forms

### Formik
Manages form state (values, errors, touched fields, submission). The creator-application form is the largest example — see [components/organisms/CreatorForm.tsx](../components/organisms/CreatorForm.tsx).

### Yup
Validation schemas for Formik. "This field is required, must be an email, max 50 chars." Schemas live in [utils/validationSchema.ts](../utils/validationSchema.ts).

## UI primitives

### Radix UI (`radix-ui`, `@radix-ui/react-slot`)
Headless, accessible UI building blocks (dialogs, menus, etc.). We use them as the foundation for our own styled components.

### Lucide React + React Icons
Two icon libraries. **Lucide** is the default (clean, modern). **React Icons** is used where Lucide doesn't have what we need (e.g. brand logos).

### Sonner
Toast notifications (the little popup at the corner of the screen). Wrapped in [providers/sonner.tsx](../providers/sonner.tsx). Trigger with `toast.success("Saved!")`.

## Blockchain (Solana)

### `@solana/web3.js`, `@solana/kit`, `@solana-program/*`
Libraries for interacting with the Solana blockchain. Used when a user buys merch with Creator Coins or when we read on-chain balances. **You can mostly ignore these** — they live behind utility functions and rarely come up in everyday feature work.

## Misc

### `react-markdown`
Renders Strapi-authored rich text into HTML safely. Used in long-form fields like quest descriptions.

## What we *don't* use (and why)

- **No Redux / Zustand.** Server components do most of the work; what little client state we have fits in `useState`. See [09-state-and-forms.md](09-state-and-forms.md).
- **No Stripe.** Payments happen in Solana, not fiat.
- **No CSS-in-JS (styled-components, emotion).** Tailwind covers everything.
- **No Jest/Vitest yet.** No automated tests at the time of writing. Manual QA in the browser.
