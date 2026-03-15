/**
 * Creators Landing Page
 *
 * Full-page hero showcasing available creators/talents.
 * Features an animated character display that transitions when
 * the user selects a different talent from the bottom carousel.
 *
 * Components from @/components/creators handle the hero and carousel.
 */
'use client';

import { useEffect, useRef, useState } from 'react';
import { Footer } from '@/components';
import { CreatorsHeroSection, TalentCarousel } from '@/components/creators';

const talentData = [
  { id: 1, name: 'Wanaloka' },
  { id: 5, name: 'Ryuumei Nymphaea' },
  { id: 6, name: 'Charlie Brown' },
  { id: 7, name: 'Diana Prince' },
  { id: 8, name: 'Ethan Hunt' },
  { id: 9, name: 'Fiona Gallagher' },
  { id: 10, name: 'George Martin' },
];

export default function Creators() {
  const [selectedTalent, setSelectedTalent] = useState(2);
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

  /** Handles talent selection with exit/enter animation sequence */
  const handleTalentClick = (id: number) => {
    if (id === selectedTalent) return;

    if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    if (enterTimerRef.current) clearTimeout(enterTimerRef.current);

    setIsCharacterEntering(false);
    setIsCharacterLeaving(true);

    exitTimerRef.current = setTimeout(() => {
      setSelectedTalent(id);
      setIsCharacterLeaving(false);
      setIsCharacterEntering(true);

      enterTimerRef.current = setTimeout(() => {
        setIsCharacterEntering(false);
      }, 320);
    }, 180);
  };

  return (
    <div
      className="bg-zinc-50 font-sans w-full relative p-0"
      style={{
        backgroundImage: 'url(/assets/creators/background_creator.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="bg-black/40 h-full w-full absolute" />

      {/* Full-page hero */}
      <section className="relative pt-28">
        <CreatorsHeroSection
          selectedTalent={talentData.find((t) => t.id === selectedTalent)}
          isCharacterLeaving={isCharacterLeaving}
          isCharacterEntering={isCharacterEntering}
        />
        <TalentCarousel
          talents={talentData}
          selectedId={selectedTalent}
          onTalentClick={handleTalentClick}
        />
      </section>

      <Footer />
    </div>
  );
}
