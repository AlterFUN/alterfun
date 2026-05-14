# 06 — Auth Flow

We use **two** auth systems, and you need to understand both to debug login problems.

| System | Role |
|---|---|
| **Privy** | The login modal (email / Google) and Solana wallet manager. Lives in the browser. |
| **NextAuth 5** | Issues a session cookie so server components and API routes know who the user is. |

Privy authenticates **who you are**. NextAuth turns that into a **session** our server can read.

## The full flow, step by step

```
┌────────────┐                                                              ┌────────────┐
│  Browser   │                                                              │   Server   │
└────────────┘                                                              └────────────┘
      │                                                                            │
  1.  │  User clicks "Login" in Navbar                                              │
      │                                                                            │
  2.  │  Privy modal opens → user picks email / Google → completes OTP             │
      │                                                                            │
  3.  │  Privy returns { did, email, wallet.address }                              │
      │                                                                            │
  4.  │  hooks/use-account.ts → onComplete → signIn('privy', { did, email, ... })  │
      │ ─────────────────────────────────────────────────────────────────────────▶ │
      │                                                                       5.   │
      │                                            POST /api/auth/callback/privy   │
      │                                            → CredentialsProvider.authorize │
      │                                              returns user object           │
      │                                                                       6.   │
      │                                            signIn callback runs:           │
      │                                            fetch /api/users/create         │
      │                                            (idempotent find-or-create)     │
      │                                                                       7.   │
      │                                            jwt callback writes id/did/...  │
      │                                            into the JWT                    │
      │                                                                       8.   │
      │                                            Sets `authjs.session-token`     │
      │                                            cookie on the response          │
      │ ◀───────────────────────────────────────────────────────────────────────── │
  9.  │  router.refresh() — page re-renders with session                           │
      │                                                                            │
```

## Where each step lives in code

| Step | File |
|---|---|
| 1–2. Login modal | Privy is configured in [providers/account-provider.tsx](../providers/account-provider.tsx). The "Login" button is in [components/atoms/LoginButton.tsx](../components/atoms/LoginButton.tsx). |
| 3–4. Bridging Privy → NextAuth | [hooks/use-account.ts](../hooks/use-account.ts) — the `useLogin({ onComplete })` callback. |
| 5. Credentials provider | [server/auth/config.ts](../server/auth/config.ts) — `CredentialsProvider({ id: 'privy', ... })`. |
| 6. Find-or-create user | The `signIn` callback in [server/auth/config.ts](../server/auth/config.ts) calls `POST /api/users/create` ([app/api/users/create/route.ts](../app/api/users/create/route.ts)). |
| 7–8. JWT + session | `jwt` and `session` callbacks in [server/auth/config.ts](../server/auth/config.ts). |
| 9. Re-render | `router.refresh()` in [hooks/use-account.ts](../hooks/use-account.ts). |

## How to read the session

### In a server component or route handler

```tsx
import { auth } from '@/server/auth';

export default async function Page() {
  const session = await auth();
  if (!session) {
    // not logged in
  }
  // session.user → { id, did, email, wallet_address, username }
}
```

### In a client component

```tsx
'use client';
import { useAccount } from '@/hooks/use-account';

export function MyComponent() {
  const { session, user, login, logout, authenticated } = useAccount();
  // ...
}
```

**Always prefer `useAccount` over `useSession()` / `usePrivy()` directly** — it bundles both and gives consistent behaviour.

## Logout

```tsx
const { logout } = useAccount();
await logout();
```

This signs the user out of **both** Privy and NextAuth (see [hooks/use-account.ts](../hooks/use-account.ts) — the `useLogout({ onSuccess })` callback also calls `signOut()`).

## What's stored where

| Where | What |
|---|---|
| Browser cookies (httpOnly) | NextAuth session JWT. Contains `did`, `email`, `wallet_address`. |
| Browser localStorage | Privy's internal session tokens. |
| Strapi `registered-users` collection | One row per user, keyed by `did`. Created on first login. |
| On-chain (Solana) | The user's wallet (managed by Privy as an "embedded wallet"). |

## Why two systems? Couldn't we just use Privy?

We could check Privy auth on the client, but our server components need to know the user too (e.g. to load bookmarks for `/profile`). NextAuth gives us a standard cookie + `auth()` helper that works the same way on both sides. Privy alone would force us to hit Privy's API on every server render — slower and more brittle.

## Common failures and what they mean

| Symptom | Likely cause |
|---|---|
| "Configuration" error from NextAuth | `AUTH_SECRET` missing or `NEXTAUTH_URL` doesn't match the actual host. |
| Privy modal doesn't open | `NEXT_PUBLIC_PRIVY_APP_ID` not set or wrong. Check the browser console. |
| User logs in then page still shows logged-out state | `router.refresh()` didn't run, or the session callback returned nothing. Check the network tab for `/api/auth/session`. |
| `/api/users/create` 500s during login | Strapi token is wrong, or Strapi is down. The user is *still* logged in to NextAuth, but won't have a Strapi record — bookmarks etc. will fail. Check server logs. |
