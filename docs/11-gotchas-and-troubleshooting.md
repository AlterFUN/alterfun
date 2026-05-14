# 11 — Gotchas and Troubleshooting

The things that have bitten people before. Skim this once; come back when something breaks.

## 1. The `STRAPI_URL` vs `NEXT_PUBLIC_STRAPI_URL` trap

These two env vars look almost identical. They are not.

| Variable | Includes `/api`? | Example |
|---|---|---|
| `STRAPI_URL` | **Yes** | `https://cms.example.com/api` |
| `NEXT_PUBLIC_STRAPI_URL` | **No** | `https://cms.example.com` |

- Wrong `STRAPI_URL` → every Strapi fetch returns 404 or 401.
- Wrong `NEXT_PUBLIC_STRAPI_URL` → images all 404 (paths get `/api` baked in).

Logic that depends on this is at the top of [lib/strapi.ts](../lib/strapi.ts) — the `STRAPI_BASE_URL` and `STRAPI_MEDIA_URL` constants. The code tries to recover when one is missing, but please just set both correctly.

## 2. "JavaScript heap out of memory" in dev

The Solana SDK is enormous. Without a memory cap, Next.js dev easily eats >2 GB and crashes.

That's why `package.json` runs dev with `NODE_OPTIONS='--max-old-space-size=1024'`. **Keep it.** If you raise the cap, things get faster but flakier on smaller laptops.

If you still hit OOM:
- Try `yarn dev-turbo` (Turbopack uses less memory for rebuilds).
- Close other heavy processes (Chrome with 50 tabs, Docker, etc.).
- The webpack `devtool: 'eval-cheap-source-map'` override in [next.config.ts](../next.config.ts) is intentional — full source maps blow up memory by another ~1 GB.

## 3. Image errors in development

In dev, Next.js's image optimiser (`/_next/image`) blocks any URL that resolves to a private IP, including localhost. That's why [next.config.ts](../next.config.ts) sets `images.unoptimized: true` when `NODE_ENV === 'development'`.

If you see "resolved to private ip" or "hostname not configured":

- **Dev**: confirm `NODE_ENV` is `development` (it is, when running `yarn dev`).
- **Prod**: add the image host to `images.remotePatterns` in [next.config.ts](../next.config.ts).

## 4. Privy login works but pages still show logged-out

Symptoms: you click login, the modal closes successfully, but the navbar still shows "Login".

Likely causes (in order):

1. **NextAuth couldn't reach `/api/users/create`.** Look at the server console for a `[Auth/signIn]` error. Usually means `STRAPI_API_TOKEN` is wrong or Strapi is down.
2. **`router.refresh()` didn't run.** Check [hooks/use-account.ts](../hooks/use-account.ts) — it should call `router.refresh()` after `signIn`.
3. **`AUTH_URL` / `NEXTAUTH_URL` mismatch.** Both must equal the URL you're actually visiting (e.g. `http://localhost:3000`, not `http://127.0.0.1:3000`).

## 5. "Configuration" error from NextAuth

Means `AUTH_SECRET` is unset (or empty). Generate one:

```bash
openssl rand -base64 32
```

Paste into `.env`. Restart the dev server.

## 6. `no-cache` is everywhere — why?

Functions like `getBookmarksByUser`, `getOrderItemsByUser`, `getCoinBalancesByUser` in [lib/strapi.ts](../lib/strapi.ts) pass `cache: 'no-store'`. This is intentional — user-specific data needs to reflect the user's latest mutation immediately.

Don't blindly copy this when adding a fetch for public data (e.g. the list of creators). The default short-lived cache is better there.

## 7. CORS errors when calling Strapi from the client

You shouldn't be calling Strapi from the client. If you are:

- Move the call into a server component (preferred), **or**
- Move it behind an `/api/...` route handler in this repo.

The Strapi token is server-only. If you find yourself wanting to call Strapi directly from the browser, you're going off-pattern.

## 8. Yarn classic vs Yarn berry / npm / pnpm

The repo is pinned to Yarn 1.22.22 (see `packageManager` in [package.json](../package.json)). Using a different package manager:

- May reorder the lockfile and trigger churn.
- Won't honour Yarn's `resolutions` field, which we use to pin Solana sub-packages to the same version.

Stick with Yarn 1.

## 9. `cp .env.example .env` overwrites your existing file

It will silently replace any local `.env`. If you've already filled in secrets, `cp -n` (no-clobber) is safer:

```bash
cp -n .env.example .env
```

## 10. Turbopack quirks

`yarn dev-turbo` is much faster but occasionally:

- Skips a hot-reload when CSS variables change → restart it.
- Reports different stack traces than Webpack dev.

If you suspect a Turbopack bug, fall back to plain `yarn dev` and confirm.

## 11. Production build fails with a TypeScript error you don't see locally

`yarn dev` is lenient about some type errors that `yarn build` rejects. Always run `yarn build` locally before opening a PR.

`yarn lint` covers the ESLint side similarly.

## 12. Strapi populate returns nothing

The Strapi REST API requires you to **explicitly request relations** via `populate`. If your data has `null` where you expect an object/array, you forgot to populate.

```ts
// gives you the creator without their characters or quests:
await getCreatorById(id);

// includes both:
await getCreatorById(id, { populate: { characters: true, quests: true } });
```

See `buildQueryString` in [lib/strapi.ts](../lib/strapi.ts) for the supported syntax (string, array, or nested object).
