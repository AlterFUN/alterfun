import { shimmerBlur } from '@/utils/image';
import Image from 'next/image';
import Link from 'next/link';
import { IoCheckmarkCircle, IoInformationCircle } from 'react-icons/io5';
import { ElementFrame } from '@/components/atoms/ElementFrame';
import { Clock } from 'lucide-react';
import type { Quest } from '@/types/strapi';
import { getStrapiMediaUrl } from '@/lib/strapi';

type QuestStatus = 'approved' | 'on-going' | 'rejected';

interface QuestCardProps {
  id?: string | number;
  status?: QuestStatus;
  showAvatar?: boolean;
  quest?: Quest;
}

const statusConfig: Record<
  QuestStatus,
  { label: string; bg: string; text: string }
> = {
  approved: { label: '● Approved', bg: 'bg-success-bg', text: 'text-success' },
  'on-going': { label: '● On Going', bg: 'bg-info-bg', text: 'text-info' },
  rejected: { label: '● Rejected', bg: 'bg-danger-bg', text: 'text-danger' },
};

export const QuestCard = ({
  id = '1',
  status,
  showAvatar = true,
  quest,
}: QuestCardProps) => {
  // Use quest data if provided, otherwise fall back to hardcoded defaults
  const questId = quest?.documentId || id;
  const questTitle = quest?.title || 'Watch 2 Recent Videos';
  // example_quest.svg uses an embedded bitmap pattern that renders blank as a
  // plain <img> tag (Next.js unoptimized mode). Use the character SVG instead
  // as a reliable fallback when no CMS image is set.
  const questImage = quest?.image ? getStrapiMediaUrl(quest.image) : '/images/example_quest_character.svg';
  const creatorName = quest?.creator?.name || 'Ryuumei Nymphaea';
  const creatorAvatar = quest?.creator?.avatar ? getStrapiMediaUrl(quest.creator.avatar) : '/images/example_quest_character.svg';
  const questReward = quest?.reward || '50 Coin';
  const chapterTitle = quest?.chapter?.title || 'Egghead Island';
  return (
    <ElementFrame
      variant="mobile"
      withOverlay
      className="relative shrink-0 block w-auto group"
    >
      <Link href={`/quests/${questId}`} className="block">
        {/* Quest image */}
        <div className="relative ">
          <div className="relative overflow-hidden rounded-t-2xl">
            <Image
              src={questImage}
              className="w-full rounded-t-2xl group-hover:scale-105 transition-transform duration-300"
              alt={questTitle}
              width={300}
              height={200}
              loading="lazy"
              quality={80}
              placeholder="blur"
              blurDataURL={shimmerBlur}
            />
          </div>

          {/* Status badge — top-left on image (when status is provided) */}
          {status ? (
            <div
              className={`absolute left-3 top-3 flex items-center gap-x-1 rounded-md py-1 px-2 shadow-sm ${statusConfig[status].bg}`}
            >
              <p
                className={`text-[11px] font-bold ${statusConfig[status].text}`}
              >
                {statusConfig[status].label}
              </p>
            </div>
          ) : (
            /* Timer badge — top-left on image */
            <div className="absolute left-6 top-6 flex items-center gap-x-1 rounded-md bg-white py-1 pr-2 pl-1 shadow-sm">
              <Clock size={14} className="fill-timer text-white" />
              <p className="text-[12px] font-bold text-timer">6D : 23H</p>
            </div>
          )}

          {/* Reward + Continue badges */}
          <div className="flex flex-col md:flex-row gap-1.5 items-start -bottom-2 absolute z-20 px-3 transition-all duration-300">
            <div className="flex w-fit items-center gap-x-1 rounded-md bg-success-bg py-0.5 pr-1.5 pl-1 whitespace-nowrap">
              <IoCheckmarkCircle className="text-accent shrink-0" size={14} />
              <p className="text-[12px] lg:text-[14px] font-bold text-success-dark">
                {questReward}
              </p>
            </div>
            <div className="flex w-fit items-center gap-x-1 rounded-md bg-info-bg py-0.5 pr-1.5 pl-1 whitespace-nowrap">
              <IoInformationCircle className="text-info shrink-0" size={14} />
              <p className="text-[12px] lg:text-[14px] font-bold text-info">
                Continue
              </p>
            </div>
          </div>
        </div>

        {/* Card body */}
        <div className="flex flex-col px-4 pt-4 pb-2">
          {/* Quest Title */}
          <h2 className="text-black text-xs lg:text-lg font-bold">
            {questTitle}
          </h2>

          {/* Creator Info */}
          <div className="flex gap-x-2 items-center mt-1.5">
            {showAvatar && (
              <Image
                src={creatorAvatar}
                alt={creatorName}
                width={32}
                height={32}
                loading="lazy"
                className="hidden lg:block rounded-full shrink-0"
                quality={80}
              />
            )}
            <div className="text-[12px] lg:text-[14px] text-muted">
              <h4>{creatorName}</h4>
              <p>{chapterTitle}</p>
            </div>
          </div>
        </div>
      </Link>
    </ElementFrame>
  );
};
