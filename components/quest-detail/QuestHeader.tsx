/**
 * QuestHeader Component
 *
 * Displays the quest title, creator info, chapter name, status badges
 * (active, countdown, submission count), and a bookmark toggle button.
 *
 * @param bookmarked   - Whether the quest is currently bookmarked
 * @param onToggleBookmark - Callback to toggle the bookmark state
 */
'use client';

interface QuestHeaderProps {
  bookmarked: boolean;
  onToggleBookmark: () => void;
}

export default function QuestHeader({
  bookmarked,
  onToggleBookmark,
}: QuestHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="flex-1">
        {/* Title */}
        <h1 className="font-dela-gothic-one text-xl sm:text-2xl text-black leading-snug">
          Create a remix of the Liza Minnelli album track using Eleven Music.
        </h1>

        {/* Creator & chapter meta */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-2 text-sm">
          <span className="text-muted">
            By:{' '}
            <span className="text-brand font-bold cursor-pointer hover:underline">
              Ryuumei Nymphaea
            </span>
          </span>
          <span className="text-muted-lighter">|</span>
          <span className="text-muted">Chapter: Egghead Island</span>
        </div>

        {/* Status badges */}
        <div className="flex flex-wrap items-center gap-2 mt-3">
          <span className="bg-success-bg text-success text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-success" />
            Active
          </span>
          <span className="bg-danger-bg text-danger text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
            ⏱ 12d:10h:21m
          </span>
          <span className="bg-danger-bg text-danger text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
            🔴 12k Submission
          </span>
          <span className="bg-info-bg text-brand text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
            💜 Continue
          </span>
        </div>
      </div>

      {/* Bookmark button */}
      <button
        onClick={onToggleBookmark}
        className="flex-shrink-0 w-10 h-10 border border-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill={bookmarked ? '#844DFF' : 'none'}
          stroke={bookmarked ? '#844DFF' : '#5C5C5C'}
          strokeWidth="2"
        >
          <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
        </svg>
      </button>
    </div>
  );
}
