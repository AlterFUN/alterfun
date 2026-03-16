'use client';
import {
  CreatorChapterSection,
  CreatorHeroSection,
  CreatorInfoModal,
  CreatorVideosSection,
  Footer,
} from '@/components';
import { useState } from 'react';

export default function CreatorProfile() {
  const [infoModalOpen, setInfoModalOpen] = useState(false);

  return (
    <div
      className="bg-white font-sans w-full relative p-0"
      style={{
        backgroundImage: 'url(/assets/creators/background_creator.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="bg-black/50 h-full w-full absolute px-4" />

      <CreatorHeroSection onNextClick={() => setInfoModalOpen(true)} />

      <div className="-mb-8 -mt-24 lg:mt-0">
        <CreatorChapterSection />
      </div>

      <CreatorVideosSection />

      {/* Footer */}
      <Footer />

      {/* Creator Info Modal */}
      <CreatorInfoModal
        open={infoModalOpen}
        onClose={() => setInfoModalOpen(false)}
      />
    </div>
  );
}
