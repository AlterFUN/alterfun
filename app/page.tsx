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
import { getCreators, getMerchandise, getQuests } from '@/lib/strapi';

export default async function Home() {
  const [creatorsResponse, questsResponse, merchandiseResponse] =
    await Promise.all([getCreators(), getQuests(), getMerchandise()]);

  // Home page shows the first 6 creators — the full list lives at /creators.
  // Slicing here prevents TalentsSection's overflow-hidden container from
  // clipping rows of cards that exceed the viewport width.
  const creators = (creatorsResponse.data ?? []).slice(0, 6);
  const quests = questsResponse.data;
  const merchandise = merchandiseResponse.data;
  return (
    <div className="bg-white font-sans overflow-x-hidden">
      <HeroSection />

      <EmpowerCreatorsSection />
      <TalentsSection creators={creators} />
      <QuestsSection quests={quests} />

      <LearnMoreSection />

      <MerchandiseSection
        title="Merchandise"
        merchandise={merchandise}
        numberOfItems={4}
      />
      <FAQSection />
      <JoinAsCreatorSection />
      <Footer />
    </div>
  );
}
