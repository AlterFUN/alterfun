import { Footer } from '@/components';
import {
  EmpowerCreatorsSection,
  FAQSection,
  HeroSection,
  JoinAsCreatorSection,
  LearnMoreSection,
  MerchandiseSection,
  QuestsSection,
  TalentsSection,
} from '@/components/home';
import { getCreators, getQuests, getMerchandise } from '@/lib/strapi';
import Image from 'next/image';

export default async function Home() {
  const [creatorsResponse, questsResponse, merchandiseResponse] = await Promise.all([
    getCreators(),
    getQuests(),
    getMerchandise(),
  ]);

  // Home page shows the first 6 creators — the full list lives at /creators.
  // Slicing here prevents TalentsSection's overflow-hidden container from
  // clipping rows of cards that exceed the viewport width.
  const creators = (creatorsResponse.data ?? []).slice(0, 6);
  const quests = questsResponse.data;
  const merchandise = merchandiseResponse.data;
  return (
    <div className="bg-white font-sans overflow-x-hidden">
      <div className="relative">
        <HeroSection />
        {/* Assets */}
        <div className="absolute right-0 -bottom-2 md:-bottom-3.5 ">
          <div className="-mr-0.5 ">
            <Image
              src="/assets/home/mobile_list_green_jumbotron.svg"
              alt="Background"
              width={300}
              height={400}
              priority
              quality={80}
              className="object-right md:hidden block"
            />
            <Image
              src="/assets/home/mobile_list_green_jumbotron.svg"
              alt="Background"
              width={500}
              height={400}
              priority
              quality={80}
              className="object-right hidden md:block "
            />
          </div>
        </div>
      </div>

      <div className="relative">
        <EmpowerCreatorsSection />
        <TalentsSection creators={creators} />
        {/* Assets */}
        <div className="absolute z-20 left-0 top-[45.7%] sm:top-[43.8%] md:top-[32%] md:-bottom-3.5 transition-all duration-300 ">
          <Image
            src="/assets/home/mobile_green_stroke.svg"
            alt="Background"
            width={300}
            height={400}
            priority
            quality={80}
            className="object-right md:hidden block"
          />
          <Image
            src="/assets/home/mobile_green_stroke.svg"
            alt="Background"
            width={500}
            height={400}
            priority
            quality={80}
            className="object-right hidden md:block "
          />
        </div>

        <div className="absolute -bottom-0.5 rotate-180 z-20 left-0 w-full trasition-all duration-300">
          <Image
            src="/assets/home/dekstop_stroke_white_creator.svg"
            alt="Background"
            width={4000}
            height={500}
            priority
            quality={80}
            className="object-center"
          />
          <div className="relative bg-blue-500 w-full right-2">
            <Image
              src="/assets/home/mobile_list_green_jumbotron.svg"
              alt="Background"
              width={300}
              height={400}
              priority
              quality={80}
              className="object-right rotate-179 md:w-xl absolute bottom-0.75 sm:bottom-0.75 md:bottom-1.25 trasition-all duration-300 "
            />
          </div>
        </div>
      </div>

      <QuestsSection quests={quests} />
      <div className="relative">
        <LearnMoreSection />
        <div className="absolute -top-0.5  z-20 left-0 w-full trasition-all duration-300">
          <Image
            src="/assets/home/dekstop_stroke_white_creator.svg"
            alt="Background"
            width={4000}
            height={500}
            priority
            quality={80}
            className="object-center"
          />
          <div className="relative bg-blue-500 w-full right-2">
            {/* <Image
              src="/assets/home/mobile_list_green_jumbotron.svg"
              alt="Background"
              width={4000}
              height={400}
              priority
              quality={80}
              className="rotate-x-180 rotate-y-180 -rotate-1 w-2xl absolute bottom-6 trasition-all duration-300 "
            /> */}
            <Image
              src="/assets/home/dekstop_stroke_green_creator.svg"
              alt="Background"
              width={3000}
              height={200}
              priority
              quality={80}
              className="absolute rotate-1 bottom-0 trasition-all duration-300 right-0"
            />
          </div>
        </div>
      </div>
      <MerchandiseSection title="Merchandise" merchandise={merchandise} numberOfItems={4} />
      <FAQSection />
      <JoinAsCreatorSection />
      <Footer />
    </div>
  );
}
