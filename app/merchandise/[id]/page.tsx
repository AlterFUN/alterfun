'use client';
import Image from 'next/image';
import { Footer, MerchandiseCard } from '@/components';
import { useState } from 'react';
import Link from 'next/link';
import { productThumbnails } from '@/data/dummy';
import { CheckoutModal } from '@/components/organisms/CheckoutModal';
import { Heart, Share2 } from 'lucide-react';
import { shimmerBlur, darkBlur } from '@/utils/image';

export default function MerchandiseDetail() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);

  const thumbnails = productThumbnails;

  return (
    <div className="bg-white font-sans min-h-screen pb-24 lg:pb-0">
      {/* Spacer for fixed navbar */}
      <div className="h-20" />

      {/* Back to Creator Page */}
      <div className="px-4 sm:px-8 py-3">
        <Link
          href="/creators/1"
          className="flex items-center gap-1 text-sm text-muted hover:text-brand transition-colors font-medium"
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
      <section className="max-w-6xl mx-auto px-4 sm:px-8 py-4 sm:py-8">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Left — Product Image Gallery */}
          <div className="w-full lg:w-1/2">
            {/* Main Image */}
            <div className="relative rounded-2xl overflow-hidden aspect-square flex items-center justify-center">
              {/* Background landscape */}
              <Image
                src="/images/merchandise_hero_bg.jpg"
                alt="Background"
                fill
                priority
                quality={80}
                placeholder="blur"
                blurDataURL={darkBlur}
                className="object-cover"
              />
              {/* Product overlay */}
              <div className="relative z-10 w-[70%] h-[70%]">
                <Image
                  src={thumbnails[selectedImage]}
                  alt="Product"
                  width={400}
                  height={400}
                  quality={80}
                  loading="lazy"
                  placeholder="blur"
                  blurDataURL={shimmerBlur}
                  className="object-contain w-full h-full drop-shadow-2xl"
                />
              </div>
              {/* 3D icon */}
              <button className="absolute top-4 right-4 z-20 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2"
                >
                  <path d="M12 2L2 7l10 5 10-5-10-5z" />
                  <path d="M2 17l10 5 10-5" />
                  <path d="M2 12l10 5 10-5" />
                </svg>
              </button>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3 mt-4">
              {thumbnails.map((thumb, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    selectedImage === i
                      ? 'border-brand shadow-lg shadow-brand/20'
                      : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  <Image
                    src={thumb}
                    alt={`Thumbnail ${i + 1}`}
                    fill
                    quality={80}
                    loading="lazy"
                    placeholder="blur"
                    blurDataURL={darkBlur}
                    className="object-cover bg-brand-darker"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right — Product Info */}
          <div className="w-full lg:w-1/2">
            {/* Badges row with share icon */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex flex-wrap items-center gap-2">
                {/* Physical badge */}
                <span className="bg-info-bg py-1 px-3 rounded-full flex items-center gap-1">
                  <Image
                    src="/images/box.svg"
                    alt="Physical"
                    width={14}
                    height={14}
                    quality={80}
                    loading="lazy"
                    placeholder="blur"
                    blurDataURL={shimmerBlur}
                  />
                  <span className="text-info text-xs font-bold">
                    Physical
                  </span>
                </span>
                {/* Hot badge */}
                <span className="bg-danger-bg py-1 px-3 rounded-full flex items-center gap-1">
                  <Image
                    src="/images/fire.svg"
                    alt="Hot"
                    width={14}
                    height={14}
                    quality={80}
                    loading="lazy"
                    placeholder="blur"
                    blurDataURL={shimmerBlur}
                  />
                  <span className="text-danger text-xs font-bold">Hot</span>
                </span>
                {/* Stock badge */}
                <span className="bg-warning-bg py-1 px-3 rounded-full flex items-center gap-1">
                  <Image
                    src="/images/dot.svg"
                    alt="Stock"
                    width={14}
                    height={14}
                    quality={80}
                    loading="lazy"
                    placeholder="blur"
                    blurDataURL={shimmerBlur}
                  />
                  <span className="text-warning text-xs font-bold">
                    12 Left
                  </span>
                </span>
              </div>
              {/* Share icon */}
              <button className="w-9 h-9 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer">
                <Share2 size={16} className="text-muted" />
              </button>
            </div>

            {/* Title */}
            <h1 className="font-dela-gothic-one text-2xl sm:text-3xl text-black mb-2">
              Jacket Exclusive
            </h1>

            {/* Price */}
            <div className="flex items-center gap-3 mb-3">
              <span className="font-bold text-xl text-black">200k COIN</span>
              <span className="text-muted-light text-sm line-through">
                260 Coin
              </span>
              <span className="bg-danger-bg rounded-full py-1 px-2 flex items-center gap-1">
                <Image
                  src="/images/discount.svg"
                  alt="Discount"
                  width={14}
                  height={14}
                  quality={80}
                  loading="lazy"
                  placeholder="blur"
                  blurDataURL={shimmerBlur}
                />
                <span className="text-danger text-xs font-bold">20%</span>
              </span>
            </div>

            {/* Creator */}
            <p className="text-sm text-muted mb-4">
              By{' '}
              <Link
                href="/creators/1"
                className="text-muted font-bold hover:underline"
              >
                Ryuu Nagato
              </Link>{' '}
              &nbsp;&nbsp; Chapter Egghead Island
            </p>

            {/* Description */}
            <p className="text-sm text-muted leading-relaxed mb-6">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry&apos;s standard dummy
              text ever since the 1500s, when an unknown printer took a galley
              of type and sc...
            </p>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border border-gray-200 rounded-full overflow-hidden">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center text-muted hover:bg-gray-100 transition-colors cursor-pointer text-lg font-bold"
                >
                  −
                </button>
                <span className="w-10 h-10 flex items-center justify-center text-sm font-bold text-black border-x border-gray-200">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-10 h-10 flex items-center justify-center text-muted hover:bg-gray-100 transition-colors cursor-pointer text-lg font-bold"
                >
                  +
                </button>
              </div>

              {/* Desktop Exchange button (hidden on mobile — shown in sticky bar) */}
              <button
                onClick={() => setCheckoutOpen(true)}
                className="hidden lg:flex bg-success text-white font-bold text-sm px-8 py-3 rounded-full hover:bg-success-hover transition-colors cursor-pointer flex-1 max-w-[200px] items-center justify-center"
              >
                Exchange
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Green Wave Divider */}
      <div className="w-full overflow-hidden leading-[0]">
        <svg
          viewBox="0 0 1440 120"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-[80px] sm:h-[100px] md:h-[120px]"
        >
          <path
            d="M0,80 C360,120 720,40 1080,80 C1260,100 1380,90 1440,80 L1440,120 L0,120 Z"
            fill="#019455"
          />
        </svg>
      </div>

      {/* Related Merchandise */}
      <section className="bg-white px-4 sm:px-8 md:px-16 lg:px-20 py-8 sm:py-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-dela-gothic-one text-lg sm:text-xl md:text-2xl text-black">
              Related Merchandise
            </h2>
            <Link
              href="/merchandise"
              className="text-muted-light text-sm font-bold hover:text-brand transition-colors cursor-pointer"
            >
              View All
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            <MerchandiseCard id="1" />
            <MerchandiseCard id="2" />
            <MerchandiseCard id="3" />
            <MerchandiseCard id="4" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Sticky Bottom Action Bar — mobile only */}
      <div className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-white border-t border-gray-100 px-4 py-3 flex items-center gap-3">
        {/* Wishlist button */}
        <button
          onClick={() => setWishlisted((v) => !v)}
          className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer flex-shrink-0 ${
            wishlisted
              ? 'border-danger bg-danger-bg'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <Heart
            size={20}
            className={wishlisted ? 'text-danger fill-danger' : 'text-muted'}
          />
        </button>

        {/* Exchange button */}
        <button
          onClick={() => setCheckoutOpen(true)}
          className="relative flex-1 h-12 cursor-pointer group overflow-hidden rounded-full"
        >
          {/* Green diamonds */}
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-accent text-lg z-10 pointer-events-none">
            ✦
          </span>
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-accent text-lg z-10 pointer-events-none">
            ✦
          </span>
          {/* Gradient bg */}
          <div
            className="absolute inset-0 rounded-full transition-opacity group-hover:opacity-90 pointer-events-none"
            style={{
              background: 'linear-gradient(90deg, #2b076e 0%, #844dff 100%)',
            }}
          />
          <span className="relative z-10 text-white font-bold text-sm pointer-events-none">
            Exchange
          </span>
        </button>
      </div>

      {/* Checkout Modal */}
      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
      />
    </div>
  );
}
