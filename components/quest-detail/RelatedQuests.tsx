/**
 * RelatedQuests Component
 *
 * Sidebar card that displays a list of related quest items with
 * thumbnail images, titles, and reward/continue badges.
 * Data is sourced from the dummy data module.
 */
import Image from 'next/image';
import { shimmerBlur } from '@/utils/image';
import { relatedQuests } from '@/data/dummy';

export default function RelatedQuests() {
  return (
    <div className="border border-gray-200 rounded-2xl p-5">
      <h3 className="font-bold text-base text-black mb-4">Misi yang Relevan</h3>
      <div className="flex flex-col gap-4">
        {relatedQuests.map((quest, i) => (
          <div key={i} className="flex items-center gap-3 cursor-pointer group">
            <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
              <Image
                src={quest.image}
                alt={quest.title}
                fill
                quality={80}
                loading="lazy"
                placeholder="blur"
                blurDataURL={shimmerBlur}
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-black font-bold text-sm truncate group-hover:text-brand transition-colors">
                {quest.title}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-success text-xs font-bold flex items-center gap-1">
                  💚 {quest.reward}
                </span>
                <span className="text-brand text-xs font-bold flex items-center gap-1 cursor-pointer">
                  💜 Continue
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
