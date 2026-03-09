import Image from "next/image";
import Link from "next/link";

interface QuestCardProps {
  id?: string | number;
}

export const QuestCard = ({ id = "1" }: QuestCardProps) => {
  return (
    <Link href={`/quests/${id}`} className="relative block hover:opacity-90 transition-opacity">
      <Image
        src="/images/example_quest.svg"
        className="w-full rounded-t-[16px]"
        alt="Quest"
        width={300}
        height={200}
      />
      <Image src="/images/figure.svg" className="absolute top-0 left-0 w-full" alt="Figure overlay" width={300} height={40} />
      <div className="pt-[24px] px-[24px] pb-[16px] flex flex-col gap-[8px] relative">
        {/* Badges */}
        <div className="absolute -top-3 flex items-center gap-x-2">
          <div className="bg-[#EEFFF6] py-[4px] pr-[8px] pl-[4px] w-fit rounded-[6px] flex items-center gap-x-1">
            <Image src="/images/check.svg" alt="Check" width={16} height={16} />
            <p className="text-[#00361F] text-[12px] font-bold">50 WLK</p>
          </div>
          <div className="bg-[#EBF1FF] py-[4px] pr-[8px] pl-[4px] w-fit rounded-[6px] flex items-center gap-x-1">
            <Image src="/images/information.svg" alt="Info" width={16} height={16} />
            <p className="text-[#335CFF] text-[12px] font-bold">Continue</p>
          </div>
        </div>

        {/* Quest Title */}
        <p className="text-black font-bold text-[14px] sm:text-[15px] md:text-[16px]">
          Watch 2 Recent Videos
        </p>

        {/* Creator Info */}
        <div className="flex gap-x-2 items-center">
          <Image src="/images/example_quest_character.svg" alt="Creator" width={32} height={32} />
          <div>
            <p className="text-[#5C5C5C] text-[12px]">By Ryuumei Nymphaea</p>
            <p className="text-[#5C5C5C] text-[12px]">Chapter Egghead Island</p>
          </div>
        </div>
      </div>
    </Link>
  );
};
