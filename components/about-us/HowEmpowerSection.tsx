'use client';

import Image from 'next/image';
import { useState } from 'react';
import { EmpowerCreatorsCard } from '@/components/molecules/EmpowerCreatorsCard';
import { CreatorModal } from '@/components/organisms/CreatorModal';
import { empowerCreatorsData } from '@/data/dummy';
import { shimmerBlur } from '@/utils/image';
import { CreatorForm } from '../organisms';

/**
 * "How AlterFUN Empowers Creators" section — dark-themed section
 * displaying empowerment cards in a responsive grid, a decorative
 * background image, and the creator sign-up form.
 */
export function HowEmpowerSection() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <section
        style={{ backgroundColor: '#140536' }}
        className="w-full bg-footer-about-us px-4 sm:px-8 md:px-16 pt-16 pb-16 sm:pt-20 sm:pb-20 relative"
      >
        {/* Title & Empower Cards */}
        <div className="flex flex-col gap-6 w-full items-center justify-center mx-auto">
          <p className="text-center font-bold text-white font-dela-gothic-one text-[16px] sm:text-[18px] md:text-[20px] mb-6">
            How AlterFUN Empowers Creators
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {empowerCreatorsData.map((card) => (
              <EmpowerCreatorsCard key={card.number} textWhite {...card} />
            ))}
          </div>
        </div>

        {/* Background Image + Creator Card */}
        <div className="relative mt-16 overflow-hidden rounded-2xl min-h-105 flex flex-col md:flex-row items-center justify-end ">
          {/* Full-width background image — left to right */}
          <div className="hidden md:block absolute w-3/4 left-0 h-full ">
            <Image
              src="/assets/home/join-us.png"
              className="object-cover object-right"
              alt="Footer Background"
              fill
              // loading="lazy"
              quality={80}
              placeholder="blur"
              priority
              blurDataURL={shimmerBlur}
            />
            <div className="absolute h-full top-0 w-full bg-black/10 rounded-2xl" />
          </div>

          <div className="h-96 w-full relative md:hidden -mb-32">
            <Image
              src="/assets/home/join-us.png"
              className="object-cover object-right md:hidden w-full h-full rounded-2xl"
              alt="Footer Background"
              fill
              loading="lazy"
            />
            <div className="absolute h-full top-0 w-full bg-black/10 rounded-2xl" />
          </div>

          {/* CTA Card — button opens the full-screen modal */}
          <div className="relative z-10 border border-brand p-4 sm:p-6 md:py-8 rounded-[20px] flex flex-col gap-4 mx-4 my-8 bg-brand-bg/90 w-full md:w-auto md:min-w-95 md:max-w-115">
            <CreatorForm />
          </div>
        </div>
      </section>

      {/* Full-screen creator registration modal */}
      <CreatorModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}
