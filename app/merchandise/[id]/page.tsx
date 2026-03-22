import { Footer } from '@/components';
import Link from 'next/link';
import { getMerchandiseById, getMerchandise, getStrapiMediaUrl, STRAPI_MEDIA_URL } from '@/lib/strapi';
import { CheckoutModal } from '@/components/organisms/CheckoutModal';
import {
  ProductImageGallery,
  ProductInfo,
  ProductStickyBar,
  ShareModal,
  WaveDivider,
} from '@/components/merchandise';
import { MerchandiseDetailClient } from '@/components/merchandise/MerchandiseDetailClient';

interface MerchandiseDetailPageProps {
  params: Promise<{ id: string }>;
}

/**
 * Merchandise detail page — server component that fetches product data
 * and related merchandise from Strapi, passes to client component for
 * modal state management.
 */
export default async function MerchandiseDetail({
  params,
}: MerchandiseDetailPageProps) {
  const { id } = await params;

  // Fetch the specific merchandise item
  const merchandiseRes = await getMerchandiseById(id);
  const merchandise = merchandiseRes.data;

  // Fetch related merchandise (same chapter or creator)
  const allMerchandiseRes = await getMerchandise();
  const allMerchandise = allMerchandiseRes.data || [];

  const relatedMerchandise = allMerchandise
    .filter((item) => item.documentId !== id)
    .filter(
      (item) =>
        item.chapter?.documentId === merchandise?.chapter?.documentId ||
        item.creator?.documentId === merchandise?.creator?.documentId
    )
    .slice(0, 4);

  // Extract image URLs from merchandise using getStrapiMediaUrl
  const thumbnails = merchandise?.images?.map((img) => getStrapiMediaUrl(img)) || [
    '/images/placeholder.svg',
  ];

  const creatorDocumentId = merchandise?.creator?.documentId || '1';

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

      {/* Product Hero Section — Client component handles modal state */}
      <MerchandiseDetailClient
        merchandise={merchandise}
        thumbnails={thumbnails}
        relatedMerchandise={relatedMerchandise}
      />

      {/* Footer */}
      <Footer />
    </section>
  );
}
