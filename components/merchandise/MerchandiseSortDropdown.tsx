'use client';

/**
 * Dropdown for selecting merchandise sort order.
 * Desktop-only — hidden on smaller viewports (lg:flex).
 */

interface MerchandiseSortDropdownProps {
  sortBy: string;
  sortOpen: boolean;
  onToggle: () => void;
  onSelect: (option: string) => void;
  options: string[];
}

export function MerchandiseSortDropdown({
  sortBy,
  sortOpen,
  onToggle,
  onSelect,
  options,
}: MerchandiseSortDropdownProps) {
  return (
    <div className="hidden lg:flex justify-end mb-4">
      <div className="relative w-[180px]">
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-between px-4 py-2.5 border border-gray-200 rounded-lg text-sm text-black cursor-pointer hover:border-brand transition-colors"
        >
          <span>{sortBy}</span>
          <svg
            className={`transition-transform duration-200 ${sortOpen ? 'rotate-180' : ''}`}
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
        {sortOpen && (
          <div className="absolute top-full right-0 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg z-20 overflow-hidden">
            {options.map((option) => (
              <button
                key={option}
                onClick={() => onSelect(option)}
                className={`w-full text-left px-4 py-2.5 text-sm cursor-pointer hover:bg-muted-bg transition-colors ${
                  sortBy === option ? 'text-brand font-bold' : 'text-black'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
