import Image from 'next/image';
import { shimmerBlur } from '@/utils/image';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type { Quest } from '@/types/strapi';

interface QuestBannerProps {
  quest?: Quest | null;
}

/**
 * Full-width quest banner image displayed at the top of the quest
 * detail page. Uses a blurred placeholder while loading.
 * Falls back to default image if no quest or image provided.
 */
export function QuestBanner({ quest }: QuestBannerProps) {
  const bannerUrl = quest?.background
    ? getStrapiMediaUrl(quest.background)
    : '/images/quest_banner.png';

  return (
    <section className="w-full max-w-7xl mx-auto px-4 lg:px-0 pt-6">
      <div className="relative w-full h-40 sm:h-50 md:h-60 rounded-2xl overflow-hidden">
        <Image
          src={bannerUrl}
          alt={quest?.title || 'Quest Banner'}
          fill
          priority
          quality={50}
          placeholder="blur"
          blurDataURL={shimmerBlur}
          className="object-cover"
        />
      </div>
    </section>
  );
}
