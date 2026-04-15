'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Box, CircleIcon, Minus, PercentCircleIcon, Plus, Heart } from 'lucide-react';
import { Share2 } from 'lucide-react';
import { FaFireFlameCurved, FaInstagram, FaXTwitter } from 'react-icons/fa6';
import type { Merchandise } from '@/types/strapi';

/**
 * Product information panel with badges, pricing, quantity controls,
 * and action buttons. Displays product metadata (hot/stock/physical badges),
 * title, price with discount, creator link, description, quantity selector,
 * exchange button (desktop), and social share links (desktop).
 *
 * Wishlist state is owned by MerchandiseDetailClient and passed in as props.
 */

interface ProductInfoProps {
  merchandise?: Merchandise;
  onExchangeClick: () => void;
  onShareClick: () => void;
  selectedSize?: string;
  onSizeChange?: (size: string) => void;
  wishlisted?: boolean;
  wishlistLoading?: boolean;
  wishlistDisabled?: boolean;
  onWishlistToggle?: () => void;
}

export function ProductInfo({
  merchandise,
  onExchangeClick,
  onShareClick,
  selectedSize = '',
  onSizeChange,
  wishlisted = false,
  wishlistLoading = false,
  wishlistDisabled = false,
  onWishlistToggle,
}: ProductInfoProps) {
  const [quantity, setQuantity] = useState(1);

  // Use merchandise data if provided, otherwise fall back to defaults
  const title = merchandise?.title || 'Jacket Exclusive';
  const price = merchandise?.price || 20;
  const originalPrice = merchandise?.original_price || 26;
  const discount = merchandise?.discount || 20;
  const stock = merchandise?.stock || 12;
  const type = merchandise?.type || 'physical';
  const isHot = merchandise?.is_hot || false;
  const creatorName = merchandise?.creator?.name || 'Ryuu Nagato';
  const creatorDocumentId = merchandise?.creator?.documentId || '1';
  const chapterTitle = merchandise?.chapter?.title || 'Egghead Island';
  const availableSizes = merchandise?.sizes?.filter(Boolean) ?? [];
  const description =
    merchandise?.description ||
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and sc...";

  return (
    <div className="w-full lg:w-1/2 relative">
      {/* Badges row with share icon */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex flex-wrap items-center gap-2">
          {/* Hot badge */}
          {isHot && (
            <span className="bg-danger-bg py-1 px-3 rounded-full flex items-center gap-1">
              <FaFireFlameCurved
                size={14}
                className="text-white fill-danger"
              />
              <span className="text-danger text-xs font-bold">Hot</span>
            </span>
          )}
          {/* Stock badge */}
          {stock && stock > 0 && (
            <span className="bg-warning-bg py-1 px-3 rounded-full flex items-center gap-1">
              <CircleIcon className="text-warning fill-warning" size={12} />
              <p className="text-warning text-xs font-bold">{stock} Left</p>
            </span>
          )}
          {/* Type badge */}
          <span className="bg-info-bg py-1 px-3 rounded-full flex items-center gap-1">
            <Box size={14} className="text-white fill-info" />
            <span className="text-info text-xs font-bold">
              {type === 'physical' ? 'Physical' : 'Digital'}
            </span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          {/* Wishlist heart button — state from parent */}
          <button
            type="button"
            onClick={onWishlistToggle}
            disabled={wishlistDisabled || wishlistLoading}
            className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
              wishlisted
                ? 'bg-red-500 border-red-500 text-white'
                : 'border-white/30 text-white hover:bg-white/10'
            }`}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart size={16} className={wishlisted ? 'fill-white' : ''} />
          </button>
          {/* Share button — mobile only */}
          <button
            type="button"
            onClick={onShareClick}
            className="lg:hidden w-9 h-9 rounded-full border border-white/30 flex items-center justify-center text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Open share options"
          >
            <Share2 size={16} />
          </button>
        </div>
      </div>

      {/* Title */}
      <h1 className="font-dela-gothic-one text-2xl sm:text-3xl text-white mb-2">
        {title}
      </h1>

      {/* Price */}
      <div className="flex items-center gap-3 mb-3">
        <span className="font-bold text-xl text-white">{price} COIN</span>
        {originalPrice && originalPrice > price && (
          <>
            <span className="text-muted-light text-sm line-through">
              {originalPrice} Coin
            </span>
            {discount && discount > 0 && (
              <span className="bg-danger-bg rounded-full py-1 px-2 flex items-center gap-1">
                <PercentCircleIcon
                  className="text-white fill-danger"
                  size={16}
                />
                <p className="text-xs font-bold text-danger">{discount}%</p>
              </span>
            )}
          </>
        )}
      </div>

      {/* Creator */}
      <p className="text-sm text-white mb-4">
        By{' '}
        <Link
          href={`/creators/${creatorDocumentId}`}
          className="text-white font-bold hover:underline"
        >
          {creatorName}
        </Link>{' '}
        &nbsp;&nbsp; Chapter {chapterTitle}
      </p>

      {/* Description */}
      <p className="text-sm text-white leading-relaxed mb-6">
        {description}
      </p>

      {/* Sizes */}
      {availableSizes.length > 0 && (
        <div className="mb-6">
          <p className="text-sm font-semibold text-white mb-3">Size</p>
          <div className="flex flex-wrap items-center gap-2">
            {availableSizes.map((size) => {
              const isSelected = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => onSizeChange?.(size)}
                  className={`min-w-12 h-12 px-4 rounded-2xl text-lg font-bold border transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-white text-black border-brand shadow-[0_0_0_2px_rgba(115,76,255,0.6)]'
                      : 'bg-gray-100/90 text-black border-transparent hover:bg-white'
                  }`}
                  aria-pressed={isSelected}
                >
                  {size}
                </button>
              );
            })}
          </div>
        </div>
      )}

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
          onClick={onExchangeClick}
          disabled={availableSizes.length > 0 && !selectedSize}
          className="cursor-pointer hover:scale-105 transition-all duration-300 hidden md:inline-flex disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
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
  );
}
