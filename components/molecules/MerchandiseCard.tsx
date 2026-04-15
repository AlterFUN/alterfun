import { ElementFrame } from '@/components/atoms/ElementFrame';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type { Merchandise } from '@/types/strapi';
import { Box, CircleIcon, PercentCircleIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { FaFireFlameCurved } from 'react-icons/fa6';

interface MerchandiseCardProps {
  id?: string | number;
  widthMobile?: number;
  merchandise?: Merchandise;
  selectedSize?: string | null;
  priority?: boolean;
}

export const MerchandiseCard = ({
  id = '1',
  widthMobile = 44,
  merchandise,
  selectedSize,
  priority = false,
}: MerchandiseCardProps) => {
  // Use merchandise data if provided, otherwise fall back to hardcoded defaults
  const merchandiseId = merchandise?.documentId || id;
  const merchandiseTitle = merchandise?.title || 'Merchandise Name';
  const merchandiseImage = merchandise?.images
    ? getStrapiMediaUrl(merchandise.images[0])
    : '/images/example_product.svg';
  const creatorName = merchandise?.creator?.name || 'Ryuumei Nymphaea';
  const creatorAvatar = merchandise?.creator?.avatar
    ? getStrapiMediaUrl(merchandise.creator.avatar)
    : '/images/example_quest_character.svg';
  const chapterTitle = merchandise?.chapter?.title || 'Chapter Egghead Island';
  const price = merchandise?.price || 550000;
  const originalPrice = merchandise?.original_price || 700000;
  const discount = merchandise?.discount || 20;
  const merchandiseType = merchandise?.type || 'physical';
  const stock = merchandise?.stock || 12;
  const isHot = merchandise?.is_hot ?? false;

  // Format price
  const formatPrice = (val: number) => {
    if (val >= 1000000) {
      return `${(val / 1000000).toFixed(0)}M COIN`;
    } else if (val >= 1000) {
      return `${(val / 1000).toFixed(0)}k COIN`;
    }
    return `${val} COIN`;
  };
  return (
    <ElementFrame
      variant="mobile"
      withOverlay
      className={`relative shrink-0 w-${widthMobile} lg:w-auto group transition-all duration-300 overflow-hidden`}
    >
      <Link href={`/merchandise/${merchandiseId}`} className="block">
        {/* Product image */}
        <div className="relative rounded-2xl overflow-hidden flex flex-col h-[220px]">
          <Image
            src={merchandiseImage}
            alt={merchandiseTitle}
            fill
            sizes="(max-width: 640px) 240px, (max-width: 1024px) 260px, 280px"
            className="rounded-t-2xl object-cover group-hover:scale-105 transition-transform duration-300"
            priority={priority}
            loading={priority ? undefined : 'lazy'}
          />

          {/* Discount badge — top right on image */}
          {discount > 0 && (
            <div className="absolute top-2 right-2 bg-danger-bg rounded-md py-1 pr-2 pl-1 flex items-center gap-x-1">
              <PercentCircleIcon className="text-white fill-danger" size={16} />
              <p className="text-xs font-bold text-danger">{discount}%</p>
            </div>
          )}

          {/* Badges container — bottom left on image */}
          <div className="absolute bottom-2 left-2 flex flex-col items-start gap-y-1">
            {/* Physical/Digital badge */}
            <div className="w-fit bg-info-bg rounded-md py-1 pr-2 pl-1 flex items-center gap-x-1">
              <Box className="text-white fill-info" size={16} />
              <p className="text-info text-xs font-bold">
                {merchandiseType === 'physical' ? 'Physical' : 'Digital'}
              </p>
            </div>

            {/* Hot + Stock badges */}
            <div className="flex items-center gap-x-2 mt-1">
              {isHot && (
                <div className="bg-danger-bg py-1 pr-2 pl-1 w-fit rounded-md flex items-center gap-x-1">
                  <FaFireFlameCurved className="text-danger" size={12} />
                  <p className="text-xs font-bold text-danger">Hot</p>
                </div>
              )}
              {stock && (
                <div className="bg-warning-bg py-1 pr-2 pl-1 w-fit rounded-md flex items-center gap-x-1">
                  <CircleIcon className="text-warning fill-warning" size={6} />
                  <p className="text-warning text-xs font-bold">{stock} Left</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Detail Price */}
        <div className="flex flex-col px-4 py-2">
          {/* Price row */}
          <div className="flex items-center gap-x-1.5 whitespace-nowrap">
            <h1 className="text-success font-bold text-xs md:text-sm">
              {formatPrice(price)}
            </h1>
            {originalPrice && originalPrice > price && (
              <h2 className="text-muted-light text-[10px] md:text-xs line-through">
                {formatPrice(originalPrice)}
              </h2>
            )}
          </div>

          {/* Name */}
          <p className="text-black font-bold text-xs md:text-sm truncate lg:whitespace-normal">
            {merchandiseTitle}
          </p>

          {selectedSize && (
            <div className="mt-1">
              <span className="inline-flex items-center rounded-md bg-gray-100 px-2 py-0.5 text-[10px] md:text-xs font-semibold text-black">
                Size: {selectedSize}
              </span>
            </div>
          )}

          {/* Creator info */}
          <div className="flex gap-x-2 items-center mt-1.5">
            <Image
              src={creatorAvatar}
              alt={creatorName}
              width={32}
              height={32}
              loading="lazy"
              className="hidden lg:block rounded-full"
              quality={80}
            />
            <div className="min-w-0">
              <h4 className="text-xs lg:text-sm text-muted truncate lg:whitespace-normal">
                {creatorName}
              </h4>
              <p className="text-xs lg:text-sm text-muted/70 truncate lg:whitespace-normal">
                {chapterTitle}
              </p>
            </div>
          </div>
        </div>
      </Link>
    </ElementFrame>
  );
};
