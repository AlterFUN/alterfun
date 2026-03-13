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

export default function Home() {
  return (
    <div className="bg-zinc-50 font-sans">
      <HeroSection />
      <EmpowerCreatorsSection />
      <TalentsSection />
      <QuestsSection />
      <LearnMoreSection />
      <MerchandiseSection />
      <FAQSection />
      <JoinAsCreatorSection />
      <Footer />
    </div>
  );
}
