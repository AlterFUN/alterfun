/**
 * ProductInfo Component
 *
 * Right column of the merchandise detail page showing:
 * - Status badges (Hot, Stock, Physical)
 * - Mobile share button
 * - Product title, price with discount, creator link
 * - Description text
 * - Quantity selector with +/- buttons
 * - Desktop exchange button and social share links
 *
 * @param quantity          - Current quantity value
 * @param onQuantityChange  - Callback to update quantity
 * @param onCheckout        - Callback to open checkout modal
 * @param onShareOpen       - Callback to open mobile share modal
 */
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Box, CircleIcon, Minus, PercentCircleIcon, Plus, Share2 } from 'lucide-react';
import { FaFireFlameCurved, FaInstagram, FaXTwitter } from 'react-icons/fa6';

interface ProductInfoProps {
  quantity: number;
  onQuantityChange: (qty: number) => void;
  onCheckout: () => void;
  onShareOpen: () => void;
}

export default function ProductInfo({
  quantity,
  onQuantityChange,
  onCheckout,
  onShareOpen,
}: ProductInfoProps) {
  return (
    <div className="w-full lg:w-1/2 relative">
      {/* Badges row with mobile share icon */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="bg-danger-bg py-1 px-3 rounded-full flex items-center gap-1">
            <FaFireFlameCurved size={14} className="text-white fill-danger" />
            <span className="text-danger text-xs font-bold">Hot</span>
          </span>
          <span className="bg-warning-bg py-1 px-3 rounded-full flex items-center gap-1">
            <CircleIcon className="text-warning fill-warning" size={12} />
            <p className="text-warning text-xs font-bold">12 Left</p>
          </span>
          <span className="bg-info-bg py-1 px-3 rounded-full flex items-center gap-1">
            <Box size={14} className="text-white fill-info" />
            <span className="text-info text-xs font-bold">Physical</span>
          </span>
        </div>
        <button
          type="button"
          onClick={onShareOpen}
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
        <span className="text-muted-light text-sm line-through">26 Coin</span>
        <span className="bg-danger-bg rounded-full py-1 px-2 flex items-center gap-1">
          <PercentCircleIcon className="text-white fill-danger" size={16} />
          <p className="text-xs font-bold text-danger">20%</p>
        </span>
      </div>

      {/* Creator */}
      <p className="text-sm text-white mb-4">
        By{' '}
        <Link href="/creators/1" className="text-white font-bold hover:underline">
          Ryuu Nagato
        </Link>{' '}
        &nbsp;&nbsp; Chapter Egghead Island
      </p>

      {/* Description */}
      <p className="text-sm text-white leading-relaxed mb-6">
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry. Lorem Ipsum has been the industry&apos;s standard dummy text
        ever since the 1500s, when an unknown printer took a galley of type and
        sc...
      </p>

      {/* Quantity selector + desktop exchange button */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex items-center border border-gray-200 rounded-full overflow-hidden">
          <button
            onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
            className="w-10 h-10 flex items-center justify-center text-muted hover:bg-gray-100 transition-colors cursor-pointer text-lg font-bold"
          >
            <Minus size={16} className="text-white" />
          </button>
          <span className="w-10 h-10 flex items-center justify-center text-sm font-bold text-white border-x border-gray-200">
            {quantity}
          </span>
          <button
            onClick={() => onQuantityChange(quantity + 1)}
            className="w-10 h-10 flex items-center justify-center text-muted hover:bg-gray-100 transition-colors cursor-pointer text-lg font-bold"
          >
            <Plus size={16} className="text-white" />
          </button>
        </div>

        <button
          onClick={onCheckout}
          className="cursor-pointer hover:scale-105 transition-all duration-300 hidden md:inline-flex"
        >
          <Image
            src="/assets/merchandise/exchange_button.svg"
            alt="Exchange"
            width={200}
            height={200}
          />
        </button>
      </div>

      {/* Desktop share links */}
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
