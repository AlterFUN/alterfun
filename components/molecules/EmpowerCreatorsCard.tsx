import Image from "next/image";
import { shimmerBlur } from '@/utils/image';

interface Props {
  textWhite?: boolean;
  title: string;
  description: string;
  number: string;
}

export const EmpowerCreatorsCard = ({
  textWhite,
  title,
  description,
  number,
}: Props) => {
  return (
    <div className="flex flex-col gap-y-4">
      <div className="border border-black w-[40px] h-[40px] rounded-[12px] bg-white flex justify-center items-center">
        <p className="font-bold text-[16px] text-black">{number}</p>
      </div>
      <Image src="/images/divider.svg" className="w-full" alt="Divider" width={300} height={2} loading="lazy" quality={80} placeholder="blur" blurDataURL={shimmerBlur} />
      <p className={`${textWhite ? "text-white" : "text-black"} font-bold`}>
        {title}
      </p>
      <p className={`${textWhite ? "text-white" : "text-black"} text-[14px]`}>
        {description}
      </p>
    </div>
  );
};
