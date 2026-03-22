'use client';
import { useState, useMemo } from 'react';
import { QuestCard } from '@/components/molecules/QuestCard';
import {
  Search,
  ChevronDown,
  ChevronUp,
  ArrowUpDown,
  ChevronsLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
} from 'lucide-react';
import type { Quest, Bookmark, QuestSubmission } from '@/types/strapi';

/**
 * Quest tab content showing bookmarked quests and user missions with
 * search, sort, filter, and pagination. The bookmarked section is
 * collapsible. Manages its own local state.
 */

type QuestStatus = 'approved' | 'on-going' | 'rejected';

interface QuestTabProps {
  bookmarkedQuests?: Bookmark[];
  questSubmissions?: QuestSubmission[];
}

function mapSubmissionStatus(status: string | undefined): QuestStatus {
  if (status === 'approved') return 'approved';
  if (status === 'rejected') return 'rejected';
  return 'on-going';
}

export function QuestTab({
  bookmarkedQuests = [],
  questSubmissions = [],
}: QuestTabProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOpen, setSortOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState('Latest');
  const [filterBy, setFilterBy] = useState('All');
  const [bookmarkExpanded, setBookmarkExpanded] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Filter and sort submissions
  const filteredSubmissions = useMemo(() => {
    let items = [...questSubmissions];

    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (qs) =>
          qs.quest?.title?.toLowerCase().includes(q) ||
          qs.email?.toLowerCase().includes(q)
      );
    }

    // Filter by status
    if (filterBy !== 'All') {
      const statusMap: Record<string, string> = {
        Approved: 'approved',
        'On Review': 'on_review',
        Rejected: 'rejected',
      };
      items = items.filter(
        (qs) => qs.submission_status === statusMap[filterBy]
      );
    }

    // Sort
    if (sortBy === 'Oldest') {
      items.sort(
        (a, b) =>
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      );
    } else {
      items.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    }

    return items;
  }, [questSubmissions, searchQuery, filterBy, sortBy]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredSubmissions.length / itemsPerPage)
  );
  const paginatedSubmissions = filteredSubmissions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const pageNumbers = useMemo(() => {
    const pages: number[] = [];
    const maxVisible = 5;
    const start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    const end = Math.min(totalPages, start + maxVisible - 1);
    for (let i = start; i <= end; i++) pages.push(i);
    return pages;
  }, [currentPage, totalPages]);

  return (
    <div className="space-y-6">
      {/* Search + Sort + Filter row */}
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

        <div className="flex items-center gap-3">
          {/* Sort */}
          <div className="relative">
            <button
              onClick={() => { setSortOpen(!sortOpen); setFilterOpen(false); }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-muted hover:border-brand transition cursor-pointer"
            >
              <ArrowUpDown size={14} />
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

          {/* Filter */}
          <div className="relative">
            <button
              onClick={() => { setFilterOpen(!filterOpen); setSortOpen(false); }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-muted hover:border-brand transition cursor-pointer"
            >
              Filter
              <span className="text-brand font-bold">{filterBy}</span>
              <ChevronDown size={14} />
            </button>
            {filterOpen && (
              <div className="absolute right-0 top-full mt-1 bg-white border border-gray-200 rounded-xl shadow-lg z-30 min-w-[140px]">
                {['All', 'Approved', 'On Review', 'Rejected'].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => { setFilterBy(opt); setFilterOpen(false); }}
                    className={`block w-full text-left px-4 py-2 text-sm hover:bg-gray-50 cursor-pointer ${filterBy === opt ? 'text-brand font-bold' : 'text-muted'}`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bookmarked Quest */}
      <div>
        <button
          onClick={() => setBookmarkExpanded((v) => !v)}
          className="flex items-center justify-between w-full mb-3 cursor-pointer group"
        >
          <h2 className="font-dela-gothic-one text-base text-black">
            Bookmarked Quest
          </h2>
          {bookmarkExpanded ? (
            <ChevronUp size={18} className="text-muted group-hover:text-black transition-colors" />
          ) : (
            <ChevronDown size={18} className="text-muted group-hover:text-black transition-colors" />
          )}
        </button>

        {bookmarkExpanded && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {bookmarkedQuests.length > 0 ? (
              bookmarkedQuests.map((bm) =>
                bm.quest ? (
                  <QuestCard
                    key={bm.documentId}
                    id={bm.quest.documentId}
                    quest={bm.quest}
                  />
                ) : null
              )
            ) : (
              <p className="text-muted text-sm col-span-full">No bookmarked quests yet.</p>
            )}
          </div>
        )}
      </div>

      {/* Your Mission */}
      <div>
        <h2 className="font-dela-gothic-one text-base text-black mb-3">
          Your Mission
        </h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {paginatedSubmissions.length > 0 ? (
            paginatedSubmissions.map((qs) => (
              <QuestCard
                key={qs.documentId}
                id={qs.quest?.documentId}
                quest={qs.quest ?? undefined}
                status={mapSubmissionStatus(qs.submission_status)}
              />
            ))
          ) : (
            <p className="text-muted text-sm col-span-full">No mission submissions yet.</p>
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
