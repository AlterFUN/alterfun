/**
 * CollectionTab Component
 *
 * Renders the "Collection" tab content on the profile page.
 * Contains a search bar, sort dropdown, merchandise wishlist grid,
 * owned merchandise grid, and pagination controls.
 */
'use client';

import { useState } from 'react';
import { Search, ChevronDown } from 'lucide-react';
import { MerchandiseCard } from '@/components/molecules';
import { Pagination } from '@/components/molecules/Pagination';

export default function CollectionTab() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOpen, setSortOpen] = useState(false);
  const [sortBy, setSortBy] = useState('Latest');
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 16;

  return (
    <div className="space-y-8">
      {/* ── Search + Sort row ── */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        <div className="relative flex-1 w-full">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-light" />
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition"
          />
        </div>

        {/* Sort dropdown */}
        <div className="relative">
          <button
            onClick={() => setSortOpen(!sortOpen)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-muted hover:border-brand transition cursor-pointer"
          >
            {sortBy}
            <ChevronDown size={14} />
          </button>
          {sortOpen && (
            <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-30 min-w-[120px]">
              {['Latest', 'Oldest'].map((opt) => (
                <button
                  key={opt}
                  onClick={() => { setSortBy(opt); setSortOpen(false); }}
                  className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer ${sortBy === opt ? 'text-brand font-bold' : 'text-muted'}`}
                >
                  {opt}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Merchandise Wishlist ── */}
      <div>
        <h2 className="font-dela-gothic-one text-base sm:text-lg text-black mb-4">
          Merchandise Wishlist
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <MerchandiseCard id="1" />
          <MerchandiseCard id="2" />
          <MerchandiseCard id="3" />
          <MerchandiseCard id="4" />
        </div>
      </div>

      {/* ── Your Merchandise (inventory) ── */}
      <div>
        <h2 className="font-dela-gothic-one text-base sm:text-lg text-black mb-4">
          Your Merchandise
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 16 }).map((_, i) => (
            <MerchandiseCard key={i} id={String(i + 1)} />
          ))}
        </div>
      </div>

      {/* ── Pagination ── */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}
