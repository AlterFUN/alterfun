'use client';
import Image from 'next/image';
import { useState } from 'react';
import { DetailTalentCard } from '@/components/molecules';
import { shimmerBlur } from '@/utils/image';

export function TalentsSection() {
  const [activeId, setActiveId] = useState<string | null>(null);

  const talents = [
    { id: '1', name: 'Ryuumei Nymphaea' },
    { id: '2', name: 'John Doe' },
    { id: '3', name: 'Jane Doe' },
  ];

  const handleCardClick = (id: string) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section className=" relative w-full min-h-screen bg-talents sm:px-6 sm:py-10 md:px-10 md:py-12 lg:px-12 lg:py-16 flex justify-center items-end overflow-hidden">
      {/* Center character image */}
      <Image
        src="/images/talent.svg"
        alt="talent"
        className="h-250 w-dvh absolute bottom-0 left-1/2 transform -translate-x-1/2 pointer-events-none select-none"
        width={420}
        height={500}
        loading="lazy"
        quality={80}
        placeholder="blur"
        blurDataURL={shimmerBlur}
      />

      {/* Shadow image */}
      <Image
        src="/images/shadow.svg"
        alt="shadow"
        className=" absolute bottom-0 left-0 w-full pointer-events-none select-none"
        width={1440}
        height={200}
        loading="lazy"
        quality={80}
        placeholder="blur"
        blurDataURL={shimmerBlur}
      />

      {/* Content */}
      <div className=" relative z-10 flex flex-col items-center gap-y-4 w-full max-w-6xl mb-12">
        {/* Name */}
        <p className=" font-dela-gothic-one text-lg sm:text-xl md:text-2xl lg:text-3xl text-center text-white">
          Ryuumei Nymphaea
        </p>

        {/* Detail image */}
        <Image
          src="/images/detail_talent.svg"
          alt="details"
          className="  h-auto"
          width={340}
          height={60}
          loading="lazy"
          quality={80}
          placeholder="blur"
          blurDataURL={shimmerBlur}
        />

        {/* Cards grid */}
        <div className=" w-full flex justify-center items-center gap-4 bg-black/20 -mb-12 pb-20">
          {talents.map((talent) => (
            <DetailTalentCard
              key={talent.id}
              isActive={activeId === talent.id}
              onClick={() => handleCardClick(talent.id)}
              name={talent.name}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
