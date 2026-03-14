'use client';
import Image from 'next/image';
import { useState } from 'react';
import { Footer, MerchandiseCard } from '@/components';
import { QuestCard } from '@/components/molecules';
import {
  Search,
  Mail,
  MapPin,
  ChevronDown,
  ChevronUp,
  ArrowUpDown,
  LayoutGrid,
  Monitor,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react';

type Tab = 'koleksi' | 'misi';

const coinBalances = [
  { label: '550k COIN', color: 'text-success' },
  { label: '550k ABC', color: 'text-brand' },
  { label: '550k DEF', color: 'text-info' },
];

const missionStatuses = [
  'approved',
  'approved',
  'on-going',
  'rejected',
  'approved',
  'approved',
  'approved',
  'approved',
] as const;

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<Tab>('koleksi');
  const [bookmarkExpanded, setBookmarkExpanded] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [sortOpen, setSortOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState('Latest');
  const [filterBy, setFilterBy] = useState('All');
  const totalPages = 16;

  return (
    <div className="bg-white font-sans min-h-screen">
      {/* Navbar spacer */}
      <div className="h-20" />

      {/* ── Profile Header ── */}
      {/* Mobile: centered / Desktop: horizontal */}
      <section className="px-4 sm:px-8 lg:px-20 py-6 max-w-7xl mx-auto">
        {/* Mobile layout — centered */}
        <div className="flex flex-col items-center lg:hidden mb-4">
          <div className="w-20 h-20 rounded-full bg-gray-300 overflow-hidden flex items-center justify-center mb-3">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.5">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
            </svg>
          </div>
          <h1 className="font-dela-gothic-one text-xl text-black mb-2">John Doe</h1>
          <div className="flex items-center gap-1.5 mb-1">
            <Mail size={13} className="text-muted" />
            <span className="text-muted text-sm">johndoe@gmail.com</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin size={13} className="text-muted" />
            <span className="text-muted text-sm">Jl. Raya Jakarta Besar, Jakarta</span>
            <button className="text-brand text-sm font-bold hover:underline cursor-pointer">
              Edit Address
            </button>
          </div>
        </div>

        {/* Desktop layout — horizontal */}
        <div className="hidden lg:flex items-center gap-6 mb-4">
          <div className="w-20 h-20 rounded-full bg-gray-300 overflow-hidden flex items-center justify-center flex-shrink-0">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.5">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
            </svg>
          </div>
          <div>
            <h1 className="font-dela-gothic-one text-xl text-black mb-1">John Doe</h1>
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-1.5">
                <Mail size={13} className="text-muted" />
                <span className="text-muted text-sm">johndoe@gmail.com</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin size={13} className="text-muted" />
                <span className="text-muted text-sm">Jl. Raya Jakarta Besar, Jakarta</span>
                <button className="text-brand text-sm font-bold hover:underline cursor-pointer">
                  Edit Address
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Coin balances */}
        <div className="flex gap-2 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden [scrollbar-width:none] justify-center lg:justify-start">
          {coinBalances.map((coin, i) => (
            <div
              key={i}
              className="flex-shrink-0 flex items-center gap-1.5 bg-gray-50 border border-gray-100 rounded-xl px-4 py-2"
            >
              <div className="w-5 h-5 rounded bg-gray-200 flex items-center justify-center">
                <span className="text-[8px] font-bold text-gray-500">₿</span>
              </div>
              <span className={`text-sm font-bold ${coin.color}`}>{coin.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Tab Navigation ── */}
      <div className="border-b border-gray-100 px-4 sm:px-8 lg:px-20 max-w-7xl mx-auto">
        <div className="flex gap-0">
          <button
            onClick={() => setActiveTab('koleksi')}
            className={`flex items-center gap-2 px-6 py-3 text-sm font-bold transition-all cursor-pointer border-b-2 ${
              activeTab === 'koleksi'
                ? 'border-brand text-brand'
                : 'border-transparent text-muted-light hover:text-muted'
            }`}
          >
            <LayoutGrid size={16} />
            Collection
          </button>
          <button
            onClick={() => setActiveTab('misi')}
            className={`flex items-center gap-2 px-6 py-3 text-sm font-bold transition-all cursor-pointer border-b-2 ${
              activeTab === 'misi'
                ? 'border-brand text-brand'
                : 'border-transparent text-muted-light hover:text-muted'
            }`}
          >
            <Monitor size={16} />
            Quest
          </button>
        </div>
      </div>

      {/* ── Tab Content ── */}
      <section className="px-4 sm:px-8 lg:px-20 py-6 max-w-7xl mx-auto">
        {/* ═══════ KOLEKSI TAB ═══════ */}
        {activeTab === 'koleksi' && (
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
                <MerchandiseCard id="1" />
                <MerchandiseCard id="2" />
                <MerchandiseCard id="3" />
                <MerchandiseCard id="4" />
              </div>
            </div>

            {/* Your Merchandise */}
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

            {/* Pagination */}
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

                {[1, 2, 3, 4, 5].map((page) => (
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

                <span className="w-8 h-8 flex items-center justify-center text-muted-light text-sm">
                  ...
                </span>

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
          </div>
        )}

        {/* ═══════ MISI / QUEST TAB ═══════ */}
        {activeTab === 'misi' && (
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
                  <QuestCard id="1" />
                  <QuestCard id="2" />
                  <QuestCard id="3" />
                  <QuestCard id="4" />
                </div>
              )}
            </div>

            {/* Your Mission */}
            <div>
              <h2 className="font-dela-gothic-one text-base text-black mb-3">
                Your Mission
              </h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {missionStatuses.map((status, i) => (
                  <QuestCard key={i} id={String(i + 1)} status={status} />
                ))}
              </div>
            </div>

            {/* Pagination */}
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

                {[1, 2, 3, 4, 5].map((page) => (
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

                <span className="w-8 h-8 flex items-center justify-center text-muted-light text-sm">
                  ...
                </span>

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
          </div>
        )}
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
