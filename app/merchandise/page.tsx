'use client';
import { Footer, MerchandiseCard } from '@/components';
import { useState } from 'react';
import {
  merchandiseCreators,
  merchandiseChapters,
  merchandiseTypes,
  sortOptions,
} from '@/data/dummy';
import {
  MerchandiseFilterSidebar,
  MerchandiseFilterDrawer,
  MerchandiseSearchBar,
  MerchandiseSortDropdown,
  MerchandiseMobileToolbar,
} from '@/components/merchandise';
import { Pagination } from '@/components/molecules/Pagination';

/**
 * Merchandise listing page — displays a filterable, sortable grid of
 * merchandise items with desktop sidebar filters, mobile filter drawer,
 * search, sort controls, and pagination.
 */
export default function Merchandise() {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('Availability');
  const [sortOpen, setSortOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [filterOpen, setFilterOpen] = useState(false);
  const totalPages = 16;
  const itemsPerPage = 7;

  const creators = merchandiseCreators;
  const chapters = merchandiseChapters;
  const types = merchandiseTypes;

  const handleSortSelect = (option: string) => {
    setSortBy(option);
    setSortOpen(false);
  };

  return (
    <div className="bg-white font-sans min-h-screen">
      {/* Spacer for fixed navbar */}
      <div className="h-24" />

      {/* Page Title */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 pt-6 pb-4">
        <h1 className="font-dela-gothic-one text-xl sm:text-2xl md:text-3xl text-black">
          Merchandise
        </h1>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 pb-12 flex gap-8">
        {/* Desktop Filter Sidebar */}
        <MerchandiseFilterSidebar
          creators={creators}
          chapters={chapters}
          types={types}
        />

        {/* Mobile Filter Drawer */}
        <MerchandiseFilterDrawer
          open={filterOpen}
          onClose={() => setFilterOpen(false)}
          creators={creators}
          chapters={chapters}
          types={types}
        />

        {/* Main Content Area */}
        <div className="flex-1 min-w-0">
          {/* Search */}
          <MerchandiseSearchBar
            value={searchQuery}
            onChange={setSearchQuery}
          />

          {/* Mobile: Inline filter pills + sort icon */}
          <MerchandiseMobileToolbar
            onFilterOpen={() => setFilterOpen(true)}
            sortBy={sortBy}
            sortOpen={sortOpen}
            onSortToggle={() => setSortOpen(!sortOpen)}
            onSortSelect={handleSortSelect}
            sortOptions={sortOptions}
          />

          {/* Desktop: Sort dropdown */}
          <MerchandiseSortDropdown
            sortBy={sortBy}
            sortOpen={sortOpen}
            onToggle={() => setSortOpen(!sortOpen)}
            onSelect={handleSortSelect}
            options={sortOptions}
          />

          {/* Product Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {Array.from({ length: 9 }).map((_, i) => (
              <MerchandiseCard key={i} id={i + 1} />
            ))}
          </div>

          {/* Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            itemsPerPage={itemsPerPage}
          />
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
