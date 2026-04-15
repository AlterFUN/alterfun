import {
  ExchangeSuccessHeroSection,
  QuestsSection
} from '@/components';
import { getQuests } from '@/lib/strapi';

export default async function ExchangeSuccessPage() {

  const [questsResponse] =
      await Promise.all([
        getQuests({ pagination: { pageSize: 4 } }),
      ]);

  // Home page shows up to 8 quests; full list lives at the creator pages
  const quests = (questsResponse?.data ?? []).slice(0, 8);

  return (
    <div className="bg-white font-sans min-h-screen">
      <div className="h-20" />

      <ExchangeSuccessHeroSection />

      <div className="w-full overflow-hidden leading-0">
        <svg
          viewBox="0 0 1440 120"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-15 sm:h-20 md:h-25"
        >
          <path
            d="M0,80 C360,120 720,40 1080,80 C1260,100 1380,90 1440,80 L1440,120 L0,120 Z"
            fill="#019455"
          />
        </svg>
      </div>

      {/* <NewQuestsAvailableSection /> */}

      <QuestsSection quests={quests} />
    </div>
  );
}
