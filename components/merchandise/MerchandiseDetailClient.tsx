'use client';
import { MerchandiseSection } from '@/components';
import { useState } from 'react';
import { Merchandise } from '@/types/strapi';
import { CheckoutModal } from '@/components/organisms/CheckoutModal';
import {
  ProductImageGallery,
  ProductInfo,
  ProductStickyBar,
  ShareModal,
  WaveDivider,
} from '@/components/merchandise';

interface MerchandiseDetailClientProps {
  merchandise: Merchandise | null;
  thumbnails: string[];
  relatedMerchandise: Merchandise[];
  userDocumentId: string | null;
  coinBalance: number;
  initialWishlisted?: boolean;
}

/**
 * Client component for merchandise detail page — handles modal state
 * for checkout and share modals. Receives user auth data as props.
 */
export function MerchandiseDetailClient({
  merchandise,
  thumbnails,
  relatedMerchandise,
  userDocumentId,
  coinBalance,
  initialWishlisted = false,
}: MerchandiseDetailClientProps) {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);

  if (!merchandise) {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-0 py-4 sm:py-8 mt-12">
        <div className="text-white text-center">
          <p className="text-lg">Merchandise not found</p>
        </div>
      </section>
    );
  }

  return (
    <>
      {/* Product Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-0 py-4 sm:py-8 mt-12">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          <ProductImageGallery thumbnails={thumbnails} />
          <ProductInfo
            merchandise={merchandise}
            onExchangeClick={() => setCheckoutOpen(true)}
            onShareClick={() => setShareModalOpen(true)}
            userDocumentId={userDocumentId}
            initialWishlisted={initialWishlisted}
          />
        </div>
      </section>

      {/* Green Wave Divider */}
      <WaveDivider />

      {/* Related Merchandise */}
      <section className="bg-white relative">
        <MerchandiseSection
          title="Related Merchandise"
          numberOfItems={4}
          merchandise={relatedMerchandise}
        />
      </section>

      {/* Sticky Bottom Action Bar — mobile only */}
      <ProductStickyBar onExchangeClick={() => setCheckoutOpen(true)} />

      {/* Share Modal — mobile only */}
      <ShareModal
        open={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
      />

      {/* Checkout Modal — passes real merchandise + user data */}
      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
        merchandise={merchandise}
        userDocumentId={userDocumentId}
        coinBalance={coinBalance}
      />
    </>
  );
}
