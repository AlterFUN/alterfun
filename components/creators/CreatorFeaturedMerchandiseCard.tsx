'use client';

import Image from 'next/image';
import Link from 'next/link';

type CreatorFeaturedMerchandiseCardProps = {
  href?: string;
  title?: string;
  creatorName?: string;
  chapterName?: string;
  priority?: boolean;
};

export default function CreatorFeaturedMerchandiseCard({
  href = '/merchandise/1',
  title = 'Merchandise Name',
  creatorName = 'Ryuumei Nymphaea',
  chapterName = 'Chapter Egghead Island',
  priority = false,
}: CreatorFeaturedMerchandiseCardProps) {
  return (
    <Link
      href={href}
      className="bg-white rounded-xl p-3 max-w-60 block hover:shadow-lg transition-shadow"
    >
      <p className="text-muted text-xs mb-2 font-bold">
        Dapatkan merch spesial chapter ini!
      </p>
      <div className="flex gap-2">
        <Image
          src="/images/example_product.svg"
          alt="Product"
          width={60}
          height={60}
          priority={priority}
          loading={priority ? undefined : 'lazy'}
          quality={80}
          className="rounded w-[60px] h-auto"
          style={{ width: '100%', height: 'auto', maxWidth: '60px' }}
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1 mb-1">
            <span className="bg-info-bg text-info text-[9px] font-bold px-1 py-0.5 rounded">
              Physical
            </span>
            <span className="bg-danger-bg text-danger text-[9px] font-bold px-1 py-0.5 rounded">
              Hot
            </span>
            <span className="bg-warning-bg text-warning text-[9px] font-bold px-1 py-0.5 rounded">
              11 Left
            </span>
          </div>
          <p className="text-success font-bold text-xs">
            550k COIN{' '}
            <span className="text-muted-light line-through text-[10px]">
              700k
            </span>
          </p>
          <p className="text-black font-bold text-[11px] truncate">{title}</p>
          <div className="flex items-center gap-1 mt-1">
            <Image
              src="/images/example_quest_character.svg"
              alt="Creator"
              width={16}
              height={16}
              loading="lazy"
              quality={80}
            />
            <div>
              <p className="text-muted text-[9px]">By {creatorName}</p>
              <p className="text-muted text-[9px]">{chapterName}</p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
