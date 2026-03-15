'use client';

/**
 * Mobile-only sticky bottom bar with bookmark and participate actions.
 * Fixed to the bottom of the viewport on screens smaller than lg.
 */

interface QuestStickyBarProps {
  bookmarked: boolean;
  onBookmarkToggle: () => void;
  submitted: boolean;
  onParticipateClick: () => void;
}

export function QuestStickyBar({
  bookmarked,
  onBookmarkToggle,
  submitted,
  onParticipateClick,
}: QuestStickyBarProps) {
  return (
    <>
      {/* Mobile Sticky Bottom Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-gray-200 px-4 py-3 flex items-center gap-3">
        <button
          onClick={onBookmarkToggle}
          className="flex-shrink-0 w-12 h-12 border border-gray-200 rounded-xl flex items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill={bookmarked ? '#844DFF' : 'none'}
            stroke={bookmarked ? '#844DFF' : '#5C5C5C'}
            strokeWidth="2"
          >
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
        </button>
        {submitted ? (
          <button
            disabled
            className="flex-1 h-12 bg-gray-200 text-gray-400 font-bold text-sm rounded-full cursor-not-allowed"
          >
            Submitted
          </button>
        ) : (
          <button
            onClick={onParticipateClick}
            className="flex-1 h-12 bg-brand text-white font-bold text-sm rounded-full hover:bg-brand-hover transition-colors cursor-pointer"
          >
            Participate
          </button>
        )}
      </div>

      {/* Bottom spacer for mobile sticky bar */}
      <div className="lg:hidden h-20" />
    </>
  );
}
