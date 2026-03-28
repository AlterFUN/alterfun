'use client';

import {
  CreatorChapterSection,
  CreatorHeroSection,
  CreatorInfoModal,
  CreatorVideosSection,
  Footer,
} from '@/components';
import type { Creator, Chapter, Video, Merchandise } from '@/types/strapi';
import { useState } from 'react';

interface CreatorProfileClientProps {
  creator: Creator | null;
  chapters: Chapter[];
  videos: Video[];
  merchandise: Merchandise[];
}

export default function CreatorProfileClient({
  creator,
  chapters,
  videos,
}: CreatorProfileClientProps) {
  const [infoModalOpen, setInfoModalOpen] = useState(false);
  const [selectedChapter, setSelectedChapter] = useState(chapters[0]);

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

      {/* Chapter tabs — shared across all sections */}
      <div className="relative max-w-7xl mx-auto px-4 pt-8 -mb-4">
        <h2 className="font-dela-gothic-one text-lg sm:text-xl text-white mb-4">
          Creator Chapter
        </h2>
        <div className="flex gap-4 mb-2 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
          {chapters.map((chapter) => (
            <button
              key={chapter.documentId}
              onClick={() => setSelectedChapter(chapter)}
              className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-bold cursor-pointer transition-all ${
                selectedChapter.documentId === chapter.documentId
                  ? 'bg-white text-black'
                  : 'bg-white/20 backdrop-blur-xl text-white hover:bg-gray-200'
              }`}
            >
              {chapter.title}
            </button>
          ))}
        </div>
      </div>

      <div className="-mb-8 -mt-4 lg:mt-0">
        <CreatorChapterSection
          chapter={selectedChapter}
          merchandise={selectedChapter.merchandises || []}
          quests={selectedChapter.quests || []}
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
