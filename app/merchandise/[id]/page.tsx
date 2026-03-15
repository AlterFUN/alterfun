'use client';
import Image from 'next/image';
import { Footer, MerchandiseSection } from '@/components';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { productThumbnails } from '@/data/dummy';
import { CheckoutModal } from '@/components/organisms/CheckoutModal';
import { Box, CircleIcon, Minus, PercentCircleIcon, Plus } from 'lucide-react';
import { Share2, X } from 'lucide-react';
import { shimmerBlur, darkBlur } from '@/utils/image';
import { FaFireFlameCurved, FaInstagram, FaXTwitter } from 'react-icons/fa6';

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
      if (imageExitTimerRef.current) {
        clearTimeout(imageExitTimerRef.current);
      }
      if (imageEnterTimerRef.current) {
        clearTimeout(imageEnterTimerRef.current);
      }
    };
  }, []);

  const handleThumbnailClick = (index: number) => {
    if (index === selectedImage) {
      return;
    }

    if (imageExitTimerRef.current) {
      clearTimeout(imageExitTimerRef.current);
    }
    if (imageEnterTimerRef.current) {
      clearTimeout(imageEnterTimerRef.current);
    }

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
        backgroundImage: 'url(/assets/merchandise/background.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="bg-black/80 h-full w-full absolute px-4" />

      {/* Spacer for fixed navbar */}
      <div className="h-20" />

      {/* Back to Creator Page */}
      <div className="px-4 sm:px-8 py-3">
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
      <section className="max-w-7xl mx-auto px-4 sm:px-8 py-4 sm:py-8">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Left — Product Image Gallery */}
          <div className="w-full lg:w-1/2">
            {/* Main Image */}
            <div className="relative rounded-2xl overflow-hidden aspect-square flex items-center justify-center bg-white/10 backdrop-blur-xs">
              {/* Background landscape */}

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
                  className={`object-contain w-full h-full drop-shadow-2xl transition-all duration-200 ease-out ${
                    isImageLeaving
                      ? 'opacity-0 scale-95'
                      : 'opacity-100 scale-100'
                  } ${isImageEntering ? 'character-enter-right' : ''}`}
                />
              </div>
              {/* 3D icon love */}
              <button className="absolute top-4 right-4 z-20 hover:scale-105 transition-all duration-300 cursor-pointer">
                <Image
                  src="/assets/global/button_love.svg"
                  alt="Wishlist"
                  width={55}
                  height={55}
                />
              </button>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3 mt-4">
              {thumbnails.map((thumb, i) => (
                <button
                  key={i}
                  onClick={() => handleThumbnailClick(i)}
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
          <div className="w-full lg:w-1/2 relative">
            {/* Badges row with share icon */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex flex-wrap items-center gap-2">
                {/* Hot badge */}
                <span className="bg-danger-bg py-1 px-3 rounded-full flex items-center gap-1">
                  <FaFireFlameCurved
                    size={14}
                    className="text-white fill-danger"
                  />
                  <span className="text-danger text-xs font-bold">Hot</span>
                </span>
                {/* Stock badge */}
                <span className="bg-warning-bg py-1 px-3 rounded-full flex items-center gap-1">
                  <CircleIcon className="text-warning fill-warning" size={12} />
                  <p className="text-warning text-xs font-bold">12 Left</p>
                </span>
                {/* Physical badge */}
                <span className="bg-info-bg py-1 px-3 rounded-full flex items-center gap-1">
                  <Box size={14} className="text-white fill-info" />
                  <span className="text-info text-xs font-bold">Physical</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShareModalOpen(true)}
                className="lg:hidden w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Open share options"
              >
                <Share2 size={16} />
              </button>
            </div>

            {/* Title */}
            <h1 className="font-dela-gothic-one text-2xl sm:text-3xl text-white mb-2">
              Jacket Exclusive
            </h1>

            {/* Price */}
            <div className="flex items-center gap-3 mb-3">
              <span className="font-bold text-xl text-white">20 COIN</span>
              <span className="text-muted-light text-sm line-through">
                26 Coin
              </span>
              <span className="bg-danger-bg rounded-full py-1 px-2 flex items-center gap-1">
                <PercentCircleIcon
                  className="text-white fill-danger"
                  size={16}
                />
                <p className="text-xs font-bold text-danger">20%</p>
              </span>
            </div>

            {/* Creator */}
            <p className="text-sm text-white mb-4">
              By{' '}
              <Link
                href="/creators/1"
                className="text-white font-bold hover:underline"
              >
                Ryuu Nagato
              </Link>{' '}
              &nbsp;&nbsp; Chapter Egghead Island
            </p>

            {/* Description */}
            <p className="text-sm text-white leading-relaxed mb-6">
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
                  <Minus size={16} className="text-white" />
                </button>
                <span className="w-10 h-10 flex items-center justify-center text-sm font-bold text-white border-x border-gray-200">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="w-10 h-10 flex items-center justify-center text-muted hover:bg-gray-100 transition-colors cursor-pointer text-lg font-bold"
                >
                  <Plus size={16} className="text-white" />
                </button>
              </div>

              {/* Desktop Exchange button (hidden on mobile — shown in sticky bar) */}
              <button
                onClick={() => setCheckoutOpen(true)}
                className="cursor-pointer hover:scale-105 transition-all duration-300 hidden md:inline-flex"
              >
                <Image
                  src={'/assets/merchandise/exchange_button.svg'}
                  alt="Exchange"
                  width={200}
                  height={200}
                />
              </button>
            </div>

            <div className="hidden lg:block pt-3 border-t border-white/30">
              <p className="text-white text-sm mb-2">Share Merchandise</p>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  className="w-9 h-9 rounded-lg bg-white text-black flex items-center justify-center hover:opacity-90 transition-opacity cursor-pointer"
                  aria-label="Share on X"
                >
                  <FaXTwitter size={14} />
                </button>
                <button
                  type="button"
                  className="w-9 h-9 rounded-lg bg-white text-black flex items-center justify-center hover:opacity-90 transition-opacity cursor-pointer"
                  aria-label="Share on Instagram"
                >
                  <FaInstagram size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Green Wave Divider */}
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

      {/* Related Merchandise */}
      <section className="bg-white relative">
        <MerchandiseSection title="Related Merchandise" numberOfItems={4} />
      </section>

      {/* Footer */}
      <Footer />

      {/* Sticky Bottom Action Bar — mobile only */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white border-t border-gray-100 px-4 py-3 flex items-center gap-3">
        {/* Wishlist button */}
        <button
          onClick={() => setWishlisted((v) => !v)}
          className={`w-12 h-12  flex items-center justify-center transition-all cursor-pointer shrink-0 ${
            wishlisted
              ? 'border-danger bg-danger-bg'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <Image
            src="/assets/global/button_love.svg"
            alt="Wishlist"
            width={44}
            height={44}
          />
        </button>

        {/* Exchange button */}
        <button
          onClick={() => setCheckoutOpen(true)}
          className="relative flex-1 h-12 cursor-pointer group overflow-hidden rounded-full"
        >
          <Image
            src={'/assets/merchandise/exchange_button.svg'}
            alt="Exchange"
            width={400}
            height={80}
            // fill
            className="w-full h-12"
          />
        </button>
      </div>
      {/* Share Modal — mobile only */}
      {shareModalOpen && (
        <div className="fixed inset-0 z-60 lg:hidden">
          <button
            type="button"
            aria-label="Close share modal"
            onClick={() => setShareModalOpen(false)}
            className="absolute inset-0 bg-black/60"
          />

          <div className="absolute inset-x-3 bottom-8 bg-white rounded-3xl border-4 border-brand overflow-hidden">
            <div className="relative px-5 pt-4 pb-3 border-b border-gray-200">
              <h3 className="text-center text-black font-bold">Share</h3>
              <button
                type="button"
                onClick={() => setShareModalOpen(false)}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md bg-brand text-white flex items-center justify-center cursor-pointer"
                aria-label="Close share modal"
              >
                <X size={14} />
              </button>
            </div>

            <div className="p-4 space-y-2">
              <button
                type="button"
                className="w-full flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-gray-100 transition-colors"
              >
                <span className="w-5 h-5 rounded-full border border-gray-300 flex items-center justify-center text-[11px] font-bold text-black">
                  X
                </span>
                <span className="text-sm text-black font-medium">Twitter</span>
              </button>

              <button
                type="button"
                className="w-full flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-gray-100 transition-colors"
              >
                <span className="w-5 h-5 rounded-full border border-gray-300 flex items-center justify-center text-black">
                  <FaInstagram size={12} />
                </span>
                <span className="text-sm text-black font-medium">
                  Instagram
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      <CheckoutModal
        open={checkoutOpen}
        onClose={() => setCheckoutOpen(false)}
      />
    </section>
  );
}
