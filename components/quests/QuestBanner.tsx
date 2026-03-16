import Image from 'next/image';
import { shimmerBlur } from '@/utils/image';

/**
 * Full-width quest banner image displayed at the top of the quest
 * detail page. Uses a blurred placeholder while loading.
 */
export function QuestBanner() {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-6">
      <div className="relative w-full h-[160px] sm:h-[200px] md:h-[240px] rounded-2xl overflow-hidden">
        <Image
          src="/images/quest_banner.png"
          alt="Quest Banner"
          fill
          priority
          quality={80}
          placeholder="blur"
          blurDataURL={shimmerBlur}
          className="object-cover"
        />
      </div>
    </section>
  );
}
