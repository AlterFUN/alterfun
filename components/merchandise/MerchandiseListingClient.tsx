'use client';
import { MerchandiseCard } from '@/components';
import { useState } from 'react';
import { Merchandise } from '@/types/strapi';
import {
  MerchandiseFilterSidebar,
  MerchandiseFilterDrawer,
  MerchandiseSearchBar,
  MerchandiseSortDropdown,
  MerchandiseMobileToolbar,
} from '@/components/merchandise';
import { Pagination } from '@/components/molecules/Pagination';

interface MerchandiseListingClientProps {
  merchandise: Merchandise[];
  creators: string[];
  chapters: string[];
  types: ('physical' | 'digital')[];
  sortOptions: string[];
}

/**
 * Client component for merchandise listing page — handles all interactive state
 * including filtering, search, sort, and pagination.
 */
export function MerchandiseListingClient({
  merchandise,
  creators,
  chapters,
  types,
  sortOptions,
}: MerchandiseListingClientProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('Availability');
  const [sortOpen, setSortOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedCreators, setSelectedCreators] = useState<string[]>([]);
  const [selectedChapters, setSelectedChapters] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<('physical' | 'digital')[]>([]);

  const itemsPerPage = 12;

  // Filter merchandise based on search, creators, chapters, and types
  const filteredMerchandise = merchandise.filter((item) => {
    // Search filter
    if (searchQuery && !item.title?.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }

    // Creator filter
    if (
      selectedCreators.length > 0 &&
      !selectedCreators.includes(item.creator?.name || '')
    ) {
      return false;
    }

    // Chapter filter
    if (
      selectedChapters.length > 0 &&
      !selectedChapters.includes(item.chapter?.title || '')
    ) {
      return false;
    }

    // Type filter
    if (selectedTypes.length > 0 && !selectedTypes.includes(item.type)) {
      return false;
    }

    return true;
  });

  // Sort merchandise
  const sortedMerchandise = [...filteredMerchandise].sort((a, b) => {
    switch (sortBy) {
      case 'Price: Low to High':
        return (a.price || 0) - (b.price || 0);
      case 'Price: High to Low':
        return (b.price || 0) - (a.price || 0);
      case 'Newest':
        return (
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
      case 'Trending':
        // You could add a view count or popularity metric here
        return 0;
      case 'Availability':
      default:
        // Sort by stock availability
        return (b.stock || 0) - (a.stock || 0);
    }
  });

  // Paginate
  const totalPages = Math.ceil(sortedMerchandise.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedMerchandise = sortedMerchandise.slice(startIndex, endIndex);

  const handleSortSelect = (option: string) => {
    setSortBy(option);
    setSortOpen(false);
  };

  const handleCreatorToggle = (creator: string) => {
    setSelectedCreators((prev) =>
      prev.includes(creator) ? prev.filter((c) => c !== creator) : [...prev, creator]
    );
    setCurrentPage(1);
  };

  const handleChapterToggle = (chapter: string) => {
    setSelectedChapters((prev) =>
      prev.includes(chapter) ? prev.filter((c) => c !== chapter) : [...prev, chapter]
    );
    setCurrentPage(1);
  };

  const handleTypeToggle = (type: 'physical' | 'digital') => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
    setCurrentPage(1);
  };

  return (
    <>
      {/* Desktop Filter Sidebar */}
      <MerchandiseFilterSidebar
        creators={creators}
        chapters={chapters}
        types={types}
        selectedCreators={selectedCreators}
        selectedChapters={selectedChapters}
        selectedTypes={selectedTypes}
        onCreatorToggle={handleCreatorToggle}
        onChapterToggle={handleChapterToggle}
        onTypeToggle={handleTypeToggle}
      />

      {/* Mobile Filter Drawer */}
      <MerchandiseFilterDrawer
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        creators={creators}
        chapters={chapters}
        types={types}
        selectedCreators={selectedCreators}
        selectedChapters={selectedChapters}
        selectedTypes={selectedTypes}
        onCreatorToggle={handleCreatorToggle}
        onChapterToggle={handleChapterToggle}
        onTypeToggle={handleTypeToggle}
      />

      {/* Main Content Area */}
      <div className="flex-1 min-w-0">
        {/* Search */}
        <MerchandiseSearchBar value={searchQuery} onChange={setSearchQuery} />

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
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
          {paginatedMerchandise.length > 0 ? (
            paginatedMerchandise.map((item) => (
              <MerchandiseCard
                key={item.documentId}
                merchandise={item}
              />
            ))
          ) : (
            <div className="col-span-full py-12 text-center text-muted">
              <p className="text-lg">No merchandise found</p>
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            itemsPerPage={itemsPerPage}
          />
        )}
      </div>
    </>
  );
}
