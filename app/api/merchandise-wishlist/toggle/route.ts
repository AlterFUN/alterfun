import { NextResponse } from 'next/server';
import { auth } from '@/server/auth';

const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337/api';
const STRAPI_TOKEN = process.env.NEXT_PUBLIC_STRAPI_API_TOKEN || '';

const HEADERS = {
  Authorization: `Bearer ${STRAPI_TOKEN}`,
  'Content-Type': 'application/json',
};

/**
 * POST /api/merchandise-wishlist/toggle
 * Body: { merchandiseDocumentId: string, userDocumentId: string }
 *
 * Checks if a bookmark already exists for user + merchandise.
 * - If yes → deletes it and returns { wishlisted: false }
 * - If no  → creates it and returns { wishlisted: true }
 *
 * Reuses the `bookmarks` Strapi content type with the `merchandise` relation
 * (quest is left null — merchandise wishlists are distinguished by quest being absent).
 */
export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { merchandiseDocumentId, userDocumentId } = await req.json();

    if (!merchandiseDocumentId || !userDocumentId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 },
      );
    }

    // ── 1. Check if wishlist bookmark already exists ──────────────────────
    const checkRes = await fetch(
      `${STRAPI_URL}/bookmarks?filters[user][documentId][$eq]=${userDocumentId}&filters[merchandise][documentId][$eq]=${merchandiseDocumentId}&populate=merchandise`,
      { headers: HEADERS },
    );
    const checkData = await checkRes.json();
    const existing = checkData.data?.[0] ?? null;

    if (existing?.documentId) {
      // ── 2a. Already wishlisted → DELETE ──────────────────────────────────
      const delRes = await fetch(
        `${STRAPI_URL}/bookmarks/${existing.documentId}`,
        {
          method: 'DELETE',
          headers: HEADERS,
        },
      );

      if (!delRes.ok) {
        throw new Error('Failed to remove wishlist item');
      }

      return NextResponse.json({ wishlisted: false });
    } else {
      // ── 2b. Not wishlisted → CREATE ───────────────────────────────────────
      const createRes = await fetch(`${STRAPI_URL}/bookmarks`, {
        method: 'POST',
        headers: HEADERS,
        body: JSON.stringify({
          data: {
            user: userDocumentId,
            merchandise: merchandiseDocumentId,
            publishedAt: new Date().toISOString(),
          },
        }),
      });

      if (!createRes.ok) {
        const errText = await createRes.text();
        console.error('[MerchandiseWishlist] Strapi create failed:', errText);
        throw new Error('Failed to add wishlist item');
      }

      return NextResponse.json({ wishlisted: true });
    }
  } catch (error) {
    console.error('[MerchandiseWishlist] Toggle failed:', error);
    return NextResponse.json(
      { error: 'Failed to toggle wishlist' },
      { status: 500 },
    );
  }
}
