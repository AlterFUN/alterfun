import { shimmerBlur } from '@/utils/image';
import { Box, CircleIcon, PercentCircleIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { FaFireFlameCurved } from 'react-icons/fa6';

interface MerchandiseCardHorizontalProps {
  id?: string | number;
  showAvatar?: boolean;
}

export const MerchandiseCardHorizontal = ({
  id = '1',
  showAvatar = true,
}: MerchandiseCardHorizontalProps) => {
  return (
    <Link
      href={`/merchandise/${id}`}
      className="flex flex-row shrink-0 w-full sm:w-72 lg:w-80 bg-white border-2 border-brand rounded-2xl hover:scale-105 group transition-all duration-300 overflow-hidden"
    >
      {/* Product image — left side */}
      <div className="relative w-28 shrink-0 bg-zinc-800 self-stretch">
        <Image
          src="/images/example_product.svg"
          alt="Product"
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
          quality={80}
          placeholder="blur"
          blurDataURL={shimmerBlur}
        />
        {/* Discount badge — top right on image */}
        <div className="absolute top-2 right-2 bg-danger-bg rounded-md py-0.5 pr-1.5 pl-1 flex items-center gap-x-0.5">
          <PercentCircleIcon className="text-white fill-danger" size={12} />
          <p className="text-[10px] font-bold text-danger">20%</p>
        </div>
      </div>

      {/* Details — right side */}
      <div className="flex flex-col justify-center px-3 py-2 min-w-0 flex-1">
        {/* Type + Hot + Stock badges */}
        <div className="flex items-center gap-x-1 flex-wrap">
          <div className="w-fit bg-info-bg rounded-md py-0.5 pr-1.5 pl-1 flex items-center gap-x-0.5">
            <Box className="text-white fill-info" size={12} />
            <p className="text-info text-[10px] font-bold">Physical</p>
          </div>
          <div className="bg-danger-bg py-0.5 pr-1.5 pl-1 w-fit rounded-md flex items-center gap-x-0.5">
            <FaFireFlameCurved className="text-danger" size={10} />
            <p className="text-[10px] font-bold text-danger">Hot</p>
          </div>
          <div className="bg-warning-bg py-0.5 pr-1.5 pl-1 w-fit rounded-md flex items-center gap-x-0.5">
            <CircleIcon className="text-warning fill-warning" size={10} />
            <p className="text-warning text-[10px] font-bold">12 Left</p>
          </div>
        </div>

        {/* Price */}
        <div className="flex items-center gap-x-1 mt-1 whitespace-nowrap">
          <span className="text-success font-bold text-xs">550k COIN</span>
          <span className="text-muted-light text-[10px] line-through">
            700k
          </span>
        </div>

        {/* Name */}
        <p className="text-black font-bold text-xs truncate mt-0.5">
          Merchandise Name
        </p>

        {/* Creator info */}
        <div className="flex items-center gap-x-1.5 mt-1.5">
          {showAvatar && (
            <Image
              src="/images/example_quest_character.svg"
              alt="Creator"
              width={20}
              height={20}
              loading="lazy"
              quality={80}
              className="rounded-full shrink-0"
            />
          )}
          <div className="min-w-0">
            <p className="text-[10px] text-muted truncate">Ryuumei Nymphaea</p>
            <p className="text-[10px] text-muted/70 truncate">
              Chapter Egghead Island
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};
