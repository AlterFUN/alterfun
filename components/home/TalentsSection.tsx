'use client';
import { DetailTalentCard } from '@/components/molecules';
import type { Creator } from '@/types/strapi';
import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';

interface TalentsSectionProps {
  creators?: Creator[];
}

export function TalentsSection({ creators = [] }: TalentsSectionProps) {
  const defaultTalents = [{ id: '6', name: 'Wanaloka' }];
  const talents =
    creators.length > 0
      ? creators.map((creator) => ({
          id: creator.documentId,
          name: creator.name,
        }))
      : defaultTalents;

  const [activeId, setActiveId] = useState<string | null>(
    talents[1]?.id || '6',
  );

  const scrollRef = useRef<HTMLDivElement>(null);

  const handleCardClick = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  const activeName =
    talents.find((t) => t.id === activeId)?.name || 'Wannaloka';
  const activeLink = `/creators/${talents.find((t) => t.id === activeId)?.id || '6'}`;

  return (
    <div className="bg-talents min-h-200 relative overflow-hidden flex flex-col">
      <div className="max-w-7xl mx-auto">
        {/* Center character image */}
        <Image
          src="/images/talent.svg"
          alt="talent"
          className="h-200 w-dvh absolute bottom-0 left-1/2 transform -translate-x-1/2 pointer-events-none select-none"
          width={420}
          height={500}
          loading="lazy"
          quality={80}
        />
      </div>

      {/* Content */}
      <div className="z-10 flex flex-col items-center gap-y-4 w-full absolute bottom-0">
        <div className="max-w-7xl mx-auto">
          {/* Name */}
          <h1 className="font-dela-gothic-one text-lg sm:text-xl md:text-2xl lg:text-3xl text-center text-white mb-4">
            {activeName}
          </h1>

          {/* Link to detail */}
          <Link
            href={activeLink}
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
          {/* Scroll row with prev/next arrows */}
          <div className="relative flex items-center w-full px-2 sm:px-4 -mb-12 pb-20">
            {/* Prev arrow */}
            {/* {talents.length > 5 && (
              <button
                onClick={() => scroll('left')}
                aria-label="Scroll left"
                className="shrink-0 z-20 w-8 h-8 rounded-full bg-white/20 hover:bg-white/40 transition flex items-center justify-center mr-2"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
            )} */}

            {/* Scrollable cards */}
            <div
              ref={scrollRef}
              className="flex gap-4 overflow-x-auto scroll-smooth [&::-webkit-scrollbar]:hidden [scrollbar-width:none] flex-1 justify-start sm:justify-center"
            >
              {/* {talents.map((talent) => ( */}
              <div className="shrink-0">
                <DetailTalentCard
                  isActive={true}
                  onClick={() => handleCardClick(talents[1].id)}
                  name={talents[1].name}
                />
              </div>
              {/* ))} */}
            </div>

            {/* Next arrow */}
            {/* {talents.length > 5 && (
              <button
                onClick={() => scroll('right')}
                aria-label="Scroll right"
                className="shrink-0 z-20 w-8 h-8 rounded-full bg-white/20 hover:bg-white/40 transition flex items-center justify-center ml-2"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="white"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            )} */}
          </div>
        </div>
      </div>
    </div>
  );
}
