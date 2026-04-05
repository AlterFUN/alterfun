import { MerchandiseDetailClient } from '@/components/merchandise/MerchandiseDetailClient';
import {
  getCoinBalancesByUser,
  getMerchandise,
  getMerchandiseById,
  getMerchandiseWishlistByUser,
  getRegisteredUserByEmail,
  getStrapiMediaUrl,
} from '@/lib/strapi';
import { auth } from '@/server/auth';
import Link from 'next/link';

interface MerchandiseDetailPageProps {
  params: Promise<{ id: string }>;
}

/**
 * Merchandise detail page — server component that fetches product data,
 * the authenticated user's documentId, and their coin balance from Strapi.
 * Passes all data to MerchandiseDetailClient for modal state management.
 */
export default async function MerchandiseDetail({
  params,
}: MerchandiseDetailPageProps) {
  const { id } = await params;

  // Fetch product + related in parallel with user session
  const [session, merchandiseRes, allMerchandiseRes] = await Promise.all([
    auth(),
    getMerchandiseById(id),
    getMerchandise(),
  ]);

  const merchandise = merchandiseRes.data;
  const allMerchandise = allMerchandiseRes.data || [];

  const thumbnails = merchandise?.images?.map((img) => getStrapiMediaUrl(img));
  const creatorDocumentId = merchandise?.creator?.documentId || '1';

  // ── User auth data ──────────────────────────────────────────────────────
  let userDocumentId: string | null = null;
  let coinBalance = 0;
  let initialWishlisted = false;

  if (session?.user?.email) {
    const usersRes = await getRegisteredUserByEmail(session.user.email);
    const registeredUser = usersRes.data?.[0];
    userDocumentId = registeredUser?.documentId ?? null;

    if (userDocumentId) {
      const [balancesRes, wishlistRes] = await Promise.all([
        getCoinBalancesByUser(userDocumentId),
        getMerchandiseWishlistByUser(userDocumentId),
      ]);
      const balanceEntry = balancesRes.data?.[0];
      coinBalance = balanceEntry?.amount ?? 0;

      // Check if this specific merchandise is in the user's wishlist
      initialWishlisted = (wishlistRes.data ?? []).some(
        (b) => b.merchandise?.documentId === id,
      );
    }
  }

  return (
    <section
      className="bg-white font-sans w-full relative p-0"
      style={{
        backgroundImage: 'url(/assets/merchandise/background.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="bg-black/80 h-full w-full absolute px-4" />

      {/* Spacer for fixed navbar */}
      <div className="h-20" />

      {/* Back to Creator Page */}
      <div className="px-4 py-3 relative md:hidden">
        <Link
          href={`/creators/${creatorDocumentId}`}
          className="flex items-center gap-1 text-sm text-white hover:text-brand transition-colors font-medium"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
          Back to Creator Page
        </Link>
      </div>

      {/* Product Hero — client component handles modal state */}
      <MerchandiseDetailClient
        merchandise={merchandise}
        thumbnails={thumbnails}
        relatedMerchandise={allMerchandise}
        userDocumentId={userDocumentId}
        coinBalance={coinBalance}
        initialWishlisted={initialWishlisted}
      />
    </section>
  );
}
