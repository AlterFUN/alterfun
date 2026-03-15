/**
 * Merchandise Listing Page
 *
 * Browse all available merchandise with filtering and sorting:
 * - Desktop: sticky sidebar with Creator/Chapter/Type checkbox filters
 * - Mobile: filter drawer + inline filter pills
 * - Search bar with sort dropdown
 * - Product grid with pagination
 *
 * Components from @/components/merchandise handle filter/sort UI.
 */
'use client';

import { useState } from 'react';
import { Footer, MerchandiseCard } from '@/components';
import {
  MerchandiseFilterSidebar,
  MobileFilterDrawer,
  MerchandiseSearchAndSort,
} from '@/components/merchandise';
import { Pagination } from '@/components/molecules/Pagination';
import {
  merchandiseCreators,
  merchandiseChapters,
  merchandiseTypes,
  sortOptions,
} from '@/data/dummy';

export default function Merchandise() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('Availability');
  const [currentPage, setCurrentPage] = useState(1);
  const [filterOpen, setFilterOpen] = useState(false);
  const totalPages = 16;
  const itemsPerPage = 7;

  const creators = merchandiseCreators;
  const chapters = merchandiseChapters;
  const types = merchandiseTypes;

  return (
    <div className="bg-white font-sans min-h-screen">
      {/* Spacer for fixed navbar */}
      <div className="h-24" />

      {/* Page title */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 pt-6 pb-4">
        <h1 className="font-dela-gothic-one text-xl sm:text-2xl md:text-3xl text-black">
          Merchandise
        </h1>
      </div>

      {/* Main content area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 pb-12 flex gap-8">
        {/* Desktop filter sidebar */}
        <MerchandiseFilterSidebar
          creators={creators}
          chapters={chapters}
          types={types}
        />

        {/* Mobile filter drawer */}
        <MobileFilterDrawer
          open={filterOpen}
          onClose={() => setFilterOpen(false)}
          creators={creators}
          chapters={chapters}
          types={types}
        />

        {/* Main content — search, sort, grid, pagination */}
        <div className="flex-1 min-w-0">
          <MerchandiseSearchAndSort
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortBy={sortBy}
            onSortChange={setSortBy}
            sortOptions={sortOptions}
            onFilterOpen={() => setFilterOpen(true)}
          />

          {/* Product grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {Array.from({ length: 9 }).map((_, i) => (
              <MerchandiseCard key={i} id={i + 1} />
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-8">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
            <div className="flex justify-end mt-2">
              <span className="text-sm text-muted">{itemsPerPage} / page</span>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
