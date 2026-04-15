'use client';
import { MerchandiseSection } from '@/components';
import { useEffect, useState } from 'react';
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
  thumbnails?: string[];
  relatedMerchandise: Merchandise[];
  userDocumentId: string | null;
  coinBalance: number;
  initialWishlisted?: boolean;
}

/**
 * Client component for merchandise detail page — owns the canonical wishlist
 * state and distributes it to every child that renders a wishlist button
 * (ProductInfo, ProductImageGallery, ProductStickyBar).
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
  const [selectedSize, setSelectedSize] = useState('');

  // ── Canonical wishlist state (single source of truth) ──────────────────
  const [wishlisted, setWishlisted] = useState(initialWishlisted);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  useEffect(() => {
    const sizes = merchandise?.sizes?.filter(Boolean) ?? [];
    if (!sizes.length) {
      setSelectedSize('');
      return;
    }

    setSelectedSize((prev) => (prev && sizes.includes(prev) ? prev : sizes[0]));
  }, [merchandise]);

  const handleWishlistToggle = async () => {
    if (!merchandise?.documentId || !userDocumentId || wishlistLoading) return;
    setWishlisted((prev) => !prev); // optimistic update
    setWishlistLoading(true);
    try {
      const res = await fetch('/api/merchandise-wishlist/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          merchandiseDocumentId: merchandise.documentId,
          userDocumentId,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setWishlisted(data.wishlisted);
      } else {
        setWishlisted((prev) => !prev); // revert on failure
      }
    } catch {
      setWishlisted((prev) => !prev); // revert on error
    } finally {
      setWishlistLoading(false);
    }
  };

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
          <ProductImageGallery
            thumbnails={thumbnails}
            wishlisted={wishlisted}
            wishlistLoading={wishlistLoading}
            wishlistDisabled={!userDocumentId}
            onWishlistToggle={handleWishlistToggle}
          />
          <ProductInfo
            merchandise={merchandise}
            onExchangeClick={() => setCheckoutOpen(true)}
            onShareClick={() => setShareModalOpen(true)}
            selectedSize={selectedSize}
            onSizeChange={setSelectedSize}
            wishlisted={wishlisted}
            wishlistLoading={wishlistLoading}
            wishlistDisabled={!userDocumentId}
            onWishlistToggle={handleWishlistToggle}
          />
        </div>
      </section>

      {/* Green Wave Divider */}
      <WaveDivider />

      {/* Related Merchandise */}
      <section className="bg-white relative">
        <MerchandiseSection
          title="Related Merchandise"
          // numberOfItems={4}
          merchandise={relatedMerchandise}
        />
      </section>

      {/* Sticky Bottom Action Bar — mobile only */}
      <ProductStickyBar
        onExchangeClick={() => setCheckoutOpen(true)}
        wishlisted={wishlisted}
        wishlistLoading={wishlistLoading}
        wishlistDisabled={!userDocumentId}
        onWishlistToggle={handleWishlistToggle}
      />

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
        selectedSize={selectedSize}
        onSelectedSizeChange={setSelectedSize}
      />
    </>
  );
}
