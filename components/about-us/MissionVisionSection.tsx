/**
 * MissionVisionSection Component
 *
 * Displays the company's mission and vision statement with
 * responsive mission icon images (different sizes for mobile/desktop).
 */
import Image from 'next/image';
import { shimmerBlur } from '@/utils/image';

export default function MissionVisionSection() {
  return (
    <section className="w-full mg:8 lg:mt-12 px-4 pb-8 mb-32 sm:px-8 md:px-12 py-10 flex flex-col justify-center items-center">
      <div className="flex flex-col justify-center items-center gap-y-6 w-full max-w-4xl px-4 sm:px-8">
        {/* Mission icon — desktop */}
        <Image
          className="md:block hidden"
          src="/images/mission.webp"
          alt="Mission Icon"
          width={600}
          height={200}
          loading="lazy"
          sizes="(max-width: 768px) 0px, 800px"
        />

        {/* Mission icon — mobile */}
        <Image
          className="md:hidden block"
          src="/images/mission_mobile.webp"
          alt="Mission Icon"
          width={300}
          height={150}
          loading="lazy"
          sizes="(max-width: 768px) 300px, 0px"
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
