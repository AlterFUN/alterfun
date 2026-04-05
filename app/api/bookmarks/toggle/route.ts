import { NextResponse } from 'next/server';
import { auth } from '@/server/auth';

const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337/api';
const STRAPI_TOKEN = process.env.NEXT_PUBLIC_STRAPI_API_TOKEN || '';

const HEADERS = {
  Authorization: `Bearer ${STRAPI_TOKEN}`,
  'Content-Type': 'application/json',
};

export async function POST(req: Request) {
  try {
    // Must be authenticated
    const session = await auth();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { questDocumentId, userDocumentId } = await req.json();

    if (!questDocumentId || !userDocumentId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 },
      );
    }

    // ── 1. Check if bookmark already exists ───────────────────────────────
    const checkRes = await fetch(
      `${STRAPI_URL}/bookmarks?filters[user][documentId][$eq]=${userDocumentId}&filters[quest][documentId][$eq]=${questDocumentId}`,
      { headers: HEADERS },
    );
    const checkData = await checkRes.json();
    const existing = checkData.data?.[0] ?? null;

    if (existing?.documentId) {
      // ── 2a. Already bookmarked → DELETE ─────────────────────────────────
      const delRes = await fetch(
        `${STRAPI_URL}/bookmarks/${existing.documentId}`,
        {
          method: 'DELETE',
          headers: HEADERS,
        },
      );

      if (!delRes.ok) {
        throw new Error('Failed to delete bookmark');
      }

      return NextResponse.json({ bookmarked: false });
    } else {
      // ── 2b. Not bookmarked → CREATE ──────────────────────────────────────
      const createRes = await fetch(`${STRAPI_URL}/bookmarks`, {
        method: 'POST',
        headers: HEADERS,
        body: JSON.stringify({
          data: {
            user: userDocumentId,
            quest: questDocumentId,
            publishedAt: new Date().toISOString(),
          },
        }),
      });

      if (!createRes.ok) {
        const errText = await createRes.text();
        console.error('[Bookmarks] Strapi create failed:', errText);
        throw new Error('Failed to create bookmark');
      }

      return NextResponse.json({ bookmarked: true });
    }
  } catch (error) {
    console.error('[Bookmarks] Toggle failed:', error);
    return NextResponse.json(
      { error: 'Failed to toggle bookmark' },
      { status: 500 },
    );
  }
}
