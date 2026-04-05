'use client';
import { DetailTalentCard } from '@/components/molecules';
import type { Creator } from '@/types/strapi';
import Image from 'next/image';
import Link from 'next/link';
import { getStrapiMediaUrl } from '@/lib/strapi';
import { useRef, useState, useEffect } from 'react';
import { Spinner } from '@/components/atoms';

interface TalentsSectionProps {
  creators?: Creator[];
}

export function TalentsSection({ creators = [] }: TalentsSectionProps) {
  const talents = [...creators].slice(0, 3);

  const [activeId, setActiveId] = useState<string | null>(
    talents[1]?.documentId || talents[0]?.documentId || null,
  );

  const [isCharacterLeaving, setIsCharacterLeaving] = useState(false);
  const [isCharacterEntering, setIsCharacterEntering] = useState(false);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const enterTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
      if (enterTimerRef.current) clearTimeout(enterTimerRef.current);
    };
  }, []);

  const scrollRef = useRef<HTMLDivElement>(null);

  const handleCardClick = (id: string) => {
    if (id === activeId) return;

    if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    if (enterTimerRef.current) clearTimeout(enterTimerRef.current);

    setIsCharacterEntering(false);
    setIsCharacterLeaving(true);

    exitTimerRef.current = setTimeout(() => {
      setActiveId(id);
      setIsCharacterLeaving(false);
      setIsCharacterEntering(true);

      enterTimerRef.current = setTimeout(() => {
        setIsCharacterEntering(false);
      }, 320);
    }, 180);
  };

  if (talents.length === 0) {
    return (
      <div className="bg-talents min-h-200 relative overflow-hidden flex flex-col items-center justify-center">
        <p className="text-white text-center mx-auto px-12">
          Belum ada talent yang tersedia. Harap kembali lagi nanti.
        </p>
      </div>
    );
  }

  const activeTalent = talents?.find((t) => t?.documentId === activeId);
  const activeName = activeTalent?.name || '';
  const activeLink = `/creators/${activeTalent?.documentId || ''}`;
  const activeAvatarUrl = getStrapiMediaUrl(activeTalent?.avatar);

  return (
    <div className="bg-talents min-h-200 relative overflow-hidden flex flex-col">
      <div className="max-w-7xl mx-auto">
        {/* Center character image */}
        <Image
          src={activeAvatarUrl}
          alt="talent"
          className={` h-2/3 mt-14 lg:h-5/6 w-auto absolute lg:bottom-24 left-1/2 transform -translate-x-1/2 pointer-events-none select-none transition-all duration-200 ease-out ${
            isCharacterLeaving ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
          } ${isCharacterEntering ? 'character-enter-right' : ''}`}
          width={200}
          height={500}
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className="z-10 flex flex-col items-center  gap-y-4 w-full absolute bottom-0">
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
              className="h-auto w-full"
            />
          </Link>
        </div>

        <div className="bg-black/20 w-full">
          {/* Scroll row with prev/next arrows */}
          <div className="relative flex items-center w-full px-2 sm:px-4 -mb-12 pb-20">
            {/* Scrollable cards */}
            <div
              ref={scrollRef}
              className="flex gap-4 overflow-x-auto scroll-smooth [&::-webkit-scrollbar]:hidden [scrollbar-width:none] flex-1 justify-center"
            >
              {talents.map((talent) => (
                <div key={talent?.documentId} className="shrink-0">
                  <DetailTalentCard
                    isActive={activeId === talent?.documentId}
                    onClick={() => handleCardClick(talent?.documentId)}
                    name={talent?.name}
                    creator={talent}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
