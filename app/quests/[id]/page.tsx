'use client';
import { Footer, ParticipateModal } from '@/components';
import {
  QuestBanner,
  QuestDetailContent,
  QuestSidebar,
  QuestStickyBar,
  SuccessToast,
} from '@/components/quests';
import { useState, useEffect } from 'react';

/**
 * Quest detail page — displays quest information, prizes, and participation
 * controls. Manages bookmark, participation, and submission state at the
 * page level, delegating UI rendering to extracted section components.
 */
export default function QuestDetail() {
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

  return (
    <div className="bg-white font-sans min-h-screen">
      {/* Spacer for fixed navbar */}
      <div className="h-20" />

      <QuestBanner />

      {/* Main Content */}
      <section className="max-w-5xl mx-auto px-4 sm:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <QuestDetailContent
            bookmarked={bookmarked}
            onBookmarkToggle={() => setBookmarked(!bookmarked)}
          />
          <QuestSidebar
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
