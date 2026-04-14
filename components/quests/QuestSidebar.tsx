import Image from 'next/image';
import { shimmerBlur } from '@/utils/image';
import { LoginButton } from '@/components/atoms/LoginButton';
import { Twitter, X } from 'lucide-react';
import { FaInstagram, FaTwitter, FaXTwitter } from 'react-icons/fa6';
import { SubmitButton } from '../atoms';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type { Quest } from '@/types/strapi';

/**
 * Quest detail sidebar with prize information, social sharing,
 * and related quests. Renders as the right column on desktop
 * and stacks below the main content on mobile.
 */

interface QuestSidebarProps {
  quest?: Quest | null;
  relatedQuests?: Quest[];
  submitted: boolean;
  onParticipateClick: () => void;
}

export function QuestSidebar({
  quest,
  relatedQuests = [],
  submitted,
  onParticipateClick,
}: QuestSidebarProps) {
  return (
    <div className="w-full lg:w-75 shrink-0 flex flex-col gap-6">
      {/* Prize Card */}
      <div className="border border-gray-200 rounded-2xl p-5">
        <h3 className="font-bold text-base text-black mb-3">Prize</h3>

        {/* Divider below title */}
        <Image
          src="/images/divider.svg"
          alt=""
          width={406}
          height={4}
          className="w-full mb-4"
          loading="lazy"
        />

        {/* Prize Tiers — stepper with connector lines */}
        <div className="flex flex-col mb-6">
          {quest && [
            quest.prize_1st,
            quest.prize_2nd,
            quest.prize_3rd,
            quest.prize_4th,
          ]
            .filter(Boolean)
            .map((prize, i, arr) => (
              <div key={i} className="flex gap-3">
                {/* Left: circle + connector line */}
                <div className="flex flex-col items-center">
                  {i === 0 ? (
                    <Image
                      src="/assets/global/diamond-fill.svg"
                      width={24}
                      height={24}
                      alt="Top prize"
                      className="mt-0.5 -ml-0.5"
                    />
                  ) : (
                    <div className="w-4 h-4 rounded-full border-2  flex items-center justify-center shrink-0 mt-0.5 bg-zinc-300 border-zinc-300">
                      <div className="w-2 h-2 rounded-full bg-zinc-400" />
                    </div>
                  )}
                  {i > 0 && i < arr.length - 1 && (
                    <div
                      className="w-px flex-1 my-1"
                      style={{
                        background:
                          'linear-gradient(to bottom, #844DFF66, #d1d5db)',
                      }}
                    />
                  )}
                </div>

                {/* Right: rank badge + amount */}
                <div
                  className={`flex items-center gap-2 ${i < arr.length - 1 ? 'pb-4' : ''}`}
                >
                  <span
                    className={[
                      'text-sm font-bold',
                      i === 0 ? 'text-[#00BE68] -ml-2 mt-1' : 'text-gray-700',
                    ].join(' ')}
                  >
                    {i === 0
                      ? `${prize} Total Price`
                      : prize}
                  </span>
                </div>
              </div>
            ))}
        </div>

        {/* Participate Button */}
        {submitted ? (
          <SubmitButton
            onClick={() => {}}
            label="Submitted"
            disabled
            className="w-full h-12"
          />
        ) : (
          <LoginButton
            onClick={onParticipateClick}
            label="Participate"
            className="w-full h-12"
          />
        )}
      </div>

      {/* Share Section */}
      <div className="border border-gray-200 rounded-2xl p-5">
        <h3 className="font-bold text-base text-black mb-3">Bagikan Misi</h3>
        <Image
          src="/images/divider.svg"
          alt=""
          width={406}
          height={4}
          className="w-full mb-4"
          loading="lazy"
        />
        <div className="flex items-center gap-3">
          {/* X / Twitter */}
          <button className="w-10 h-10 rounded-xl bg-[#EEFFF6] flex items-center justify-center hover:bg-gray-800 transition-colors cursor-pointer">
            <FaXTwitter size={16} color="black" />
          </button>
          {/* Instagram */}
          <button className="w-10 h-10 rounded-xl bg-[#EEFFF6] flex items-center justify-center hover:bg-gray-800 transition-colors cursor-pointer">
            <FaInstagram size={16} color="black" />
          </button>
        </div>
      </div>

      {/* Related Quests */}
      <div className="border border-gray-200 rounded-2xl p-5">
        <h3 className="font-bold text-base text-black mb-3">
          Misi yang Relevan
        </h3>
        <Image
          src="/images/divider.svg"
          alt=""
          width={406}
          height={4}
          className="w-full mb-4"
          loading="lazy"
        />
        <div className="flex flex-col gap-4">
          {relatedQuests.map((relatedQuest, i) => (
            <div
              key={i}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0">
                <Image
                  src={
                    relatedQuest.thumbnail
                      ? getStrapiMediaUrl(relatedQuest.thumbnail)
                      : '/images/example_quest.svg'
                  }
                  alt={relatedQuest.title || 'Related Quest'}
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
                  {relatedQuest.title || 'Untitled Quest'}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  {relatedQuest.reward && (
                    <span className="text-success text-xs font-bold flex items-center">
                      <Image
                        src="/assets/global/diamond-fill.svg"
                        width={24}
                        height={24}
                        alt="Reward"
                      />
                      {relatedQuest.reward}
                    </span>
                  )}
                  <span className="text-brand text-xs font-bold flex items-center cursor-pointer">
                    <Image
                      src="/assets/global/diamond_fill_brand.svg"
                      width={24}
                      height={24}
                      alt="Continue"
                    />
                    Continue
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
