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
    await Promise.all([
      getCreators({ pagination: { pageSize: 100 } }),
      getQuests({ pagination: { pageSize: 100 } }),
      getMerchandise({ pagination: { pageSize: 100 } }),
    ]);

  // Pass all creators — TalentsSection handles scrolling internally
  const creators = creatorsResponse.data ?? [];

  // Home page shows up to 8 quests; full list lives at the creator pages
  const quests = (questsResponse.data ?? []).slice(0, 8);

  // Home page shows up to 8 merchandise items
  const merchandise = merchandiseResponse.data ?? [];

  console.log(merchandise, '<<< merchandise data'); // Debug log to check merchandise data

  return (
    <div className="bg-white font-sans overflow-x-hidden">
      <HeroSection
        creators={creators[2]} // Pass the first creator to HeroSection for dynamic linking
      />
      <EmpowerCreatorsSection />
      <TalentsSection creators={creators} />
      <QuestsSection quests={quests} />
      <LearnMoreSection />
      <MerchandiseSection
        title="Tukar Sebelum Kehabisan"
        merchandise={merchandise}
        numberOfItems={4}
      />
      <FAQSection />
      <JoinAsCreatorSection />
      <Footer />
    </div>
  );
}
