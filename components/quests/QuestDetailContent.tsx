'use client';
import { Circle, Clock } from 'lucide-react';
import Image from 'next/image';
import type { Quest } from '@/types/strapi';
import ReactMarkdown from 'react-markdown';

/**
 * Main quest detail content with title, metadata, status badges,
 * and full mission description. Renders as the left column in a
 * two-column layout on desktop.
 */

interface QuestDetailContentProps {
  quest?: Quest | null;
  questSubmissionCount: number;
  bookmarked: boolean;
  onBookmarkToggle: () => void;
}

function formatSubmissionCount(count: number): string {
  if (count >= 1000000) {
    return `${(count / 1000000).toFixed(1).replace(/\.0$/, '')}M`;
  }
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  }
  return String(count);
}

// Helper to format countdown/deadline
function formatDeadline(deadline: string | null | undefined): string {
  if (!deadline) return '';
  const now = new Date();
  const end = new Date(deadline);
  const diff = end.getTime() - now.getTime();

  if (diff <= 0) return 'Ended';

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / 1000 / 60) % 60);

  return `${days}d:${String(hours).padStart(2, '0')}h:${String(minutes).padStart(2, '0')}m`;
}

export function QuestDetailContent({
  quest,
  questSubmissionCount,
  bookmarked,
  onBookmarkToggle,
}: QuestDetailContentProps) {
  const title = quest?.title || 'Quest Title';
  const creatorName = quest?.creator?.name || 'Unknown Creator';
  const chapterName = quest?.chapter?.title || 'Chapter';
  const status = quest?.quest_status || 'active';
  const description = quest?.description || '';
  const reward = quest?.reward || '';
  const deadlineStr = formatDeadline(quest?.deadline);
  const submissionLabel = `${formatSubmissionCount(questSubmissionCount)} Submission${questSubmissionCount === 1 ? '' : 's'}`;

  return (
    <div className="flex-1 min-w-0">
      {/* Quest Title & Meta */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          {/* Title — compact on desktop, bigger on mobile */}
          <h1 className="font-bold text-xl md:text-2xl text-black leading-snug">
            {title}
          </h1>

          {/* Meta + badges — all in one single row */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-2 mt-2">
            {/* By / Chapter */}
            <span className="text-muted text-sm shrink-0">
              By:{' '}
              <span className="text-brand font-bold cursor-pointer hover:underline">
                {creatorName}
              </span>
            </span>
            <span className="text-muted-lighter text-sm shrink-0">|</span>
            <span className="text-muted text-sm shrink-0">
              Chapter: {chapterName}
            </span>

            {/* dot separator */}
            <span className="text-gray-300 shrink-0">•</span>

            {/* Status badges */}
            <span className="bg-success-bg text-success text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shrink-0">
              <span className="w-2 h-2 rounded-full bg-success" />
              {status === 'active' ? 'Active' : 'Ended'}
            </span>
            {deadlineStr && (
              <span className="bg-danger-bg text-danger text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shrink-0">
                <Clock size={12} />
                {deadlineStr}
              </span>
            )}
            <span className="bg-warning-bg text-warning text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shrink-0">
              <Circle size={8} fill="currentColor" />
              {submissionLabel}
            </span>
            <span className="bg-info-bg text-brand text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shrink-0">
              <Image
                src="/assets/global/diamond_fill_brand.svg"
                alt=""
                width={16}
                height={16}
                loading="lazy"
              />
              Continue
            </span>
          </div>
        </div>

        {/* Bookmark */}
        <button
          onClick={onBookmarkToggle}
          className="shrink-0 flex items-center justify-center cursor-pointer transition-all duration-300"
          aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark quest'}
        >
          {bookmarked ? (
            <Image
              src={'/assets/global/btn_save_on.svg'}
              alt="Save quest"
              width={44}
              height={44}
              loading="lazy"
            />
          ) : (
            <Image
              src={'/assets/global/btn_save_off.svg'}
              alt="Save quest"
              width={44}
              height={44}
              loading="lazy"
            />
          )}
        </button>
      </div>

      {/* Detail Section */}
      <div className="mt-10">
        <h2 className="font-bold text-lg text-black mb-4">Detail</h2>
        <Image
          src="/images/divider.svg"
          alt=""
          width={406}
          height={4}
          className="w-full mb-4"
          loading="lazy"
        />
        {/* Mission */}
        <div className="mb-6">
          <h3 className=" text-base text-black mb-3">Mission</h3>
          <div className="text-muted text-sm leading-relaxed space-y-4">
            {description ? (
              <div className="af-richtext max-w-none">
                <ReactMarkdown>{description}</ReactMarkdown>
              </div>
            ) : (
              <p>No description available for this quest.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
