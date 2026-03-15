import Image from 'next/image';
import { shimmerBlur } from '@/utils/image';
import { relatedQuests } from '@/data/dummy';

/**
 * Quest detail sidebar with prize information, social sharing,
 * and related quests. Renders as the right column on desktop
 * and stacks below the main content on mobile.
 */

interface QuestSidebarProps {
  submitted: boolean;
  onParticipateClick: () => void;
}

export function QuestSidebar({ submitted, onParticipateClick }: QuestSidebarProps) {
  return (
    <div className="w-full lg:w-[300px] flex-shrink-0 flex flex-col gap-6">
      {/* Prize Card */}
      <div className="border border-gray-200 rounded-2xl p-5">
        <h3 className="font-bold text-base text-black mb-4">Prize</h3>

        {/* Total Prize */}
        <div className="flex items-center gap-2 mb-5">
          <span className="text-brand text-lg">💎</span>
          <span className="font-bold text-brand text-base">
            800K WLM Total Price
          </span>
        </div>

        {/* Prize Tiers */}
        <div className="flex flex-col gap-3 mb-6">
          {[
            { amount: '500K WLM', active: false },
            { amount: '200K WLM', active: false },
            { amount: '100K WLM', active: false },
          ].map((tier, i) => (
            <div key={i} className="flex items-center gap-3">
              <div
                className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                  tier.active ? 'border-brand' : 'border-gray-300'
                }`}
              >
                {tier.active && (
                  <div className="w-2 h-2 rounded-full bg-brand" />
                )}
              </div>
              <span className="text-sm text-muted font-bold">
                {tier.amount}
              </span>
            </div>
          ))}
        </div>

        {/* Participate Button */}
        {submitted ? (
          <button
            disabled
            className="w-full bg-gray-200 text-gray-400 font-bold text-sm py-3 rounded-full cursor-not-allowed"
          >
            Submitted
          </button>
        ) : (
          <button
            onClick={onParticipateClick}
            className="w-full bg-brand text-white font-bold text-sm py-3 rounded-full hover:bg-brand-hover transition-colors cursor-pointer"
          >
            Participate
          </button>
        )}
      </div>

      {/* Share Section */}
      <div className="border border-gray-200 rounded-2xl p-5">
        <h3 className="font-bold text-base text-black mb-3">
          Bagikan Misi
        </h3>
        <div className="flex items-center gap-3">
          {/* X / Twitter */}
          <button className="w-10 h-10 rounded-full bg-black flex items-center justify-center hover:bg-gray-800 transition-colors cursor-pointer">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </button>
          {/* Instagram */}
          <button className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] flex items-center justify-center hover:opacity-90 transition-opacity cursor-pointer">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Related Quests */}
      <div className="border border-gray-200 rounded-2xl p-5">
        <h3 className="font-bold text-base text-black mb-4">
          Misi yang Relevan
        </h3>
        <div className="flex flex-col gap-4">
          {relatedQuests.map((quest, i) => (
            <div
              key={i}
              className="flex items-center gap-3 cursor-pointer group"
            >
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
    </div>
  );
}
