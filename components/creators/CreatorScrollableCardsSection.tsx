'use client';

import { MerchandiseCard, QuestCard } from '@/components';

type CreatorScrollableCardsSectionProps = {
  title: string;
  type: 'merchandise' | 'quest';
  color?: 'white' | 'black';
};

export default function CreatorScrollableCardsSection({
  title,
  type,
  color = 'white',
}: CreatorScrollableCardsSectionProps) {
  const ids = ['1', '2', '3', '4'];

  return (
    <section className="relative pt-4 pb-4">
      <div className="lg:max-w-7xl lg:mx-auto pl-4 pr-8">
        <h2
          className={[
            'font-dela-gothic-one text-lg sm:text-xl mb-4',
            color === 'white' ? 'text-white' : 'text-black',
          ].join(' ')}
        >
          {title}
        </h2>

        <div className="flex overflow-x-auto shrink-0 gap-x-4 p-8 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
          {ids.map((id) =>
            type === 'merchandise' ? (
              <MerchandiseCard key={`${type}-${id}`} id={id} />
            ) : (
              <QuestCard key={`${type}-${id}`} id={id} />
            ),
          )}
        </div>
      </div>
    </section>
  );
}
