/**
 * Quest Detail Page
 *
 * Shows a single quest's full information:
 * - Banner image, title, status badges, bookmark
 * - Mission details (requirements, voting, scoring, rewards)
 * - Prize card sidebar with participate action
 * - Social share links and related quests
 * - Mobile sticky action bar
 *
 * Components are sourced from @/components/quest-detail.
 */
'use client';

import { useState, useEffect } from 'react';
import { Footer, ParticipateModal } from '@/components';
import {
  QuestBanner,
  QuestHeader,
  QuestMissionDetail,
  PrizeCard,
  QuestShareSection,
  RelatedQuests,
  QuestMobileStickyBar,
  SuccessToast,
} from '@/components/quest-detail';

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

      {/* Main content — two-column layout on desktop */}
      <section className="max-w-5xl mx-auto px-4 sm:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left column — quest details */}
          <div className="flex-1 min-w-0">
            <QuestHeader
              bookmarked={bookmarked}
              onToggleBookmark={() => setBookmarked(!bookmarked)}
            />
            <div className="w-full h-px bg-gray-200 my-6" />
            <QuestMissionDetail />
          </div>

          {/* Right column — prize, share, related */}
          <div className="w-full lg:w-[300px] flex-shrink-0 flex flex-col gap-6">
            <PrizeCard
              submitted={submitted}
              onParticipate={() => setParticipateOpen(true)}
            />
            <QuestShareSection />
            <RelatedQuests />
          </div>
        </div>
      </section>

      {/* Mobile sticky bottom bar */}
      <QuestMobileStickyBar
        bookmarked={bookmarked}
        submitted={submitted}
        onToggleBookmark={() => setBookmarked(!bookmarked)}
        onParticipate={() => setParticipateOpen(true)}
      />

      <Footer />

      {/* Participate modal */}
      <ParticipateModal
        open={participateOpen}
        onClose={() => setParticipateOpen(false)}
        onSubmit={handleSubmit}
      />

      <SuccessToast visible={showToast} />
    </div>
  );
}
