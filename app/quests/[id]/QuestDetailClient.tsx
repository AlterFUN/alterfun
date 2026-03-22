'use client';
import { Footer, ParticipateModal } from '@/components';
import {
  QuestBanner,
  QuestDetailContent,
  QuestSidebar,
  QuestStickyBar,
  SuccessToast,
} from '@/components/quests';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import type { Quest } from '@/types/strapi';

interface QuestDetailClientProps {
  quest: Quest | null;
  relatedQuests: Quest[];
}

/**
 * Quest detail client wrapper — manages interactive state (bookmarked,
 * participateOpen, submitted, showToast) and renders all components.
 * Receives quest data as props from the server component.
 */
export default function QuestDetailClient({
  quest,
  relatedQuests,
}: QuestDetailClientProps) {
  const [bookmarked, setBookmarked] = useState(false);
  const [participateOpen, setParticipateOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    setShowToast(true);
  };

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  // Determine creator link from quest data
  const creatorLink = quest?.creator?.documentId
    ? `/creators/${quest.creator.documentId}`
    : '/creators/1';

  return (
    <div className="bg-white font-sans min-h-screen">
      {/* Spacer for fixed navbar */}
      <div className="h-20" />

      {/* Back to Creator Page */}
      <div className="px-4 py-3 relative md:hidden mt-4 -mb-2">
        <Link
          href={creatorLink}
          className="flex items-center gap-1 text-sm text-brand font-medium"
        >
          <ArrowLeft size={16} />
          Back to Creator Page
        </Link>
      </div>

      <QuestBanner quest={quest} />

      {/* Main Content */}
      <section className="max-w-7xl mx-auto py-8 px-4 lg:px-0">
        <div className="flex flex-col lg:flex-row gap-8 relative ">
          <QuestDetailContent
            quest={quest}
            bookmarked={bookmarked}
            onBookmarkToggle={() => setBookmarked(!bookmarked)}
          />
          <QuestSidebar
            quest={quest}
            relatedQuests={relatedQuests}
            submitted={submitted}
            onParticipateClick={() => setParticipateOpen(true)}
          />
        </div>
      </section>

      <QuestStickyBar
        bookmarked={bookmarked}
        onBookmarkToggle={() => setBookmarked(!bookmarked)}
        submitted={submitted}
        onParticipateClick={() => setParticipateOpen(true)}
      />

      {/* Footer */}
      <Footer />

      {/* Participate Modal */}
      <ParticipateModal
        open={participateOpen}
        onClose={() => setParticipateOpen(false)}
        onSubmit={handleSubmit}
      />

      {/* Success Toast */}
      <SuccessToast show={showToast} />
    </div>
  );
}
