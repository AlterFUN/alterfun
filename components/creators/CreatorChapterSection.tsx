'use client';

import {
  MerchandiseCard,
  MerchandiseCardHorizontal,
  QuestCard,
} from '@/components';
import type { Chapter, Merchandise, Quest } from '@/types/strapi';
import { Clock } from 'lucide-react';
import Image from 'next/image';
import { useRef, useState } from 'react';
import RenderIf from '../atoms/RenderIf';

interface CreatorChapterSectionProps {
  chapter: Chapter | null;
  merchandise: Merchandise[];
  quests: Quest[];
}

function formatDate(dateString: string): string {
  if (!dateString) return '';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export default function CreatorChapterSection({
  chapter,
  merchandise = [],
  quests = [],
}: CreatorChapterSectionProps) {
  const [activeDot, setActiveDot] = useState(0);

  const desktopScrollRef = useRef<HTMLDivElement>(null);
  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const questScrollRef = useRef<HTMLDivElement>(null);

  const scrollDesktop = (direction: 'left' | 'right') => {
    if (!desktopScrollRef.current) return;
    const cardWidth = desktopScrollRef.current.offsetWidth;
    desktopScrollRef.current.scrollBy({
      left: direction === 'left' ? -cardWidth : cardWidth,
      behavior: 'smooth',
    });
  };

  const handleDesktopScroll = () => {
    if (!desktopScrollRef.current) return;
    const { scrollLeft, offsetWidth } = desktopScrollRef.current;
    setActiveDot(Math.round(scrollLeft / offsetWidth));
  };

  if (!chapter) {
    return null;
  }

  return (
    <section className="relative pt-8 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Chapter card — full cover image with overlay */}
        <div
          className="relative rounded-[40px] overflow-hidden h-96 lg:h-105 flex flex-row justify-between items-center px-8"
          style={{
            backgroundImage: 'url(/assets/creators/jirah.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'top',
          }}
        >
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-black/60 to-black/90" />

          {/* Chapter info — bottom left */}
          <div className="relative">
            {chapter.deadline && (
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center gap-1 bg-danger-bg rounded px-2 py-1">
                  <Clock className="text-white fill-danger h-3 w-3" />
                  <span className="text-[10px] font-bold text-danger">
                    {formatDate(chapter.deadline)}
                  </span>
                </div>
              </div>
            )}
            <h3 className="font-dela-gothic-one font-bold text-white text-lg mt-2">
              {chapter.title || 'Chapter'}
            </h3>
            <p className="text-white/90 text-sm mt-2 leading-relaxed">
              {chapter.description || 'No description available.'}
            </p>
          </div>

          {/* Desktop: merchandise carousel — overlay on right side */}
          {merchandise?.length > 0 ? (
            <div className="hidden md:flex flex-col bg-black/80 border border-white rounded-2xl p-4 pb-0 h-56 w-120 relative">
              <p className="font-dela-gothic-one text-lg text-white mb-3">
                Dapatkan merch spesial chapter ini!
              </p>

              <div className="relative flex items-center">
                <button
                  type="button"
                  aria-label="Previous"
                  onClick={() => scrollDesktop('left')}
                  className="absolute -left-2 z-10 cursor-pointer hover:opacity-80 transition-opacity"
                >
                  <Image
                    src="/assets/global/button_left_right.svg"
                    alt="Previous"
                    width={28}
                    height={28}
                  />
                </button>

                <div
                  ref={desktopScrollRef}
                  onScroll={handleDesktopScroll}
                  className="flex overflow-x-auto p-4 gap-x-4 [&::-webkit-scrollbar]:hidden [scrollbar-width:none] snap-x snap-mandatory"
                >
                  {merchandise.slice(0, 5).map((item) => (
                    <div key={item.documentId} className="snap-center shrink-0">
                      <MerchandiseCardHorizontal
                        id={item.documentId}
                        showAvatar={false}
                        merchandise={item}
                      />
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  aria-label="Next"
                  onClick={() => scrollDesktop('right')}
                  className="absolute -right-2 z-10 cursor-pointer hover:opacity-80 transition-opacity"
                >
                  <Image
                    src="/assets/global/button_left_right.svg"
                    alt="Next"
                    width={28}
                    height={28}
                    className="rotate-180"
                  />
                </button>
              </div>

              <div className="flex justify-center gap-x-1.5">
                {merchandise.slice(0, 5).map((_, i) => (
                  <span
                    key={i}
                    className={`h-2 rounded-full transition-all ${
                      i === activeDot ? 'bg-white w-4' : 'bg-white/40 w-2'
                    }`}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div className="hidden md:flex flex-col bg-black/80 border border-white rounded-2xl p-4 h-56 w-120 items-center justify-center relative">
              <p className="font-dela-gothic-one text-lg text-white mb-3 text-center">
                Dapatkan merch spesial chapter ini!
              </p>
              <p className="text-white/60 text-sm text-center">
                Merchandise belum tersedia saat ini.
              </p>
            </div>
          )}
        </div>

        {/* Mobile: merchandise scrollable section below chapter card */}
        {merchandise?.length > 0 ? (
          <div className="mt-6 md:hidden">
            <h2 className="font-dela-gothic-one text-lg text-white mb-4">
              Dapatkan merch spesial chapter ini!
            </h2>
            <div className="relative -mx-4">
              <div
                ref={mobileScrollRef}
                className="flex overflow-x-auto gap-x-4 py-4 px-4"
              >
                {merchandise.slice(0, 5).map((item) => (
                  <MerchandiseCard
                    merchandise={item}
                    key={item.documentId}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-6 md:hidden">
            <h2 className="font-dela-gothic-one text-lg text-white mb-4">
              Dapatkan merch spesial chapter ini!
            </h2>
            <div className="py-8 bg-black/40 rounded-2xl border border-white/20 text-center">
              <p className="text-white/60 text-sm">
                Merchandise belum tersedia saat ini.
              </p>
            </div>
          </div>
        )}

        {/* Misi — quests for this chapter */}
        <div className="md:-mt-8 md:bg-black/80 md:mx-8 relative rounded-2xl md:py-8 md:px-4 transition-all duration-300">
            <h2 className="font-dela-gothic-one text-lg text-white mb-2">
              Misi
            </h2>
            <RenderIf condition={quests.length > 0}>
              <div className="relative overflow-x-auto transition-all duration-300 -mx-4  rounded-lg md:bg-black/80">
              <div
                ref={questScrollRef}
                className="flex flex-wrap overflow-x-auto relative gap-x-4 px-4 lg:pl-10 lg:pr-8 -mr-80 md:mr-0 md:pr-4 md:gap-x-8 py-4 transition-all duration-300"
              >
                {quests.map((quest) => (
                  <QuestCard
                    id={quest.documentId}
                    key={quest.documentId}
                    showAvatar={false}
                    quest={quest}
                  />
                ))}
              </div>
            </div>
            </RenderIf>
          </div>
      </div>
    </section>
  );
}
