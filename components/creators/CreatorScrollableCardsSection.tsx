'use client';

import {
  MerchandiseCard,
  MerchandiseCardHorizontal,
  QuestCard,
} from '@/components';
import Image from 'next/image';
import { useRef } from 'react';

type CreatorScrollableCardsSectionProps = {
  title: string;
  type: 'merchandise' | 'quest';
  color?: 'white' | 'black';
  merchandiseVariant?: 'vertical' | 'horizontal';
};

export default function CreatorScrollableCardsSection({
  title,
  type,
  color = 'white',
  merchandiseVariant = 'vertical',
}: CreatorScrollableCardsSectionProps) {
  const ids = ['1', '2', '3', '4'];
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const amount = scrollRef.current.offsetWidth * 0.75;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -amount : amount,
      behavior: 'smooth',
    });
  };

  const renderCard = (id: string, index: number) => {
    if (type === 'quest') return <QuestCard key={`quest-${id}`} id={id} />;
    if (merchandiseVariant === 'horizontal')
      return <MerchandiseCardHorizontal key={`merch-${id}`} id={id} />;
    return <MerchandiseCard key={`merch-${id}`} id={id} priority={index < 4} />;
  };

  return (
    <section className="relative pt-2 pb-4">
      <div className="lg:max-w-7xl lg:mx-auto pl-4 pr-8">
        <h2
          className={[
            'font-dela-gothic-one text-lg sm:text-xl mb-4',
            color === 'white' ? 'text-white' : 'text-black',
          ].join(' ')}
        >
          {title}
        </h2>

        <div className="relative">
          <button
            type="button"
            aria-label="Scroll left"
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <Image
              src="/images/next_button.svg"
              alt="Previous"
              width={36}
              height={36}
              style={{ transform: 'rotate(180deg)' }}
            />
          </button>

          <div
            ref={scrollRef}
            className="flex overflow-x-auto shrink-0 gap-x-4 px-10 py-8 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]"
          >
            {ids.map((id, index) => (
              <div key={id} className="shrink-0 w-44 lg:w-72">
                {renderCard(id, index)}
              </div>
            ))}
          </div>

          <button
            type="button"
            aria-label="Scroll right"
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 cursor-pointer hover:opacity-80 transition-opacity"
          >
            <Image
              src="/images/next_button.svg"
              alt="Next"
              width={36}
              height={36}
            />
          </button>
        </div>
      </div>
    </section>
  );
}
