'use client';

import { getSortedCharacters, getStrapiMediaUrl } from '@/lib/strapi';
import type { Character, Creator } from '@/types/strapi';
import { useEffect, useMemo, useRef, useState } from 'react';
import BackLink from './BackLink';
import CharacterSelector from './CharacterSelector';
import CreatorFooter from './CreatorFooter';
import CreatorLiveThumbnail from './CreatorLiveThumbnail';
import MainDisplay from './MainDisplay';
import StatusPanel from './StatusPanel';

type CreatorHeroSectionProps = {
  creator: Creator;
  onNextClick: () => void;
};

export default function CreatorHeroSection({
  creator,
  onNextClick,
}: CreatorHeroSectionProps) {
  // Sort characters: default first, then by sort_order
  const characters = useMemo(() => getSortedCharacters(creator), [creator]);

  // If no characters exist, build a legacy fallback from the creator's avatar
  const fallbackCharacter: Character | null = useMemo(() => {
    if (characters.length > 0) return null;
    if (!creator.avatar) return null;
    return {
      id: 0,
      documentId: 'legacy-avatar',
      name: creator.name,
      slug: null,
      avatar: creator.avatar,
      full_image: creator.avatar,
      description: null,
      is_default: true,
      sort_order: 0,
      createdAt: creator.createdAt,
      updatedAt: creator.updatedAt,
      publishedAt: creator.publishedAt,
    };
  }, [characters, creator]);

  const displayCharacters =
    characters.length > 0
      ? characters
      : fallbackCharacter
        ? [fallbackCharacter]
        : [];

  const [selectedIndex, setSelectedIndex] = useState(0);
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

  const selectedCharacter = displayCharacters[selectedIndex] ?? null;

  const handleCharacterClick = (index: number) => {
    if (index === selectedIndex) return;

    if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    if (enterTimerRef.current) clearTimeout(enterTimerRef.current);

    setIsCharacterEntering(false);
    setIsCharacterLeaving(true);

    exitTimerRef.current = setTimeout(() => {
      setSelectedIndex(index);
      setIsCharacterLeaving(false);
      setIsCharacterEntering(true);

      enterTimerRef.current = setTimeout(() => {
        setIsCharacterEntering(false);
      }, 320);
    }, 180);
  };

  // Resolve the full-body image for the selected character
  const characterImageUrl = selectedCharacter
    ? getStrapiMediaUrl(
        selectedCharacter.full_image ?? selectedCharacter.avatar,
      )
    : '/images/talent.svg';

  return (
    <section className="relative pt-24 mb-0 pb-0">
      <div className="relative max-w-7xl mx-auto">
        <BackLink />

        {/* ── Main Character Display ─────────────────────────────────── */}
        <MainDisplay
          characterImageUrl={characterImageUrl}
          selectedCharacter={selectedCharacter}
          creator={creator}
          isCharacterLeaving={isCharacterLeaving}
          isCharacterEntering={isCharacterEntering}
        />

        {/* ── Stats Panel (right side) ───────────────────────────────── */}
        <StatusPanel creator={creator} />

        {/* ── Character Selector (left side) ─────────────────────────── */}
        <CharacterSelector
          displayCharacters={displayCharacters}
          selectedIndex={selectedIndex}
          handleCharacterClick={handleCharacterClick}
        />

        {/* ── Live Thumbnail (top right) ─────────────────────────────── */}
        <CreatorLiveThumbnail />
      </div>

      {/* ── Creator Info Footer ────────────────────────────────────────── */}
      <CreatorFooter creator={creator} onNextClick={onNextClick} />
    </section>
  );
}
