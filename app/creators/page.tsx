import { Footer } from '@/components';
import { CreatorShowcaseSection } from '@/components/creators';

/**
 * Creators listing page — full-viewport showcase with a dark overlay
 * background image. Features an animated talent carousel that lets
 * users browse and preview different creators.
 */
export default function Creators() {
  return (
    <div
      className="bg-zinc-50 font-sans w-full relative p-0"
      style={{
        backgroundImage: 'url(/assets/creators/background_creator.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="bg-black/40 h-full w-full absolute" />
      <CreatorShowcaseSection />
      <Footer />
    </div>
  );
}
