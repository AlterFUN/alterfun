import Image from 'next/image';
import Link from 'next/link';
import { CardFrame } from '@/components/atoms';

type QuestStatus = 'approved' | 'on-going' | 'rejected';

interface QuestCardProps {
  id?: string | number;
  status?: QuestStatus;
}

const statusConfig: Record<QuestStatus, { label: string; bg: string; text: string }> = {
  approved: { label: '● Approved', bg: 'bg-[#EEFFF6]', text: 'text-[#019455]' },
  'on-going': { label: '● On Going', bg: 'bg-[#EBF1FF]', text: 'text-[#335CFF]' },
  rejected: { label: '● Rejected', bg: 'bg-[#FFEBEC]', text: 'text-[#FB3748]' },
};

export const QuestCard = ({ id = '1', status }: QuestCardProps) => {
  return (
    <Link
      href={`/quests/${id}`}
      className="relative block w-75 h-105 hover:opacity-90 transition-opacity"
    >
      {/* Purple frame */}
      <CardFrame width={300} height={420} />

      <div className="relative z-10 w-full h-full overflow-hidden rounded-2xl bg-white">
        {/* Quest image */}
        <div className="relative">
          <Image
            src="/images/example_quest.svg"
            className="w-full"
            alt="Quest"
            width={300}
            height={200}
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
              <span className="text-[12px] text-[#FF3B30]">⏱</span>
              <p className="text-[12px] font-bold text-[#FF3B30]">6D : 23H</p>
            </div>
          )}
        </div>

        {/* Badges */}
        <div className="absolute top-37 flex-col gap-y-1 left-3.5 flex items-center gap-x-2">
          <div className="flex w-fit items-center gap-x-1 rounded-md bg-[#EEFFF6] py-1 pr-2 pl-1">
            <Image src="/images/check.svg" alt="Check" width={16} height={16} />
            <p className="text-[12px] font-bold text-[#00361F]">50 WLM</p>
          </div>
          <div className="flex w-fit items-center gap-x-1 rounded-md bg-[#EBF1FF] py-1 pr-2 pl-1">
            <Image
              src="/images/information.svg"
              alt="Info"
              width={16}
              height={16}
            />
            <p className="text-[12px] font-bold text-[#335CFF]">Continue</p>
          </div>
        </div>

        <div className="relative flex flex-col px-3.5 py-2 ml-1">
          {/* Quest Title */}
          <p className="text-black text-sm font-semibold">
            Watch 2 Recent Videos
          </p>

          {/* Creator Info */}
          <div className="text-[9px] text-[#5c5c5c]">
            <p>Ryuumei Nymphaea</p>
            <p>Egghead Island</p>
          </div>
        </div>
      </div>
    </Link>
  );
};
