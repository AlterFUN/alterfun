import { shimmerBlur } from '@/utils/image';
import { Box, CircleIcon, PercentCircleIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { FaFireFlameCurved } from 'react-icons/fa6';

interface MerchandiseCardProps {
  id?: string | number;
  widthMobile?: number;
}

export const MerchandiseCard = ({
  id = '1',
  widthMobile = 44,
}: MerchandiseCardProps) => {
  return (
    <Link
      href={`/merchandise/${id}`}
      className={`relative shrink-0 w-${widthMobile} lg:w-auto bg-white block border-3 border-brand rounded-2xl hover:scale-105 group transition-all duration-300`}
    >
      <div className="relative z-10 overflow-hidden rounded-2xl">
        {/* Product image */}
        <div className="relative">
          <Image
            src="/images/example_product.svg"
            alt="Product"
            width={300}
            height={200}
            className="w-full rounded-2xl group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
            quality={80}
            placeholder="blur"
            blurDataURL={shimmerBlur}
          />

          {/* Discount badge — top right on image */}
          <div className="absolute top-2 right-2 bg-danger-bg rounded-md py-1 pr-2 pl-1 flex items-center gap-x-1">
            <PercentCircleIcon className="text-white fill-danger" size={16} />
            <p className="text-xs font-bold text-danger">20%</p>
          </div>

          {/* Badges container — bottom left on image */}
          <div className="absolute bottom-2 left-2 flex flex-col items-start gap-y-1">
            {/* Physical badge — bottom left on image */}
            <div className=" w-fit bg-info-bg rounded-md py-1 pr-2 pl-1 flex items-center gap-x-1">
              <Box className="text-white fill-info" size={16} />
              <p className="text-info text-xs font-bold">Physical</p>
            </div>

            {/* Hot + Stock badges */}
            <div className="flex items-center gap-x-2 mt-1">
              <div className="bg-danger-bg py-1 pr-2 pl-1 w-fit rounded-md flex items-center gap-x-1">
                <FaFireFlameCurved className="text-danger" size={12} />
                <p className="text-xs font-bold text-danger">Hot</p>
              </div>
              <div className="bg-warning-bg py-1 pr-2 pl-1 w-fit rounded-md flex items-center gap-x-1">
                <CircleIcon className="text-warning fill-warning" size={12} />
                <p className="text-warning text-xs font-bold">12 Left</p>
              </div>
            </div>
          </div>
        </div>

        {/* Detail Price  */}
        <div className="relative flex flex-col bg-white rounded-b-2xl px-4 py-2">
          {/* Price row — single line, smaller on mobile */}
          <div className="flex items-center gap-x-1.5 whitespace-nowrap">
            <h1 className="text-success font-bold text-xs md:text-sm">
              550k COIN
            </h1>
            <h2 className="text-muted-light text-[10px] md:text-xs line-through">
              700k COIN
            </h2>
          </div>

          {/* Name */}
          <p className="text-black font-bold text-xs md:text-sm truncate lg:whitespace-normal">
            Merchandise Name
          </p>

          {/* Creator info */}
          <div className="flex gap-x-2 items-center mt-1.5">
            <Image
              src="/images/example_quest_character.svg"
              alt="Creator"
              width={32}
              height={32}
              loading="lazy"
              className="hidden lg:block rounded-full"
              quality={80}
            />
            <div className="min-w-0">
              <h4 className="text-[10px] md:text-xs text-muted truncate lg:whitespace-normal">
                Ryuumei Nymphaea
              </h4>
              <p className="text-[10px] md:text-xs text-muted/70 truncate lg:whitespace-normal">
                Chapter Egghead Island
              </p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};
