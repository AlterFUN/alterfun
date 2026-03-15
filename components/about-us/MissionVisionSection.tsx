import Image from 'next/image';
import { shimmerBlur } from '@/utils/image';

/**
 * Mission & Vision section — shows responsive mission icon images
 * (mobile/desktop variants), the "Our Mission & Vision" heading,
 * and a description paragraph.
 */
export function MissionVisionSection() {
  return (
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
          {`Lorem Ipsum is simply dummy text of the printing and typesetting
          industry. Lorem Ipsum has been the industry's standard dummy text
          ever since the 1500s, when an unknown printer took a galley of type
          and scrambled it to make a type specimen book.`}
        </p>
      </div>
    </section>
  );
}
