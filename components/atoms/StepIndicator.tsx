import Image from "next/image";
import { shimmerBlur } from '@/utils/image';

export function StepIndicator({
  number,
  label,
  active,
}: {
  number: string;
  label: string;
  active?: boolean;
}) {
  return (
    <div className="flex items-center gap-x-2 cursor-pointer">
      {!active ? (
        <div className="rounded-full h-5 w-5 sm:h-5 sm:w-5 bg-brand flex justify-center items-center">
          <p className="text-white font-bold text-[11px] md:text-[12px]">
            {number}
          </p>
        </div>
      ) : (
        <Image src="/images/check_box.svg" alt="Step complete" width={20} height={20} loading="lazy" quality={80} placeholder="blur" blurDataURL={shimmerBlur} />
      )}
      <p className="text-[11px] sm:text-[12px] text-black">{label}</p>
    </div>
  );
}
