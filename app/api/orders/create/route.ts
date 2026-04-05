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

    const body = await req.json();
    const {
      merchandiseDocumentId,
      userDocumentId,
      quantity = 1,
      size,
      province,
      city,
      postal_code,
      full_address,
    } = body;

    if (!merchandiseDocumentId || !userDocumentId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 },
      );
    }

    // ── 1. Fetch merchandise to get price ──────────────────────────────────
    const merRes = await fetch(
      `${STRAPI_URL}/merchandises/${merchandiseDocumentId}`,
      { headers: HEADERS },
    );
    if (!merRes.ok) throw new Error('Merchandise not found');
    const merData = await merRes.json();
    const merchandisePrice: number = merData.data?.price ?? 0;
    const merchandiseTitle: string = merData.data?.title ?? 'Merchandise';

    // ── 2. Fetch user's coin balance ───────────────────────────────────────
    const balRes = await fetch(
      `${STRAPI_URL}/coin-balances?filters[user][documentId][$eq]=${userDocumentId}&populate=user`,
      { headers: HEADERS },
    );
    const balData = await balRes.json();
    const coinBalance = balData.data?.[0] ?? null;
    const currentAmount: number = coinBalance?.amount ?? 0;

    if (currentAmount < merchandisePrice) {
      return NextResponse.json(
        {
          error: 'Insufficient coin balance',
          currentAmount,
          required: merchandisePrice,
        },
        { status: 400 },
      );
    }

    // ── 3. Create OrderItem ────────────────────────────────────────────────
    const now = new Date().toISOString();
    const orderRes = await fetch(`${STRAPI_URL}/order-items`, {
      method: 'POST',
      headers: HEADERS,
      body: JSON.stringify({
        data: {
          merchandise: merchandiseDocumentId,
          user: userDocumentId,
          quantity,
          size: size || null,
          province: province || null,
          city: city || null,
          postal_code: postal_code || null,
          full_address: full_address || null,
          order_status: 'pending',
          publishedAt: now,
        },
      }),
    });

    if (!orderRes.ok) {
      const errText = await orderRes.text();
      console.error('[Orders] Strapi create order-item failed:', errText);
      throw new Error('Failed to create order item');
    }
    const orderData = await orderRes.json();

    // ── 4. Deduct coin balance ─────────────────────────────────────────────
    const newAmount = currentAmount - merchandisePrice;

    if (coinBalance?.documentId) {
      await fetch(`${STRAPI_URL}/coin-balances/${coinBalance.documentId}`, {
        method: 'PUT',
        headers: HEADERS,
        body: JSON.stringify({ data: { amount: newAmount } }),
      });
    }

    // ── 5. Record CoinTransaction ──────────────────────────────────────────
    await fetch(`${STRAPI_URL}/coin-transactions`, {
      method: 'POST',
      headers: HEADERS,
      body: JSON.stringify({
        data: {
          type: 'debit',
          amount: merchandisePrice,
          source_type: 'merchandise',
          source_id: merchandiseDocumentId,
          note: `Purchase: ${merchandiseTitle}`,
          user: userDocumentId,
          publishedAt: now,
        },
      }),
    });

    return NextResponse.json({
      success: true,
      order: orderData.data,
      remainingBalance: newAmount,
    });
  } catch (error) {
    console.error('[Orders] Create failed:', error);
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 },
    );
  }
}
