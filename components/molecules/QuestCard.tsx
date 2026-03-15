import { shimmerBlur } from '@/utils/image';
import Image from 'next/image';
import Link from 'next/link';
import { IoCheckmarkCircle, IoInformationCircle } from 'react-icons/io5';

type QuestStatus = 'approved' | 'on-going' | 'rejected';

interface QuestCardProps {
  id?: string | number;
  status?: QuestStatus;
}

const statusConfig: Record<
  QuestStatus,
  { label: string; bg: string; text: string }
> = {
  approved: { label: '● Approved', bg: 'bg-success-bg', text: 'text-success' },
  'on-going': { label: '● On Going', bg: 'bg-info-bg', text: 'text-info' },
  rejected: { label: '● Rejected', bg: 'bg-danger-bg', text: 'text-danger' },
};

export const QuestCard = ({ id = '1', status }: QuestCardProps) => {
  return (
    <Link
      href={`/quests/${id}`}
      className="relative block w-full group border hover:border-2 border-zinc-100 hover:scale-105 hover:border-brand rounded-2xl transition-all duration-300"
    >
      {/* Purple frame */}
      {/* <CardFrame className="w-full! h-full!" /> */}

      <div className="relative z-10 w-full overflow-hidden rounded-2xl bg-white ">
        {/* Quest image */}
        <div className="relative">
          <Image
            src="/images/example_quest.svg"
            className="w-full group-hover:scale-105 transition-transform duration-300"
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
              <p
                className={`text-[11px] font-bold ${statusConfig[status].text}`}
              >
                {statusConfig[status].label}
              </p>
            </div>
          ) : (
            /* Timer badge — top-left on image */
            <div className="absolute left-6 top-6 flex items-center gap-x-1 rounded-md bg-white py-1 pr-2 pl-1 shadow-sm">
              <span className="text-[12px] text-timer">⏱</span>
              <p className="text-[12px] font-bold text-timer">6D : 23H</p>
            </div>
          )}

          {/* Badges */}
          <div className="flex flex-col md:flex-row gap-y-1 items-start gap-x-2 -bottom-2 absolute z-10 px-3.5 transition-all duration-300">
            <div className="flex w-fit items-center gap-x-1 rounded-md bg-success-bg py-1 pr-2 pl-1">
              <IoCheckmarkCircle className="text-accent" size={16} />
              <p className="text-[12px] font-bold text-success-dark">50 WLM</p>
            </div>
            <div className="flex w-fit items-center gap-x-1 rounded-md bg-info-bg py-1 pr-2 pl-1">
              <IoInformationCircle className="text-info" size={16} />
              <p className="text-[12px] font-bold text-info">Continue</p>
            </div>
          </div>
        </div>

        <div className="relative flex flex-col px-4 pt-4 pb-2 bg-white">
          {/* Quest Title */}
          <h2 className="text-black text-xs md:text-sm font-bold">
            Watch 2 Recent Videos
          </h2>

          {/* Creator Info */}
          <div className="text-[9px] text-muted">
            <h4>Ryuumei Nymphaea</h4>
            <p>Egghead Island</p>
          </div>
        </div>
      </div>
    </Link>
  );
};
