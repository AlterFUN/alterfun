'use client';
import {
  CreatorChapterSection,
  CreatorHeroSection,
  CreatorInfoModal,
  CreatorScrollableCardsSection,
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
        backgroundImage: 'url(/assets/creators/background_creator.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="bg-black/50 h-full w-full absolute px-4" />

      <CreatorHeroSection onNextClick={() => setInfoModalOpen(true)} />

      <div className="bg-black/40 h-2 w-full -mt-4" />

      <CreatorChapterSection />

      <CreatorScrollableCardsSection
        title="Dapatkan merch spesial chapter ini!"
        type="merchandise"
      />

      <CreatorScrollableCardsSection title="Misi" type="quest" />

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
