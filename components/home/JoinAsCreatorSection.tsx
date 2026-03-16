'use client';

import { CreatorForm } from '@/components/organisms/CreatorForm';
import { shimmerBlur } from '@/utils/image';
import Image from 'next/image';

export function JoinAsCreatorSection() {
  return (
    <section className="w-full bg-footer p-4">
      {/* Background Image + Creator Card */}
      <div className="relative mt-4 overflow-hidden rounded-2xl min-h-105 flex flex-col md:flex-row items-center justify-end ">
        {/* Full-width background image — left to right */}
        <div className="hidden md:block absolute w-3/4 left-0 h-full rounded-2xl">
          <Image
            src="/images/footer_bg.svg"
            className="object-cover object-right"
            alt="Footer Background"
            fill
            // loading="lazy"
            quality={80}
            placeholder="blur"
            priority
            blurDataURL={shimmerBlur}
          />
          <div className="absolute h-full top-0 w-full bg-black/40 rounded-2xl" />
        </div>

        <div className="h-96 w-full relative md:hidden -mb-32">
          <Image
            src="/images/footer_bg.svg"
            className="object-cover object-left md:hidden w-full h-full rounded-2xl"
            alt="Footer Background"
            fill
            // loading="lazy"
            quality={80}
            placeholder="blur"
            priority
            blurDataURL={shimmerBlur}
          />
          <div className="absolute h-full top-0 w-full bg-black/40 rounded-2xl" />
        </div>

        {/* Creator Card — overlaid on the right */}
        <div className="relative z-10 border border-brand p-4 sm:p-6 md:py-8 rounded-[20px] flex flex-col gap-4 mx-4 my-8 bg-brand-bg/80 w-full md:w-auto md:min-w-95 md:max-w-115">
          <CreatorForm textLeft variant="dark" />
        </div>
      </div>
    </section>
  );
}
