import Image from 'next/image';
import Link from 'next/link';
import { shimmerBlur } from '@/utils/image';

interface MerchandiseCardProps {
  id?: string | number;
}

export const MerchandiseCard = ({ id = '1' }: MerchandiseCardProps) => {
  return (
    <Link
      href={`/merchandise/${id}`}
      className="relative block p-1.5 hover:opacity-90 transition-opacity"
    >
      {/* Purple frame */}
      <Image
        src="/images/figure.svg"
        className="absolute inset-0 z-20 h-full w-full pointer-events-none"
        alt="Figure overlay"
        width={300}
        height={400}
        loading="lazy"
        quality={80}
        placeholder="blur"
        blurDataURL={shimmerBlur}
      />

      <div className="relative z-10 overflow-hidden rounded-2xl bg-white">
        {/* Product image */}
        <div className="relative">
          <Image
            src="/images/example_product.svg"
            alt="Product"
            width={300}
            height={200}
            className="w-full"
            loading="lazy"
            quality={80}
            placeholder="blur"
            blurDataURL={shimmerBlur}
          />

          {/* Discount badge — top right on image */}
          <div className="absolute top-2 right-2 bg-danger-bg rounded-md py-1 pr-2 pl-1 flex items-center gap-x-1">
            <Image
              src="/images/discount.svg"
              alt="Discount"
              width={16}
              height={16}
              loading="lazy"
              quality={80}
              placeholder="blur"
              blurDataURL={shimmerBlur}
            />
            <p className="text-xs font-bold text-danger">20%</p>
          </div>

          {/* Physical badge — bottom left on image */}
          <div className="absolute bottom-2 left-2 bg-info-bg rounded-md py-1 pr-2 pl-1 flex items-center gap-x-1">
            <Image src="/images/box.svg" alt="Box" width={16} height={16} loading="lazy" quality={80} placeholder="blur" blurDataURL={shimmerBlur} />
            <p className="text-info text-xs font-bold">Physical</p>
          </div>
        </div>

        <div className="relative flex flex-col gap-2 px-3.5 pt-6 pb-4">
          {/* Hot + Stock badges */}
          <div className="absolute -top-3 left-3.5 flex items-center gap-x-2">
            <div className="bg-danger-bg py-1 pr-2 pl-1 w-fit rounded-md flex items-center gap-x-1">
              <Image src="/images/fire.svg" alt="Hot" width={16} height={16} loading="lazy" quality={80} placeholder="blur" blurDataURL={shimmerBlur} />
              <p className="text-xs font-bold text-danger">Hot</p>
            </div>
            <div className="bg-warning-bg py-1 pr-2 pl-1 w-fit rounded-md flex items-center gap-x-1">
              <Image
                src="/images/dot.svg"
                alt="Remaining"
                width={16}
                height={16}
                loading="lazy"
                quality={80}
                placeholder="blur"
                blurDataURL={shimmerBlur}
              />
              <p className="text-warning text-xs font-bold">12 Left</p>
            </div>
          </div>

          {/* Price row */}
          <div className="flex items-center gap-x-2">
            <p className="text-success font-bold">550k COIN</p>
            <p className="text-muted-light text-xs line-through">700k COIN</p>
          </div>

          {/* Name */}
          <p className="text-black font-bold text-sm">Merchandise Name</p>

          {/* Creator info */}
          <div className="flex gap-x-2 items-center">
            <Image
              src="/images/example_quest_character.svg"
              alt="Creator"
              width={32}
              height={32}
              loading="lazy"
              quality={80}
              placeholder="blur"
              blurDataURL={shimmerBlur}
            />
            <div>
              <p className="text-xs text-muted">By Ryuumei Nymphaea</p>
              <p className="text-xs text-muted">Chapter Egghead Island</p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};
