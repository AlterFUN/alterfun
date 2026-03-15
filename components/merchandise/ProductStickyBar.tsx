'use client';
import Image from 'next/image';
import { useState } from 'react';

/**
 * Mobile-only fixed bottom action bar with wishlist and exchange buttons.
 * Sticks to the bottom of the viewport on small screens (md:hidden).
 */

interface ProductStickyBarProps {
  onExchangeClick: () => void;
}

export function ProductStickyBar({ onExchangeClick }: ProductStickyBarProps) {
  const [wishlisted, setWishlisted] = useState(false);

  return (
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
        onClick={onExchangeClick}
        className="relative flex-1 h-12 cursor-pointer group overflow-hidden rounded-full"
      >
        <Image
          src={'/assets/merchandise/exchange_button.svg'}
          alt="Exchange"
          width={400}
          height={80}
          className="w-full h-12"
        />
      </button>
    </div>
  );
}
