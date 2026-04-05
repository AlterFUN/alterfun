'use client';
import { DetailTalentCard } from '@/components/molecules/DetailTalentCard';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type { Creator } from '@/types/strapi';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import RenderIf from '../atoms/RenderIf';

interface CreatorShowcaseSectionProps {
  creators: Creator[];
}

/**
 * Full-page creator showcase with animated talent selection carousel.
 * Users can click talent cards at the bottom to switch the featured
 * creator with enter/exit animations.
 */
export function CreatorShowcaseSection({
  creators,
}: CreatorShowcaseSectionProps) {
  const [selectedCreator, setSelectedCreator] = useState<Creator | null>(
    creators.length > 0 ? creators[0] : null,
  );
  const [isCharacterLeaving, setIsCharacterLeaving] = useState(false);
  const [isCharacterEntering, setIsCharacterEntering] = useState(false);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const enterTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (!carouselRef.current) return;
    const amount = 240;
    carouselRef.current.scrollBy({
      left: direction === 'left' ? -amount : amount,
      behavior: 'smooth',
    });
  };

  useEffect(() => {
    return () => {
      if (exitTimerRef.current) {
        clearTimeout(exitTimerRef.current);
      }
      if (enterTimerRef.current) {
        clearTimeout(enterTimerRef.current);
      }
    };
  }, []);

  const handleTalentClick = (creator: Creator) => {
    if (creator.documentId === selectedCreator?.documentId) {
      return;
    }

    if (exitTimerRef.current) {
      clearTimeout(exitTimerRef.current);
    }
    if (enterTimerRef.current) {
      clearTimeout(enterTimerRef.current);
    }

    setIsCharacterEntering(false);
    setIsCharacterLeaving(true);

    exitTimerRef.current = setTimeout(() => {
      setSelectedCreator(creator);
      setIsCharacterLeaving(false);
      setIsCharacterEntering(true);

      enterTimerRef.current = setTimeout(() => {
        setIsCharacterEntering(false);
      }, 320);
    }, 180);
  };

  return (
    <section className="relative pt-28">
      {/* Content — centered on mobile, split on desktop */}

      <div
        className={[
          'flex flex-col-reverse  lg:flex-row  max-w-4xl mx-auto transition-all duration-300',
          selectedCreator ? 'h-full' : 'h-screen',
        ].join(' ')}
      >
        {/* Creator Info — centered on mobile, left on desktop */}
        <RenderIf condition={!!selectedCreator}>
          <div className="flex flex-1 items-end px-4 sm:px-8 md:items-center md:px-12 z-10">
            <div className="max-w-md flex flex-col gap-3 items-center md:items-start text-center md:text-left w-full">
              <h1 className="font-dela-gothic-one text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white drop-shadow-lg">
                {selectedCreator?.name}
              </h1>
              <p className="text-white/80 text-xs sm:text-sm md:text-base leading-relaxed drop-shadow-md">
                {selectedCreator?.bio}
              </p>

              {/* Detail Talent Button using ButtonFrame.svg */}
              <Link
                href={`/creators/${selectedCreator?.documentId}`}
                className="relative w-55 h-10 cursor-pointer group mt-1"
              >
                <Image
                  src="/images/creators/ButtonFrame.svg"
                  alt="creator"
                  fill
                  className="object-contain transition-transform duration-200 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute inset-0 flex items-center justify-center font-bold text-sm text-brand-light z-10">
                  Lihat Detail
                </span>
              </Link>
            </div>
          </div>
        </RenderIf>

        {/* Character — centered on mobile, right on desktop */}
        <RenderIf condition={!!selectedCreator}>
          <div className="flex justify-center items-center">
            <Image
              src={getStrapiMediaUrl(selectedCreator?.avatar)}
              alt={selectedCreator?.name || 'talent'}
              width={400}
              height={500}
              className={`w-60 sm:w-60 md:w-75 lg:w-87.5 h-auto drop-shadow-2xl transition-all duration-200 ease-out ${
                isCharacterLeaving
                  ? 'opacity-0 scale-95'
                  : 'opacity-100 scale-100'
              } ${isCharacterEntering ? 'character-enter-right' : ''}`}
              priority
              quality={80}
            />
          </div>
        </RenderIf>
      </div>

      {/* Talent Carousel — at the very bottom */}
      <RenderIf condition={creators.length > 0}>
        <div className="w-full bg-black/40 mt-4 pb-12">
          <div className="max-w-4xl mx-auto flex items-center gap-x-2 px-2">
            {/* Left button */}
            <button
              type="button"
              aria-label="Scroll left"
              onClick={() => scrollCarousel('left')}
              className="shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
            >
              <Image
                src="/assets/global/button_left_right.svg"
                alt="Previous"
                width={37}
                height={32}
              />
            </button>

            {/* Scrollable cards */}
            <div
              ref={carouselRef}
              className="flex-1 flex items-center justify-start lg:justify-center gap-x-2 overflow-x-auto scroll-smooth py-6 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]"
            >
              {creators.map((creator) => (
                <DetailTalentCard
                  key={creator.documentId}
                  isActive={selectedCreator?.documentId === creator.documentId}
                  onClick={() => handleTalentClick(creator)}
                  name={creator.name}
                  creator={creator}
                />
              ))}
            </div>

            {/* Right button */}
            <button
              type="button"
              aria-label="Scroll right"
              onClick={() => scrollCarousel('right')}
              className="shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
            >
              <Image
                src="/assets/global/button_left_right.svg"
                alt="Next"
                width={37}
                height={32}
                style={{ transform: 'rotate(180deg)' }}
              />
            </button>
          </div>
        </div>
      </RenderIf>
    </section>
  );
}
