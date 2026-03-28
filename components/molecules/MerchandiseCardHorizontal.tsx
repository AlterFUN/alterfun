import { getStrapiMediaUrl } from '@/lib/strapi';
import { Merchandise } from '@/types/strapi';
import { shimmerBlur } from '@/utils/image';
import { Box, CircleIcon, PercentCircleIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { FaFireFlameCurved } from 'react-icons/fa6';

interface MerchandiseCardHorizontalProps {
  id?: string | number;
  showAvatar?: boolean;
  merchandise?: Merchandise;
}

export const MerchandiseCardHorizontal = ({
  id = '1',
  showAvatar = true,
  merchandise,
}: MerchandiseCardHorizontalProps) => {
  return (
    <Link
      href={`/merchandise/${id}`}
      className="flex flex-row shrink-0 w-full sm:w-72 lg:w-80 bg-white border-2 border-brand rounded-2xl hover:scale-105 group transition-all duration-300 overflow-hidden"
    >
      {/* Product image — left side */}
      <div className="relative w-28 shrink-0 bg-zinc-800 self-stretch">
        <Image
          src={getStrapiMediaUrl(merchandise?.images?.[0])}
          alt="Product"
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300 bg-white"
          loading="lazy"
          quality={80}
          placeholder="blur"
          blurDataURL={shimmerBlur}
        />
        {/* Discount badge — top right on image */}
        {merchandise?.discount && (
          <div className="absolute top-2 right-2 bg-danger-bg rounded-md py-0.5 pr-1.5 pl-1 flex items-center gap-x-0.5">
            <PercentCircleIcon className="text-white fill-danger" size={12} />
            <p className="text-[10px] font-bold text-danger">
              {merchandise.discount}%
            </p>
          </div>
        )}
      </div>

      {/* Details — right side */}
      <div className="flex flex-col justify-center px-3 py-2 min-w-0 flex-1">
        {/* Type + Hot + Stock badges */}
        <div className="flex items-center gap-x-1 flex-wrap">
          {merchandise?.type && (
            <div className="w-fit bg-info-bg rounded-md py-0.5 pr-1.5 pl-1 flex items-center gap-x-0.5">
              <Box className="text-white fill-info" size={12} />
              <p className="text-info text-[10px] font-bold capitalize">
                {merchandise.type}
              </p>
            </div>
          )}
          {!merchandise?.is_hot && (
            <div className="bg-danger-bg py-1 pr-1.5 pl-1 w-fit rounded-md flex items-center gap-x-0.5">
              <FaFireFlameCurved className="text-danger" size={10} />
              <p className="text-[10px] font-bold text-danger -mb-1">Hot</p>
            </div>
          )}
          {merchandise?.stock && (
            <div className="bg-warning-bg py-0.5 pr-1.5 pl-1 w-fit rounded-md flex items-center gap-x-0.5 mt-1">
              <CircleIcon
                className="text-warning fill-warning -mt-0.5"
                size={6}
              />
              <p className="text-warning text-[10px] font-bold">
                {merchandise.stock} Left
              </p>
            </div>
          )}
        </div>

        {/* Price */}
        <div className="flex items-center gap-x-1 mt-1 whitespace-nowrap">
          <span className="text-success font-bold text-xs">
            {merchandise?.price || 'Rp 0'}
          </span>
          <span className="text-muted-light text-[10px] line-through">
            {merchandise?.original_price}
          </span>
        </div>

        {/* Name */}
        <p className="text-black font-bold text-xs truncate mt-0.5">
          {merchandise?.title}
        </p>

        {/* Creator info */}
        <div className="flex items-center gap-x-1.5 mt-1.5">
          {showAvatar && (
            <Image
              src={getStrapiMediaUrl(merchandise?.creator?.avatar)}
              alt="Creator"
              width={20}
              height={20}
              loading="lazy"
              quality={80}
              className="rounded-full shrink-0"
            />
          )}
          <div className="min-w-0">
            <p className="text-[10px] text-muted truncate">
              {merchandise?.creator?.name}
            </p>
            <p className="text-[10px] text-muted/70 truncate">
              {merchandise?.chapter?.title}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};
