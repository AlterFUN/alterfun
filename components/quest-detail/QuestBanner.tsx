/**
 * QuestBanner Component
 *
 * Full-width banner image displayed at the top of a quest detail page.
 * Uses Next.js Image with shimmer blur placeholder for smooth loading.
 */
import Image from 'next/image';


export default function QuestBanner() {
  return (
    <section className="w-full max-w-5xl mx-auto px-4 sm:px-8 pt-6">
      <div className="relative w-full h-[160px] sm:h-[200px] md:h-[240px] rounded-2xl overflow-hidden">
        <Image
          src="/images/quest_banner.webp"
          alt="Quest Banner"
          fill
          priority
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 960px"
          quality={80}
          className="object-cover"
        />
      </div>
    </section>
  );
}
