/**
 * Merchandise Detail Page
 *
 * Shows a single merchandise product with:
 * - Product image gallery with animated thumbnail switching
 * - Product info (badges, price, quantity selector, description)
 * - Green wave divider
 * - Related merchandise section
 * - Mobile sticky action bar (wishlist + exchange)
 * - Mobile share modal
 * - Checkout modal
 *
 * Components from @/components/merchandise-detail handle the UI sections.
 */
'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Footer, MerchandiseSection } from '@/components';
import { productThumbnails } from '@/data/dummy';
import { CheckoutModal } from '@/components/organisms/CheckoutModal';
import {
  ProductGallery,
  ProductInfo,
  MerchandiseShareModal,
  MerchandiseMobileStickyBar,
} from '@/components/merchandise-detail';

export default function MerchandiseDetail() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isImageLeaving, setIsImageLeaving] = useState(false);
  const [isImageEntering, setIsImageEntering] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const imageExitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const imageEnterTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const thumbnails = productThumbnails;

  useEffect(() => {
    return () => {
      if (imageExitTimerRef.current) clearTimeout(imageExitTimerRef.current);
      if (imageEnterTimerRef.current) clearTimeout(imageEnterTimerRef.current);
    };
  }, []);

  /** Handles thumbnail click with exit/enter animation sequence */
  const handleThumbnailClick = (index: number) => {
    if (index === selectedImage) return;

    if (imageExitTimerRef.current) clearTimeout(imageExitTimerRef.current);
    if (imageEnterTimerRef.current) clearTimeout(imageEnterTimerRef.current);

    setIsImageEntering(false);
    setIsImageLeaving(true);

    imageExitTimerRef.current = setTimeout(() => {
      setSelectedImage(index);
      setIsImageLeaving(false);
      setIsImageEntering(true);

      imageEnterTimerRef.current = setTimeout(() => {
        setIsImageEntering(false);
      }, 300);
    }, 170);
  };

  return (
    <section
      className="bg-white font-sans w-full relative p-0"
      style={{
        backgroundImage: 'url(/assets/merchandise/background.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="bg-black/80 h-full w-full absolute px-4" />

      {/* Spacer for fixed navbar */}
      <div className="h-20" />

      {/* Back navigation */}
      <div className="px-4 sm:px-8 py-3">
        <Link
          href="/creators/1"
          className="flex items-center gap-1 text-sm text-white hover:text-brand transition-colors font-medium"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m15 18-6-6 6-6" />
          </svg>
          Back to Creator Page
        </Link>
      </div>

      {/* Product hero — gallery + info */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-4 sm:py-8">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          <ProductGallery
            thumbnails={thumbnails}
            selectedImage={selectedImage}
            isImageLeaving={isImageLeaving}
            isImageEntering={isImageEntering}
            onThumbnailClick={handleThumbnailClick}
          />
          <ProductInfo
            quantity={quantity}
            onQuantityChange={setQuantity}
            onCheckout={() => setCheckoutOpen(true)}
            onShareOpen={() => setShareModalOpen(true)}
          />
        </div>
      </section>

      {/* Green wave divider */}
      <div className="w-full overflow-hidden leading-0">
        <svg
          viewBox="0 0 1440 120"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-20 sm:h-25 md:h-30"
        >
          <path
            d="M0,80 C360,120 720,40 1080,80 C1260,100 1380,90 1440,80 L1440,120 L0,120 Z"
            fill="#019455"
          />
        </svg>
      </div>

      {/* Related merchandise */}
      <section className="bg-white relative">
        <MerchandiseSection title="Related Merchandise" numberOfItems={4} />
      </section>

      <Footer />

      {/* Mobile sticky action bar */}
      <MerchandiseMobileStickyBar
        wishlisted={wishlisted}
        onToggleWishlist={() => setWishlisted((v) => !v)}
        onCheckout={() => setCheckoutOpen(true)}
      />

      {/* Mobile share modal */}
      <MerchandiseShareModal
        open={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
      />

      {/* Checkout modal */}
      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
      />
    </section>
  );
}
