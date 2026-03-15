/**
 * EmpowerSection Component
 *
 * Dark-themed section explaining how AlterFUN empowers creators.
 * Displays a grid of EmpowerCreatorsCard components and a
 * creator registration form at the bottom with a decorative
 * footer background image.
 */
import Image from 'next/image';
import { EmpowerCreatorsCard } from '@/components/molecules';
import { CreatorForm } from '@/components/organisms/CreatorForm';
import { empowerCreatorsData } from '@/data/dummy';


export default function EmpowerSection() {
  return (
    <section
      style={{ backgroundColor: '#140536' }}
      className="w-full bg-footer-about-us px-4 sm:px-8 md:px-16 py-10 sm:py-16 relative -mt-24"
    >
      {/* Title + empower cards grid */}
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

      {/* Creator registration form with decorative background */}
      <div className="relative flex flex-col items-end justify-center mt-[60px]">
        <Image
          src="/images/footer_bg.webp"
          className="absolute top left-0 md:block hidden"
          alt="Footer Background"
          width={2000}
          height={500}
          loading="lazy"
          quality={80}
          sizes="(max-width: 768px) 0px, 100vw"
        />

        <div className="border border-brand p-4 sm:p-6 md:p-8 rounded-[20px] z-10 flex flex-col gap-4 mx-4 bg-brand-bg/90">
          <CreatorForm variant="dark" />
        </div>
      </div>
    </section>
  );
}
