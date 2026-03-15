/**
 * MerchandiseSearchAndSort Component
 *
 * Search input, mobile filter pills, and sort dropdown for the
 * merchandise listing page. Handles both mobile and desktop layouts:
 * - Mobile: inline filter pill buttons + compact sort icon
 * - Desktop: full-width sort dropdown aligned right
 *
 * @param searchQuery    - Current search input value
 * @param onSearchChange - Callback when search text changes
 * @param sortBy         - Currently selected sort option
 * @param onSortChange   - Callback when a sort option is selected
 * @param sortOptions    - Available sort option strings
 * @param onFilterOpen   - Callback to open the mobile filter drawer
 */
'use client';

import { useState } from 'react';

interface MerchandiseSearchAndSortProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  sortBy: string;
  onSortChange: (value: string) => void;
  sortOptions: string[];
  onFilterOpen: () => void;
}

export default function MerchandiseSearchAndSort({
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  sortOptions,
  onFilterOpen,
}: MerchandiseSearchAndSortProps) {
  const [sortOpen, setSortOpen] = useState(false);

  return (
    <>
      {/* Search input */}
      <div className="relative mb-4">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-light"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
        <input
          type="text"
          placeholder="Search..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm text-black outline-none focus:border-brand transition-colors"
        />
      </div>

      {/* Mobile: filter pills + sort icon */}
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

        {/* Sort icon button */}
        <button
          onClick={() => setSortOpen(!sortOpen)}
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
                  onClick={(e) => { e.stopPropagation(); onSortChange(option); setSortOpen(false); }}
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

      {/* Desktop: sort dropdown */}
      <div className="hidden lg:flex justify-end mb-4">
        <div className="relative w-[180px]">
          <button
            onClick={() => setSortOpen(!sortOpen)}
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
              {sortOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => { onSortChange(option); setSortOpen(false); }}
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
    </>
  );
}
