import Image from "next/image";
import Link from "next/link";

interface MerchandiseCardProps {
  id?: string | number;
}

export const MerchandiseCard = ({ id = "1" }: MerchandiseCardProps) => {
  return (
    <Link href={`/merchandise/${id}`} className="relative block mx-auto hover:opacity-90 transition-opacity">
      <Image src="/images/figure.svg" className="absolute top-0 left-0" alt="Figure overlay" width={300} height={40} />
      <Image src="/images/example_product.svg" alt="Product" width={300} height={200} />
      <div className="pt-[24px] px-[16px] pb-[16px] flex flex-col gap-y-[8px] relative">
        <div className="absolute -top-3 flex items-center gap-x-2">
          <div className="bg-[#EBF1FF] py-[4px] pr-[8px] pl-[4px] w-fit rounded-[6px] flex items-center gap-x-1">
            <Image src="/images/box.svg" alt="Box" width={16} height={16} />
            <p className="text-[#335CFF] text-[12px] font-bold">Physical</p>
          </div>
          <div className="bg-[#FFEBEC] py-[4px] pr-[8px] pl-[4px] w-fit rounded-[6px] flex items-center gap-x-1">
            <Image src="/images/fire.svg" alt="Hot" width={16} height={16} />
            <p className="text-[12px] font-bold text-[#FB3748]">Hot</p>
          </div>
          <div className="bg-[#FFF3EB] py-[4px] pr-[8px] pl-[4px] w-fit rounded-[6px] flex items-center gap-x-1">
            <Image src="/images/dot.svg" alt="Remaining" width={16} height={16} />
            <p className="text-[#FA7319] text-[12px] font-bold">12 Left</p>
          </div>
        </div>
        <div className="flex items-center gap-x-2">
          <p className="text-[#019455] font-bold">550k COIN</p>
          <p className="text-[#A3A3A3] text-[12px] line-through">700k COIN</p>
          <div className="bg-[#FFEBEC] rounded-[6px] py-[4px] pl-[4px] pr-[8px] flex gap-x-1 items-center">
            <Image src="/images/discount.svg" alt="Discount" width={16} height={16} />
            <p className="text-[12px] font-bold text-[#FB3748]">20%</p>
          </div>
        </div>
        <p className="text-black font-bold text-[14px]">Merchandise Name</p>
        <div className="flex gap-x-2 items-center">
          <Image src="/images/example_quest_character.svg" alt="Creator" width={32} height={32} />
          <div>
            <p className="text-[12px] text-[#5C5C5C]">By Ryuumei Nymphaea</p>
            <p className="text-[12px] text-[#5C5C5C]">Chapter Egghead Island</p>
          </div>
        </div>
      </div>
    </Link>
  );
};
