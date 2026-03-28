import { getStrapiMediaUrl } from '@/lib/strapi';
import { Creator } from '@/types/strapi';
import Image from 'next/image';

interface DetailTalentCardProps {
  id?: string | number;
  isActive?: boolean;
  onClick?: () => void;
  name?: string;
  avatar?: string;
  creator?: Creator;
}

export const DetailTalentCard = ({
  isActive = false,
  onClick,
  name,
  creator,
}: DetailTalentCardProps) => {
  return (
    <div
      className="flex flex-col items-center justify-between  mt-12"
      onClick={onClick}
    >
      {/* Fixed wrapper — avatar never shifts, figure animates around it */}
      <div className="relative w-25 h-25  -top-3 cursor-pointer flex flex-col justify-center items-center">
        {/* Figure overlay — always in DOM, animates in/out */}
        <Image
          src="/images/detail_figure.svg"
          alt="Detail figure"
          width={110}
          height={110}
          loading="lazy"
          // quality={80}
          // style={{ width: 'auto', height: 'auto' }}
          className={`absolute  -top-4.5 transition-all duration-300 ease-out pointer-events-none ${
            isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
          }`}
        />
        {/* Avatar — static, always centered */}
        <Image
          src={getStrapiMediaUrl(creator?.avatar)}
          alt={name || 'talent'}
          width={80}
          height={80}
          loading="lazy"
          quality={80}
          className="relative z-10 w-20 h-20 object-contain object-bottom"
        />
      </div>

      <div className="w-full h-12">
        <p className="font-bold text-center text-white mt-4 text-[12px] leading-tight text-ellipsis">
          {name}
        </p>
      </div>
    </div>
  );
};
