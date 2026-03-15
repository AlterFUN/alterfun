import Image from 'next/image';
import { EmpowerCreatorsCard } from '@/components/molecules/EmpowerCreatorsCard';
import { CreatorForm } from '@/components/organisms/CreatorForm';
import { empowerCreatorsData } from '@/data/dummy';
import { shimmerBlur } from '@/utils/image';

/**
 * "How AlterFUN Empowers Creators" section — dark-themed section
 * displaying empowerment cards in a responsive grid, a decorative
 * background image, and the creator sign-up form.
 */
export function HowEmpowerSection() {
  return (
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
  );
}
