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
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import type { Quest } from '@/types/strapi';

interface QuestDetailClientProps {
  quest: Quest | null;
  relatedQuests: Quest[];
  questSubmissionCount: number;
  userDocumentId: string | null;
  userEmail: string | null;
  initialBookmarked: boolean;
  initialSubmitted: boolean;
}

/**
 * Quest detail client wrapper — manages interactive state.
 * Receives initial server-fetched values for bookmarked and submitted state.
 * Persists bookmarks and submissions to Strapi via API routes.
 */
export default function QuestDetailClient({
  quest,
  relatedQuests,
  questSubmissionCount,
  userDocumentId,
  userEmail,
  initialBookmarked,
  initialSubmitted,
}: QuestDetailClientProps) {
  const [bookmarked, setBookmarked] = useState(initialBookmarked);
  const [bookmarkLoading, setBookmarkLoading] = useState(false);
  const [participateOpen, setParticipateOpen] = useState(false);
  const [submitted, setSubmitted] = useState(initialSubmitted);
  const [showToast, setShowToast] = useState(false);
  const router = useRouter();

  const handleSubmitSuccess = () => {
    setSubmitted(true);
    setShowToast(true);
    router.refresh();
  };

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  const handleBookmarkToggle = async () => {
    if (!quest?.documentId || !userDocumentId || bookmarkLoading) return;

    // Optimistic update
    setBookmarked((prev) => !prev);
    setBookmarkLoading(true);

    try {
      const res = await fetch('/api/bookmarks/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questDocumentId: quest.documentId,
          userDocumentId,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setBookmarked(data.bookmarked);
      } else {
        // Revert optimistic update on failure
        setBookmarked((prev) => !prev);
      }
    } catch {
      // Revert on network error
      setBookmarked((prev) => !prev);
    } finally {
      setBookmarkLoading(false);
    }
  };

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
        <div className="flex flex-col lg:flex-row gap-8 relative">
          <QuestDetailContent
            quest={quest}
            questSubmissionCount={questSubmissionCount}
            bookmarked={bookmarked}
            onBookmarkToggle={handleBookmarkToggle}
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
        onBookmarkToggle={handleBookmarkToggle}
        submitted={submitted}
        onParticipateClick={() => setParticipateOpen(true)}
      />


      {/* Participate Modal */}
      <ParticipateModal
        open={participateOpen}
        onClose={() => setParticipateOpen(false)}
        onSubmit={handleSubmitSuccess}
        questDocumentId={quest?.documentId ?? null}
        userDocumentId={userDocumentId}
        userEmail={userEmail}
      />

      {/* Success Toast */}
      <SuccessToast show={showToast} />
    </div>
  );
}
