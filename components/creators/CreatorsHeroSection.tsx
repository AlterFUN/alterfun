/**
 * CreatorsHeroSection Component
 *
 * Hero section for the creators landing page featuring:
 * - Creator name and description text
 * - "Lihat Detail" CTA button linking to creator profile
 * - Animated character image with enter/exit transitions
 *
 * @param selectedTalent     - The currently selected talent data
 * @param isCharacterLeaving - Whether exit animation is active
 * @param isCharacterEntering - Whether enter animation is active
 */
'use client';

import Image from 'next/image';
import Link from 'next/link';

interface CreatorsHeroSectionProps {
  selectedTalent: { id: number; name: string } | undefined;
  isCharacterLeaving: boolean;
  isCharacterEntering: boolean;
}

export default function CreatorsHeroSection({
  selectedTalent,
  isCharacterLeaving,
  isCharacterEntering,
}: CreatorsHeroSectionProps) {
  return (
    <div className="flex flex-col-reverse lg:flex-row max-w-4xl mx-auto transition-all duration-300">
      {/* Creator info — centered on mobile, left on desktop */}
      <div className="flex flex-1 items-end px-4 sm:px-8 md:items-center md:px-12 z-10">
        <div className="max-w-md flex flex-col gap-3 items-center md:items-start text-center md:text-left w-full">
          <h1 className="font-dela-gothic-one text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white drop-shadow-lg">
            {selectedTalent?.name || 'Choose Talent'}
          </h1>
          <p className="text-white/80 text-xs sm:text-sm md:text-base leading-relaxed drop-shadow-md">
            IP berbasis Role-Playing Game pertama di Indonesia. Ada petualangan,
            tarung, teka-teki, dan lucu-lucuan!
          </p>

          {/* Detail button */}
          <Link
            href="/creators/1"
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

      {/* Character image with animation */}
      <div className="flex justify-center items-center">
        <Image
          src="/images/talent.webp"
          alt="Creator Character"
          width={400}
          height={500}
          className={`w-60 sm:w-60 md:w-75 lg:w-87.5 h-auto drop-shadow-2xl transition-all duration-200 ease-out ${
            isCharacterLeaving ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
          } ${isCharacterEntering ? 'character-enter-right' : ''}`}
          loading="lazy"
          sizes="(max-width: 640px) 240px, (max-width: 768px) 240px, (max-width: 1024px) 300px, 350px"
          quality={80}
        />
      </div>
    </div>
  );
}
