'use client';
import { Footer, MerchandiseSection } from '@/components';
import { useState } from 'react';
import Link from 'next/link';
import { productThumbnails } from '@/data/dummy';
import { CheckoutModal } from '@/components/organisms/CheckoutModal';
import {
  ProductImageGallery,
  ProductInfo,
  ProductStickyBar,
  ShareModal,
  WaveDivider,
} from '@/components/merchandise';

/**
 * Merchandise detail page — displays product images, info, pricing,
 * and related merchandise. Manages checkout modal and share modal
 * state at the page level, delegating UI to extracted components.
 */
export default function MerchandiseDetail() {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);

  const thumbnails = productThumbnails;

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
          href="/creators/1"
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

      {/* Product Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-0 py-4 sm:py-8 mt-12">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          <ProductImageGallery thumbnails={thumbnails} />
          <ProductInfo
            onExchangeClick={() => setCheckoutOpen(true)}
            onShareClick={() => setShareModalOpen(true)}
          />
        </div>
      </section>

      {/* Green Wave Divider */}
      <WaveDivider />

      {/* Related Merchandise */}
      <section className="bg-white relative">
        <MerchandiseSection title="Related Merchandise" numberOfItems={4} />
      </section>

      {/* Footer */}
      <Footer />

      {/* Sticky Bottom Action Bar — mobile only */}
      <ProductStickyBar onExchangeClick={() => setCheckoutOpen(true)} />

      {/* Share Modal — mobile only */}
      <ShareModal
        open={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
      />
    </section>
  );
}
