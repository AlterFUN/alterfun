/**
 * AboutHeroSection Component
 *
 * Top section of the About Us page featuring:
 * - AlterFUN logo
 * - "Designed to Support Creators" heading
 * - Platform description paragraph
 * - "Join" CTA button that opens the creator registration modal
 *
 * @param onJoinClick - Callback when the join button is clicked
 */
'use client';

import Image from 'next/image';
import { shimmerBlur } from '@/utils/image';

interface AboutHeroSectionProps {
  onJoinClick: () => void;
}

export default function AboutHeroSection({ onJoinClick }: AboutHeroSectionProps) {
  return (
    <section className="pt-32 lg:pt-44 w-full px-4 sm:px-8 md:px-12 flex flex-col justify-center items-center">
      <div className="flex flex-col justify-center items-center gap-y-6 w-full max-w-4xl px-4 sm:px-8">
        {/* Logo */}
        <Image
          src="/images/logo_purple.svg"
          className="w-32 sm:w-40 md:w-48"
          alt="AlterFUN Logo"
          width={192}
          height={56}
          priority
          quality={80}
          placeholder="blur"
          blurDataURL={shimmerBlur}
        />

        {/* Title */}
        <p className="font-dela-gothic-one text-[16px] sm:text-[18px] md:text-[20px] text-black text-center">
          Designed to Support Creators
        </p>

        {/* Description */}
        <p className="text-muted text-sm sm:text-base md:text-lg text-center leading-relaxed">
          AlterFUN is a quest-based platform where fans support their favorite
          creators by completing real missions. No speculation. No confusing tech.
          Just meaningful contributions, real rewards, and stronger creator
          communities.
        </p>

        {/* Join button */}
        <button onClick={onJoinClick} className="mt-4 cursor-pointer">
          <Image
            src="/images/join_button.svg"
            alt="Join Button"
            width={320}
            height={48}
            loading="lazy"
            quality={80}
            placeholder="blur"
            blurDataURL={shimmerBlur}
          />
        </button>
      </div>
    </section>
  );
}
