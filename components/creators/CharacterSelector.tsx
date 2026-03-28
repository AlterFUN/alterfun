import { getStrapiMediaUrl } from '@/lib/strapi';
import { Character } from '@/types/strapi';
import Image from 'next/image';
import React from 'react';

interface CharacterSelectorProps {
  displayCharacters: Character[];
  selectedIndex: number;
  handleCharacterClick: (index: number) => void;
}

export default function CharacterSelector({
  displayCharacters,
  selectedIndex,
  handleCharacterClick,
}: CharacterSelectorProps) {
  if (!displayCharacters || displayCharacters.length === 0) return null;

  return (
    <div className="absolute left-3 md:left-6 top-1/2 lg:top-2/5 z-50 -translate-y-1/2 flex flex-col items-center">
      {/* Top Divider Line */}
      <div className="w-px h-16 md:h-24 bg-white/40 mb-2" />

      <div className="flex flex-col gap-y-1 md:gap-y-2 items-center">
        {displayCharacters.map((char, index) => {
          const isActive = selectedIndex === index;
          const hasAvatar = !!char.avatar?.url;
          const initial = char.name?.charAt(0)?.toUpperCase() || '?';

          return (
            <div
              key={char.documentId}
              className="relative flex items-center justify-center w-16 h-16 md:w-18 md:h-18 shrink-0"
            >
              {/* Active Outline Decorative Frame */}
              {isActive && (
                <Image
                  src="/assets/creators/union-active.svg"
                  alt=""
                  fill
                  aria-hidden="true"
                  className="pointer-events-none drop-shadow-md"
                />
              )}

              {/* Character Button */}
              <button
                type="button"
                aria-pressed={isActive}
                aria-label={char.name || 'Select character'}
                onClick={() => handleCharacterClick(index)}
                className={`relative z-10 flex items-center justify-center rounded-full overflow-hidden transition-all duration-300 bg-white w-10 h-10 md:w-12 md:h-12 cursor-pointer ${
                  isActive
                    ? 'opacity-100 shadow-lg scale-110'
                    : 'opacity-60 grayscale hover:opacity-100 hover:grayscale-0 hover:scale-105'
                }`}
              >
                {hasAvatar ? (
                  <Image
                    src={getStrapiMediaUrl(char.avatar)}
                    alt={char.name || 'Character avatar'}
                    fill
                    sizes="(max-width: 768px) 40px, 56px"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="w-full h-full bg-brand flex items-center justify-center">
                    <span className="text-white font-bold text-sm md:text-base">
                      {initial}
                    </span>
                  </div>
                )}
              </button>
            </div>
          );
        })}
      </div>

      {/* Bottom Divider Line */}
      <div className="w-px h-16 md:h-24 bg-white/40 mt-2" />
    </div>
  );
}
