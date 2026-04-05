'use client';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { shimmerBlur, darkBlur } from '@/utils/image';
import { WishlistButton } from '@/components/atoms/WishlistButton';

/**
 * Product image gallery with animated thumbnail selection and wishlist button.
 * Displays a main product image with enter/exit transitions when switching
 * between thumbnails, plus a strip of clickable thumbnail previews.
 */

interface ProductImageGalleryProps {
  thumbnails?: string[];
  wishlisted?: boolean;
  wishlistLoading?: boolean;
  wishlistDisabled?: boolean;
  onWishlistToggle?: () => void;
}

export function ProductImageGallery({
  thumbnails = [],
  wishlisted = false,
  wishlistLoading = false,
  wishlistDisabled = false,
  onWishlistToggle,
}: ProductImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isImageLeaving, setIsImageLeaving] = useState(false);
  const [isImageEntering, setIsImageEntering] = useState(false);
  const imageExitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const imageEnterTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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
    <div className="w-full lg:w-1/2">
      {/* Main Image */}
      <div className="relative rounded-2xl overflow-hidden aspect-square flex items-center justify-center bg-white/10 backdrop-blur-xs">
        {/* Product overlay */}
        <div className="relative z-10 w-[70%] h-[70%]">
          <Image
            src={thumbnails?.[selectedImage]}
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
        {/* 3D icon love — connected to real wishlist state */}
        <WishlistButton
          size={55}
          className="absolute top-4 right-4 z-20"
          wishlisted={wishlisted}
          loading={wishlistLoading}
          disabled={wishlistDisabled} //when user is not logged in, disable the button and show tooltip on hover
          onToggle={onWishlistToggle}
        />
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
  );
}
