'use client';

import {
  CreatorChapterSection,
  CreatorHeroSection,
  CreatorInfoModal,
  CreatorVideosSection,
  Footer,
} from '@/components';
import type { Creator, Chapter, Video, Quest, Merchandise } from '@/types/strapi';
import { useState } from 'react';

interface CreatorProfileClientProps {
  creator: Creator | null;
  chapters: Chapter[];
  videos: Video[];
  quests: Quest[];
  merchandise: Merchandise[];
}

export default function CreatorProfileClient({
  creator,
  chapters,
  videos,
  quests,
  merchandise,
}: CreatorProfileClientProps) {
  const [infoModalOpen, setInfoModalOpen] = useState(false);

  if (!creator) {
    return (
      <div className="flex items-center justify-center min-h-screen text-white">
        <p>Creator not found</p>
      </div>
    );
  }

  return (
    <>
      <CreatorHeroSection
        creator={creator}
        onNextClick={() => setInfoModalOpen(true)}
      />

      <div className="-mb-8 -mt-24 lg:mt-0">
        <CreatorChapterSection
          chapters={chapters}
          quests={quests}
          merchandise={merchandise}
        />
      </div>

      <CreatorVideosSection videos={videos} />

      {/* Footer */}
      <Footer />

      {/* Creator Info Modal */}
      <CreatorInfoModal
        open={infoModalOpen}
        onClose={() => setInfoModalOpen(false)}
      />
    </>
  );
}
