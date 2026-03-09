import Image from "next/image";

export const DetailTalentCard = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-y-2">
      <div className="relative">
        <Image src="/images/detail_figure.svg" alt="Detail figure" width={120} height={120} />
        <Image
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          src="/images/example_talent.svg"
          alt="Example talent"
          width={80}
          height={80}
        />
      </div>
      <p className="font-bold text-center text-[12px]">
        Ryuumei
        <br />
        Nymphaea
      </p>
    </div>
  );
};
