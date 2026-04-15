'use client';
import { useState, useMemo } from 'react';
import { MerchandiseCard } from '@/components/molecules/MerchandiseCard';
import {
  Search,
  ChevronDown,
  ChevronsLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
} from 'lucide-react';
import type { Merchandise, OrderItem } from '@/types/strapi';

/**
 * Collection tab content showing merchandise wishlist and owned merchandise
 * with search, sort, and pagination. Manages its own local state for
 * search query, sort selection, and current page.
 */

interface CollectionTabProps {
  wishlistMerchandise?: Merchandise[];
  orderItems?: OrderItem[];
}

interface OwnedMerchandiseItem {
  orderItemDocumentId: string;
  merchandise: Merchandise;
  size: string | null;
}

export function CollectionTab({
  wishlistMerchandise = [],
  orderItems = [],
}: CollectionTabProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOpen, setSortOpen] = useState(false);
  const [sortBy, setSortBy] = useState('Latest');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 16;

  // Extract owned merchandise from order items
  const ownedMerchandise = useMemo<OwnedMerchandiseItem[]>(() => {
    return orderItems
      .filter((oi) => oi.merchandise)
      .map((oi) => ({
        orderItemDocumentId: oi.documentId,
        merchandise: oi.merchandise as Merchandise,
        size: oi.size ?? null,
      }));
  }, [orderItems]);

  // Filter by search
  const filteredOwned = useMemo(() => {
    let items = ownedMerchandise;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (item) =>
          item.merchandise.title?.toLowerCase().includes(q) ||
          item.merchandise.creator?.name?.toLowerCase().includes(q)
      );
    }
    // Sort
    if (sortBy === 'Oldest') {
      items = [...items].sort(
        (a, b) =>
          new Date(a.merchandise.createdAt).getTime() -
          new Date(b.merchandise.createdAt).getTime()
      );
    } else {
      items = [...items].sort(
        (a, b) =>
          new Date(b.merchandise.createdAt).getTime() -
          new Date(a.merchandise.createdAt).getTime()
      );
    }
    return items;
  }, [ownedMerchandise, searchQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredOwned.length / itemsPerPage));
  const paginatedOwned = filteredOwned.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Generate page numbers for pagination
  const pageNumbers = useMemo(() => {
    const pages: number[] = [];
    const maxVisible = 5;
    const start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    const end = Math.min(totalPages, start + maxVisible - 1);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  }, [currentPage, totalPages]);

  return (
    <div className="space-y-8">
      {/* Search + Sort row */}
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

      {/* Merchandise Wishlist */}
      <div>
        <h2 className="font-dela-gothic-one text-base sm:text-lg text-black mb-4">
          Merchandise Wishlist
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {wishlistMerchandise.length > 0 ? (
            wishlistMerchandise.map((m, i) => (
              <MerchandiseCard
                key={`${m.documentId || 'wishlist'}-${i}`}
                id={m.documentId}
                merchandise={m}
              />
            ))
          ) : (
            <p className="text-muted text-sm col-span-full">No wishlist items yet.</p>
          )}
        </div>
      </div>

      {/* Your Merchandise */}
      <div>
        <h2 className="font-dela-gothic-one text-base sm:text-lg text-black mb-4">
          Your Merchandise
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {paginatedOwned.length > 0 ? (
            paginatedOwned.map((item, i) => (
              <MerchandiseCard
                key={`${item.orderItemDocumentId || item.merchandise.documentId || 'owned'}-${i}`}
                id={item.merchandise.documentId}
                merchandise={item.merchandise}
                selectedSize={item.size}
              />
            ))
          ) : (
            <p className="text-muted text-sm col-span-full">No merchandise purchased yet.</p>
          )}
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
          <span className="text-sm text-muted-light">
            Page {currentPage} of {totalPages}
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage(1)}
              disabled={currentPage === 1}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-30 cursor-pointer"
            >
              <ChevronsLeft size={16} />
            </button>
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-30 cursor-pointer"
            >
              <ChevronLeft size={16} />
            </button>

            {pageNumbers.map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  currentPage === page
                    ? 'bg-brand text-white'
                    : 'hover:bg-gray-100 text-muted'
                }`}
              >
                {page}
              </button>
            ))}

            {totalPages > 5 && currentPage < totalPages - 2 && (
              <span className="w-8 h-8 flex items-center justify-center text-muted-light text-sm">
                ...
              </span>
            )}

            {totalPages > 5 && !pageNumbers.includes(totalPages) && (
              <button
                onClick={() => setCurrentPage(totalPages)}
                className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  currentPage === totalPages
                    ? 'bg-brand text-white'
                    : 'hover:bg-gray-100 text-muted'
                }`}
              >
                {totalPages}
              </button>
            )}

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-30 cursor-pointer"
            >
              <ChevronRight size={16} />
            </button>
            <button
              onClick={() => setCurrentPage(totalPages)}
              disabled={currentPage === totalPages}
              className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-30 cursor-pointer"
            >
              <ChevronsRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
