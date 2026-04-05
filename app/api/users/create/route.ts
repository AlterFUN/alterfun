import { NextResponse } from 'next/server';

const STRAPI_URL = process.env.STRAPI_URL || 'http://localhost:1337/api';
const STRAPI_TOKEN = process.env.STRAPI_API_TOKEN || '';

const HEADERS = {
  Authorization: `Bearer ${STRAPI_TOKEN}`,
  'Content-Type': 'application/json',
};

const WELCOME_COINS = 10_000;

/**
 * POST /api/users/create
 *
 * Idempotent user-creation endpoint. Checks if a registered-user with the
 * given email already exists:
 *  - If yes → returns the existing user (no-op)
 *  - If no  → creates the user AND a 10 000-coin CoinBalance + CoinTransaction
 *
 * Called from the NextAuth signIn callback on every login. Using `STRAPI_URL`
 * (server-side env var) instead of `NEXT_PUBLIC_STRAPI_URL` so the token is
 * never exposed to the browser.
 */
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { did, email, wallet_address } = body;

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 });
    }

    // ── 1. Check if user already exists ───────────────────────────────────
    const checkRes = await fetch(
      `${STRAPI_URL}/registered-users?filters[email][$eq]=${encodeURIComponent(email)}`,
      { headers: HEADERS },
    );
    const checkData = await checkRes.json();
    const existingUser = checkData.data?.[0] ?? null;

    if (existingUser) {
      // User already exists — return early (idempotent)
      return NextResponse.json(existingUser);
    }

    // ── 2. Create the registered-user ─────────────────────────────────────
    const createRes = await fetch(`${STRAPI_URL}/registered-users`, {
      method: 'POST',
      headers: HEADERS,
      body: JSON.stringify({
        data: {
          did,
          email,
          wallet_address,
          publishedAt: new Date().toISOString(),
        },
      }),
    });

    if (!createRes.ok) {
      const errBody = await createRes.json().catch(() => ({}));
      console.error('[Users/Create] Strapi create-user failed:', errBody);
      return NextResponse.json(
        { error: 'Failed to create user' },
        { status: 500 },
      );
    }

    const newUser = await createRes.json();
    const userDocumentId = newUser?.data?.documentId ?? newUser?.documentId;

    // ── 3. Grant 10 000 welcome coins ─────────────────────────────────────
    if (userDocumentId) {
      const now = new Date().toISOString();

      // Create CoinBalance
      const balanceRes = await fetch(`${STRAPI_URL}/coin-balances`, {
        method: 'POST',
        headers: HEADERS,
        body: JSON.stringify({
          data: {
            user: userDocumentId,
            amount: WELCOME_COINS,
            publishedAt: now,
          },
        }),
      });

      if (!balanceRes.ok) {
        console.error(
          '[Users/Create] Failed to create CoinBalance:',
          await balanceRes.text(),
        );
      }

      // Create CoinTransaction (audit record)
      const txRes = await fetch(`${STRAPI_URL}/coin-transactions`, {
        method: 'POST',
        headers: HEADERS,
        body: JSON.stringify({
          data: {
            user: userDocumentId,
            amount: WELCOME_COINS,
            type: 'credit',
            source_type: 'manual',
            note: 'Welcome bonus — 10,000 coins',
            publishedAt: now,
          },
        }),
      });

      if (!txRes.ok) {
        console.error(
          '[Users/Create] Failed to create CoinTransaction:',
          await txRes.text(),
        );
      }
    }

    return NextResponse.json(newUser);
  } catch (error) {
    console.error('[Users/Create] Unexpected error:', error);
    return NextResponse.json(
      { error: 'Failed to create user' },
      { status: 500 },
    );
  }
}
