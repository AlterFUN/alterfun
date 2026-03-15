/**
 * Home Page
 *
 * Landing page composed of the following sections (top to bottom):
 * - Hero: main banner with CTA (static import — above the fold)
 * - EmpowerCreators + Talents: creator showcase with decorative overlays
 * - Quests: featured quest cards
 * - LearnMore: platform explanation with decorative overlays
 * - Merchandise: featured merchandise grid
 * - FAQ: frequently asked questions accordion
 * - JoinAsCreator: creator registration CTA
 * - Footer
 *
 * Below-fold sections use dynamic imports to reduce initial JS bundle size
 * and speed up First Contentful Paint / Largest Contentful Paint.
 */
import dynamic from 'next/dynamic';
import { Footer } from '@/components';
import { HeroSection } from '@/components/home';
import HeroDecorations from '@/components/home/HeroDecorations';

/* Below-fold sections — dynamically imported to reduce initial chunk size */
const EmpowerCreatorsSection = dynamic(
  () => import('@/components/home/EmpowerCreatorsSection').then((m) => m.EmpowerCreatorsSection),
);
const TalentsSection = dynamic(
  () => import('@/components/home/TalentsSection').then((m) => m.TalentsSection),
);
const CreatorSectionDecorations = dynamic(
  () => import('@/components/home/CreatorSectionDecorations'),
);
const QuestsSection = dynamic(
  () => import('@/components/home/QuestsSection').then((m) => m.QuestsSection),
);
const LearnMoreSection = dynamic(
  () => import('@/components/home/LearnMoreSection').then((m) => m.LearnMoreSection),
);
const LearnMoreDecorations = dynamic(
  () => import('@/components/home/LearnMoreDecorations'),
);
const MerchandiseSection = dynamic(
  () => import('@/components/home/MerchandiseSection').then((m) => m.MerchandiseSection),
);
const FAQSection = dynamic(
  () => import('@/components/home/FAQSection').then((m) => m.FAQSection),
);
const JoinAsCreatorSection = dynamic(
  () => import('@/components/home/JoinAsCreatorSection').then((m) => m.JoinAsCreatorSection),
);

export default function Home() {
  return (
    <div className="bg-white font-sans overflow-x-hidden">
      {/* Hero section — statically imported (above the fold) */}
      <div className="relative">
        <HeroSection />
        <HeroDecorations />
      </div>

      {/* EmpowerCreators + Talents with decorative overlays */}
      <div className="relative">
        <EmpowerCreatorsSection />
        <TalentsSection />
        <CreatorSectionDecorations />
      </div>

      <QuestsSection />

      {/* LearnMore section with top decorative overlays */}
      <div className="relative">
        <LearnMoreSection />
        <LearnMoreDecorations />
      </div>

      <MerchandiseSection title="Merchandise" numberOfItems={4} />
      <FAQSection />
      <JoinAsCreatorSection />
      <Footer />
    </div>
  );
}
