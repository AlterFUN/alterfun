import Image from 'next/image';
import Link from 'next/link';
import { CardFrame } from '@/components/atoms';
import { shimmerBlur } from '@/utils/image';

type QuestStatus = 'approved' | 'on-going' | 'rejected';

interface QuestCardProps {
  id?: string | number;
  status?: QuestStatus;
}

const statusConfig: Record<QuestStatus, { label: string; bg: string; text: string }> = {
  approved: { label: '● Approved', bg: 'bg-success-bg', text: 'text-success' },
  'on-going': { label: '● On Going', bg: 'bg-info-bg', text: 'text-info' },
  rejected: { label: '● Rejected', bg: 'bg-danger-bg', text: 'text-danger' },
};

export const QuestCard = ({ id = '1', status }: QuestCardProps) => {
  return (
    <Link
      href={`/quests/${id}`}
      className="relative block w-full hover:opacity-90 transition-opacity"
    >
      {/* Purple frame */}
      <CardFrame className="!w-full !h-full" />

      <div className="relative z-10 w-full overflow-hidden rounded-2xl bg-white">
        {/* Quest image */}
        <div className="relative">
          <Image
            src="/images/example_quest.svg"
            className="w-full"
            alt="Quest"
            width={300}
            height={200}
            loading="lazy"
            quality={80}
            placeholder="blur"
            blurDataURL={shimmerBlur}
          />

          {/* Status badge — top-left on image (when status is provided) */}
          {status ? (
            <div
              className={`absolute left-3 top-3 flex items-center gap-x-1 rounded-md py-1 px-2 shadow-sm ${statusConfig[status].bg}`}
            >
              <p className={`text-[11px] font-bold ${statusConfig[status].text}`}>
                {statusConfig[status].label}
              </p>
            </div>
          ) : (
            /* Timer badge — top-left on image */
            <div className="absolute left-3 top-3 flex items-center gap-x-1 rounded-md bg-white py-1 pr-2 pl-1 shadow-sm">
              <span className="text-[12px] text-timer">⏱</span>
              <p className="text-[12px] font-bold text-timer">6D : 23H</p>
            </div>
          )}
        </div>

        {/* Badges */}
        <div className="flex-col gap-y-1 left-3.5 flex items-start gap-x-2 -mt-5 relative z-10 px-3.5">
          <div className="flex w-fit items-center gap-x-1 rounded-md bg-success-bg py-1 pr-2 pl-1">
            <Image src="/images/check.svg" alt="Check" width={16} height={16} loading="lazy" quality={80} placeholder="blur" blurDataURL={shimmerBlur} />
            <p className="text-[12px] font-bold text-success-dark">50 WLM</p>
          </div>
          <div className="flex w-fit items-center gap-x-1 rounded-md bg-info-bg py-1 pr-2 pl-1">
            <Image
              src="/images/information.svg"
              alt="Info"
              width={16}
              height={16}
              loading="lazy"
              quality={80}
              placeholder="blur"
              blurDataURL={shimmerBlur}
            />
            <p className="text-[12px] font-bold text-info">Continue</p>
          </div>
        </div>

        <div className="relative flex flex-col px-3.5 py-2">
          {/* Quest Title */}
          <p className="text-black text-sm font-semibold">
            Watch 2 Recent Videos
          </p>

          {/* Creator Info */}
          <div className="text-[9px] text-muted">
            <p>Ryuumei Nymphaea</p>
            <p>Egghead Island</p>
          </div>
        </div>
      </div>
    </Link>
  );
};
