'use client';
import Image from 'next/image';
import { useState } from 'react';
import { DetailTalentCard } from '@/components/molecules';
import { shimmerBlur } from '@/utils/image';
import Link from 'next/link';
import type { Creator } from '@/types/strapi';

interface TalentsSectionProps {
  creators?: Creator[];
}

export function TalentsSection({ creators = [] }: TalentsSectionProps) {
  const defaultTalents = [{ id: '1', name: 'Wanaloka' }];
  const talents = creators.length > 0
    ? creators.map((creator) => ({
        id: creator.documentId,
        name: creator.name,
      }))
    : defaultTalents;

  const [activeId, setActiveId] = useState<string | null>(talents[0]?.id || '1');

  const handleCardClick = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="bg-talents min-h-200 relative overflow-hidden flex flex-col">
      <div className=" max-w-7xl mx-auto">
        {/* Center character image */}
        <Image
          src="/images/talent.svg"
          alt="talent"
          className="h-200 w-dvh absolute bottom-0 left-1/2 transform -translate-x-1/2 pointer-events-none select-none"
          width={420}
          height={500}
          loading="lazy"
          quality={80}
          placeholder="blur"
          blurDataURL={shimmerBlur}
        />
      </div>

      {/* Content */}
      <div className=" z-10 flex flex-col items-center gap-y-4 w-full absolute bottom-0">
        <div className="max-w-7xl mx-auto">
          {/* Name */}
          <h1 className=" font-dela-gothic-one text-lg sm:text-xl md:text-2xl lg:text-3xl text-center text-white mb-4">
            {talents.find((t) => t.id === activeId)?.name || 'Pilih talentmu'}
          </h1>

          {/* Link to detail image */}
          <Link
            href={`/creators/${talents.find((t) => t.id === activeId)?.id || '1'}`}
            className="cursor-pointer hover:scale-105 transition-transform duration-300 my-4"
          >
            <Image
              src="/images/detail_talent.svg"
              alt="details"
              width={340}
              height={60}
              loading="lazy"
              quality={80}
              style={{ width: 'auto', height: 'auto' }}
            />
          </Link>
        </div>

        <div className="bg-black/20 w-full">
          {/* Cards grid */}
          <div className=" w-full flex justify-center items-center gap-4 -mb-12 pb-20">
            {talents.map((talent) => (
              <DetailTalentCard
                key={talent.id}
                isActive={activeId === talent.id}
                onClick={() => handleCardClick(talent.id)}
                name={talent.name}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
