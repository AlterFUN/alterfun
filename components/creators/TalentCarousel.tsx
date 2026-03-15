/**
 * TalentCarousel Component
 *
 * Horizontal scrollable carousel of talent cards at the bottom of
 * the creators landing page. Each card shows a talent avatar and
 * highlights the currently selected one.
 *
 * @param talents         - Array of talent data objects
 * @param selectedId      - ID of the currently selected talent
 * @param onTalentClick   - Callback when a talent card is clicked
 */
'use client';

import { DetailTalentCard } from '@/components/molecules';

interface TalentCarouselProps {
  talents: { id: number; name: string }[];
  selectedId: number;
  onTalentClick: (id: number) => void;
}

export default function TalentCarousel({
  talents,
  selectedId,
  onTalentClick,
}: TalentCarouselProps) {
  return (
    <div className="relative w-full bg-black/40 mt-4 pb-12">
      <div className="flex items-center justify-center gap-x-2 overflow-x-scroll overflow-hidden scroll-smooth pl-96 md:pl-0">
        {talents.map((talent) => (
          <DetailTalentCard
            key={talent.id}
            isActive={selectedId === talent.id}
            onClick={() => onTalentClick(talent.id)}
            name={talent.name}
          />
        ))}
      </div>
    </div>
  );
}
