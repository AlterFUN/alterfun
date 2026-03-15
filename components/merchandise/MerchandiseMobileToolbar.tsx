'use client';

/**
 * Mobile-only toolbar with filter pill buttons and a compact sort dropdown.
 * Hidden on desktop viewports (lg:hidden).
 */

interface MerchandiseMobileToolbarProps {
  onFilterOpen: () => void;
  sortBy: string;
  sortOpen: boolean;
  onSortToggle: () => void;
  onSortSelect: (option: string) => void;
  sortOptions: string[];
}

export function MerchandiseMobileToolbar({
  onFilterOpen,
  sortBy,
  sortOpen,
  onSortToggle,
  onSortSelect,
  sortOptions,
}: MerchandiseMobileToolbarProps) {
  return (
    <div className="flex items-center gap-2 mb-4 lg:hidden overflow-x-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
      {['Creator', 'Chapter', 'Type'].map((label) => (
        <button
          key={label}
          onClick={onFilterOpen}
          className="flex-shrink-0 flex items-center gap-1 px-3 py-2 border border-gray-200 rounded-lg text-sm text-black cursor-pointer hover:border-brand transition-colors"
        >
          {label}
          <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      ))}
      {/* Sort icon */}
      <button
        onClick={onSortToggle}
        className="flex-shrink-0 w-9 h-9 flex items-center justify-center border border-gray-200 rounded-lg cursor-pointer hover:border-brand transition-colors relative"
      >
        <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M7 15l5 5 5-5M7 9l5-5 5 5" />
        </svg>
        {sortOpen && (
          <div className="absolute top-full right-0 mt-1 w-[150px] bg-white border border-gray-200 rounded-lg shadow-lg z-20 overflow-hidden">
            {sortOptions.map((option) => (
              <button
                key={option}
                onClick={(e) => { e.stopPropagation(); onSortSelect(option); }}
                className={`w-full text-left px-4 py-2 text-sm cursor-pointer hover:bg-muted-bg transition-colors ${
                  sortBy === option ? 'text-brand font-bold' : 'text-black'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        )}
      </button>
    </div>
  );
}
