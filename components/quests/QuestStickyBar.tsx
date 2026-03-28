'use client';

import { LoginButton } from '@/components/atoms/LoginButton';
import Image from 'next/image';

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
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-20 bg-white border-t border-gray-200 px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] flex items-center gap-3 after:content-[''] after:absolute after:bottom-[-60px] after:left-0 after:right-0 after:h-[60px] after:bg-white">
        <button
          onClick={onBookmarkToggle}
          className="shrink-0 w-12 h-12 border border-gray-200 rounded-xl flex items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer"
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
        {submitted ? (
          <button
            disabled
            className="flex-1 h-10 bg-gray-200 text-gray-400 font-bold text-sm rounded-full cursor-not-allowed"
          >
            Submitted
          </button>
        ) : (
          <LoginButton
            onClick={onParticipateClick}
            label="Participate"
            className="flex-1 h-10"
          />
        )}
      </div>

      {/* Bottom spacer — accounts for bar height + safe area inset */}
      <div className="lg:hidden h-24" />
    </>
  );
}
