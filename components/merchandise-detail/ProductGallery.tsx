/**
 * ProductGallery Component
 *
 * Image gallery for the merchandise detail page.
 * Shows a main product image with animated transitions when switching,
 * a 3D wishlist love button, and a row of clickable thumbnails.
 *
 * @param thumbnails          - Array of thumbnail image URLs
 * @param selectedImage       - Index of the currently displayed image
 * @param isImageLeaving      - Whether the exit animation is playing
 * @param isImageEntering     - Whether the enter animation is playing
 * @param onThumbnailClick    - Callback when a thumbnail is clicked
 */
'use client';

import Image from 'next/image';
import { shimmerBlur, darkBlur } from '@/utils/image';

interface ProductGalleryProps {
  thumbnails: string[];
  selectedImage: number;
  isImageLeaving: boolean;
  isImageEntering: boolean;
  onThumbnailClick: (index: number) => void;
}

export default function ProductGallery({
  thumbnails,
  selectedImage,
  isImageLeaving,
  isImageEntering,
  onThumbnailClick,
}: ProductGalleryProps) {
  return (
    <div className="w-full lg:w-1/2">
      {/* Main image */}
      <div className="relative rounded-2xl overflow-hidden aspect-square flex items-center justify-center bg-white/10 backdrop-blur-xs">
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
              isImageLeaving ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
            } ${isImageEntering ? 'character-enter-right' : ''}`}
          />
        </div>

        {/* 3D wishlist button */}
        <button className="absolute top-4 right-4 z-20 hover:scale-105 transition-all duration-300 cursor-pointer">
          <Image
            src="/assets/global/button_love.svg"
            alt="Wishlist"
            width={55}
            height={55}
          />
        </button>
      </div>

      {/* Thumbnail row */}
      <div className="flex gap-3 mt-4">
        {thumbnails.map((thumb, i) => (
          <button
            key={i}
            onClick={() => onThumbnailClick(i)}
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
  );
}
