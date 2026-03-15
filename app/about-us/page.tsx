'use client';
import Image from 'next/image';
import { CreatorModal, EmpowerCreatorsCard, Footer } from '@/components';
import { CreatorForm } from '@/components/organisms/CreatorForm';
import { empowerCreatorsData } from '@/data/dummy';
import { shimmerBlur } from '@/utils/image';
import { useState } from 'react';

export default function AboutUs() {
  const [open, setOpen] = useState(false);
  return (
    <div className="bg-zinc-50 font-sans relative">
      <section className="pt-32 lg:pt-44 w-full px-4 sm:px-8 md:px-12 flex flex-col justify-center items-center">
        <div className="flex flex-col justify-center items-center gap-y-6 w-full max-w-4xl px-4 sm:px-8">
          {/* Logo */}
          <Image
            src="/images/logo_purple.svg"
            className="w-32 sm:w-40 md:w-48"
            alt="AlterFUN Logo"
            width={192}
            height={56}
            priority
            quality={80}
            placeholder="blur"
            blurDataURL={shimmerBlur}
          />

          {/* Title */}
          <p className="font-dela-gothic-one text-[16px] sm:text-[18px] md:text-[20px] text-black text-center">
            Designed to Support Creators
          </p>

          {/* Description */}
          <p className="text-muted text-sm sm:text-base md:text-lg text-center leading-relaxed">
            AlterFUN is a quest-based platform where fans support their favorite
            creators by completing real missions. No speculation. No confusing
            tech. Just meaningful contributions, real rewards, and stronger
            creator communities.
          </p>

          {/* Join Button */}
          <button onClick={() => setOpen(true)} className="mt-4 cursor-pointer">
            <Image
              src="/images/join_button.svg"
              alt="Join Button"
              width={320}
              height={48}
              loading="lazy"
              quality={80}
              placeholder="blur"
              blurDataURL={shimmerBlur}
            />
          </button>
        </div>
      </section>
      <section className="w-full mg:8 lg:mt-12 px-4 pb-8 mb-32 sm:px-8 md:px-12 py-10 flex flex-col justify-center items-center">
        <div className="flex flex-col justify-center items-center gap-y-6 w-full max-w-4xl px-4 sm:px-8">
          {/* Icon/Image */}
          <Image
            className="md:block hidden"
            src="/images/mission.svg"
            alt="Mission Icon"
            width={600}
            height={200}
            loading="lazy"
            quality={80}
            placeholder="blur"
            blurDataURL={shimmerBlur}
          />
          <Image
            className="md:hidden block"
            src="/images/mission_mobile.svg"
            alt="Mission Icon"
            width={300}
            height={150}
            loading="lazy"
            quality={80}
            placeholder="blur"
            blurDataURL={shimmerBlur}
          />

          {/* Title */}
          <p className="font-dela-gothic-one text-[16px] sm:text-[18px] md:text-[20px] text-black text-center">
            Our Mission & Vision
          </p>

          {/* Description */}
          <p className="text-muted text-sm sm:text-base md:text-lg text-center leading-relaxed">
            {`Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s, when an unknown printer took a galley of type
            and scrambled it to make a type specimen book.`}
          </p>
        </div>
      </section>
      <section
        style={{ backgroundColor: '#140536' }}
        className="w-full bg-footer-about-us px-4 sm:px-8 md:px-16 py-10 sm:py-16 relative -mt-24"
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

        {/* Background Image */}
        <div className="relative flex flex-col items-end justify-center mt-[60px]">
          <Image
            src="/images/footer_bg.svg"
            className="absolute top left-0 md:block hidden"
            alt="Footer Background"
            width={2000}
            height={500}
            loading="lazy"
            quality={80}
            placeholder="blur"
            blurDataURL={shimmerBlur}
          />

          {/* Creator Card — uses shared CreatorForm */}
          <div className=" border border-brand p-4 sm:p-6 md:p-8 rounded-[20px] z-10 flex flex-col gap-4 mx-4 bg-brand-bg/90">
            <CreatorForm variant="dark" />
          </div>
        </div>
      </section>
      <Footer />
      <CreatorModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
