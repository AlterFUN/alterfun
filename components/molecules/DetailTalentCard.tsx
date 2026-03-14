import Image from 'next/image';
import { shimmerBlur } from '@/utils/image';

interface DetailTalentCardProps {
  id?: string | number;
  isActive?: boolean;
  onClick?: () => void;
  name?: string;
}

export const DetailTalentCard = ({
  isActive = false,
  onClick,
  name,
}: DetailTalentCardProps) => {
  return (
    <div
      className="flex flex-col items-center justify-between gap-y-2  mt-12"
      onClick={onClick}
    >
      {/* Fixed wrapper — avatar never shifts, figure animates around it */}
      <div className="relative w-25 h-25 left-2 -top-3 cursor-pointer">
        {/* Figure overlay — always in DOM, animates in/out */}
        <Image
          src="/images/detail_figure.svg"
          alt="Detail figure"
          width={100}
          height={100}
          loading="lazy"
          quality={80}
          placeholder="blur"
          blurDataURL={shimmerBlur}
          className={`absolute -left-2.5 -top-3  transition-all duration-300 ease-out pointer-events-none ${
            isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
          }`}
        />
        {/* Avatar — static, always centered */}
        <Image
          src="/images/example_talent.svg"
          alt="Example talent"
          width={80}
          height={80}
          loading="lazy"
          quality={80}
          placeholder="blur"
          blurDataURL={shimmerBlur}
          className="relative z-10"
        />
      </div>

      <div className="w-">
        <p className="font-bold text-center text-white mt-4 text-[12px] leading-tight ">
          {name}
        </p>
      </div>
    </div>
  );
};
