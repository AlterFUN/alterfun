import { ElementFrame } from '@/components/atoms/ElementFrame';
import { getStrapiMediaUrl } from '@/lib/strapi';
import type { Quest } from '@/types/strapi';
import { Clock } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { IoCheckmarkCircle, IoInformationCircle } from 'react-icons/io5';
import RenderIf from '../atoms/RenderIf';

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

function formatRemainingTime(deadline?: string | null): string {
  if (!deadline) return '';

  const now = new Date();
  const end = new Date(deadline);
  const diffMs = end.getTime() - now.getTime();

  if (Number.isNaN(end.getTime()) || diffMs <= 0) return 'Ended';

  const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
  const days = Math.floor(totalHours / 24);
  const hours = totalHours % 24;

  if (days > 0) {
    return `${days}D : ${String(hours).padStart(2, '0')}H`;
  }

  const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
  return `${hours}H : ${String(minutes).padStart(2, '0')}M`;
}

export const QuestCard = ({ id = '1', status, quest }: QuestCardProps) => {
  // Use quest data if provided, otherwise fall back to hardcoded defaults
  const questId = quest?.documentId || id;
  const questTitle = quest?.title || 'Watch 2 Recent Videos';

  // example_quest.svg uses an embedded bitmap pattern that renders blank as a
  // plain <img> tag (Neoxt.js unoptimized mode). Use the character SVG instead
  // as a reliable fallback when no CMS image is set.
  const questImage = quest?.thumbnail
    ? getStrapiMediaUrl(quest.thumbnail)
    : '/images/example_quest_character.svg';
  const creatorName = quest?.creator?.name || 'Ryuumei Nymphaea';
  const creatorAvatar = quest?.creator?.avatar
    ? getStrapiMediaUrl(quest.creator.avatar)
    : '/images/example_quest_character.svg';
  const questReward = quest?.reward;
  const chapterTitle = quest?.chapter?.title || 'Egghead Island';
  const hasDeadline = !!quest?.deadline;
  const remainingTime = formatRemainingTime(quest?.deadline);

  return (
    <ElementFrame
      variant="mobile"
      withOverlay
      className="relative shrink-0 block  lg:w-[280px] group"
    >
      <Link href={`/quests/${questId}`} className="block">
        {/* Quest image */}
        <div className="relative ">
          <div className="relative h-[220px] overflow-hidden rounded-t-2xl">
            <Image
              src={questImage}
              alt={questTitle}
              fill
              sizes="(max-width: 640px) 240px, (max-width: 1024px) 260px, 280px"
              className="rounded-t-2xl object-cover group-hover:scale-105 transition-transform duration-300"
              loading={'eager'}
              quality={40}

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
          ) : hasDeadline ? (
            /* Timer badge — top-left on image */
            <div className="absolute left-6 top-6 flex items-center gap-x-1 rounded-md bg-white py-1 pr-2 pl-1 shadow-sm">
              <Clock size={14} className="fill-timer text-white" />
              <p className="text-[12px] font-bold text-timer">{remainingTime}</p>
            </div>
          ) : null}

          {/* Reward + Continue badges */}
          <div className="flex flex-col md:flex-row gap-1.5 items-start -bottom-2 absolute z-20 px-3 transition-all duration-300">
            <RenderIf condition={!!questReward}>
            <div className="flex w-fit items-center gap-x-1 rounded-md bg-success-bg py-0.5 pr-1.5 pl-1 whitespace-nowrap">
              <IoCheckmarkCircle className="text-accent shrink-0" size={14} />
              <p className="text-[12px] lg:text-[14px] font-bold text-success-dark">
                {questReward}
              </p>
            </div>
            </RenderIf>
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
          <h2 className="text-black text-xs lg:text-sm font-bold">
            {questTitle}
          </h2>

          {/* Creator Info */}
          <div className="flex gap-x-2 items-center mt-1.5">
            {/* {showAvatar && ( */}
            <Image
              src={creatorAvatar}
              alt={creatorName}
              width={32}
              height={32}
              loading="lazy"
              className="hidden lg:block rounded-full shrink-0"
            />
            
            <div className="text-[12px] lg:text-[14px] text-muted">
              <h4 className="text-xs">{creatorName}</h4>
              <p className="text-xs">{chapterTitle}</p>
            </div>
          </div>
        </div>
      </Link>
    </ElementFrame>
  );
};
