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
} from 'lucide-react';

type Tab = 'koleksi' | 'misi';

const coinBalances = [
  { label: '550k COIN', color: 'text-[#019455]' },
  { label: '550k ABC', color: 'text-[#844DFF]' },
  { label: '550k DEF', color: 'text-[#335CFF]' },
];

const missionStatuses = [
  'approved',
  'approved',
  'on-going',
  'rejected',
  'approved',
  'approved',
] as const;

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<Tab>('misi');
  const [bookmarkExpanded, setBookmarkExpanded] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = 16;

  return (
    <div className="bg-white font-sans min-h-screen">
      {/* Navbar spacer */}
      <div className="h-20" />

      {/* Profile Header */}
      <section className="px-4 sm:px-8 py-6 max-w-2xl mx-auto">
        {/* Avatar */}
        <div className="flex flex-col items-center mb-4">
          <div className="w-20 h-20 rounded-full bg-gray-300 overflow-hidden flex items-center justify-center mb-3">
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#9CA3AF"
              strokeWidth="1.5"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
            </svg>
          </div>

          {/* Name */}
          <h1 className="font-dela-gothic-one text-xl text-black mb-2">
            John Doe
          </h1>

          {/* Email */}
          <div className="flex items-center gap-1.5 mb-1">
            <Mail size={13} className="text-[#5C5C5C]" />
            <span className="text-[#5C5C5C] text-sm">johndoe@gmail.com</span>
          </div>

          {/* Address */}
          <div className="flex items-center gap-1.5">
            <MapPin size={13} className="text-[#5C5C5C]" />
            <span className="text-[#5C5C5C] text-sm">
              Jl. Raya Jakarta Besar, Jakarta
            </span>
            <button className="text-[#844DFF] text-sm font-bold hover:underline cursor-pointer">
              Edit Address
            </button>
          </div>
        </div>

        {/* Coin balances */}
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide justify-center">
          {coinBalances.map((coin, i) => (
            <div
              key={i}
              className="flex-shrink-0 flex items-center gap-1.5 bg-gray-50 border border-gray-100 rounded-xl px-4 py-2"
            >
              <div className="w-5 h-5 rounded bg-gray-200 flex items-center justify-center">
                <span className="text-[8px] font-bold text-gray-500">₿</span>
              </div>
              <span className={`text-sm font-bold ${coin.color}`}>
                {coin.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Tab Navigation */}
      <div className="border-b border-gray-100 px-4 sm:px-8 max-w-2xl mx-auto">
        <div className="flex gap-0">
          <button
            onClick={() => setActiveTab('koleksi')}
            className={`flex items-center gap-2 px-6 py-3 text-sm font-bold transition-all cursor-pointer border-b-2 ${
              activeTab === 'koleksi'
                ? 'border-[#844DFF] text-[#844DFF]'
                : 'border-transparent text-[#A3A3A3] hover:text-[#5C5C5C]'
            }`}
          >
            <LayoutGrid size={16} />
            Koleksi
          </button>
          <button
            onClick={() => setActiveTab('misi')}
            className={`flex items-center gap-2 px-6 py-3 text-sm font-bold transition-all cursor-pointer border-b-2 ${
              activeTab === 'misi'
                ? 'border-[#844DFF] text-[#844DFF]'
                : 'border-transparent text-[#A3A3A3] hover:text-[#5C5C5C]'
            }`}
          >
            <Monitor size={16} />
            Misi
          </button>
        </div>
      </div>

      {/* Tab Content */}
      <section className="px-4 sm:px-8 py-6 max-w-2xl mx-auto">
        {activeTab === 'koleksi' && (
          <div className="grid grid-cols-2 gap-4">
            <MerchandiseCard id="1" />
            <MerchandiseCard id="2" />
            <MerchandiseCard id="3" />
            <MerchandiseCard id="4" />
          </div>
        )}

        {activeTab === 'misi' && (
          <div className="space-y-6">
            {/* Search bar */}
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A3A3A3]"
              />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search..."
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#844DFF] focus:ring-2 focus:ring-[#844DFF]/20 transition"
              />
            </div>

            {/* Sort / Filter row */}
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-1.5 text-[#5C5C5C] hover:text-black transition-colors cursor-pointer">
                <ArrowUpDown size={16} />
              </button>
              <button className="flex items-center gap-1 text-sm font-medium text-[#5C5C5C] hover:text-black transition-colors cursor-pointer">
                Status
                <ChevronDown size={14} />
              </button>
            </div>

            {/* Bookmarked Mission */}
            <div>
              <button
                onClick={() => setBookmarkExpanded((v) => !v)}
                className="flex items-center justify-between w-full mb-3 cursor-pointer group"
              >
                <h2 className="font-bold text-base text-black">
                  Bookmarked Mission
                </h2>
                {bookmarkExpanded ? (
                  <ChevronUp
                    size={18}
                    className="text-[#5C5C5C] group-hover:text-black transition-colors"
                  />
                ) : (
                  <ChevronDown
                    size={18}
                    className="text-[#5C5C5C] group-hover:text-black transition-colors"
                  />
                )}
              </button>

              {bookmarkExpanded && (
                <div className="grid grid-cols-2 gap-4">
                  <QuestCard id="1" />
                  <QuestCard id="2" />
                </div>
              )}
            </div>

            {/* Your Mission */}
            <div>
              <h2 className="font-bold text-base text-black mb-3">
                Your Mission
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {missionStatuses.map((status, i) => (
                  <QuestCard key={i} id={String(i + 1)} status={status} />
                ))}
              </div>
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-1 pt-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-30 cursor-pointer"
              >
                <ChevronLeft size={16} />
              </button>

              {[1, 2, 3, 4].map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    currentPage === page
                      ? 'bg-[#844DFF] text-white'
                      : 'hover:bg-gray-100 text-[#5C5C5C]'
                  }`}
                >
                  {page}
                </button>
              ))}

              <span className="w-8 h-8 flex items-center justify-center text-[#A3A3A3] text-sm">
                ...
              </span>

              <button
                onClick={() => setCurrentPage(totalPages)}
                className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  currentPage === totalPages
                    ? 'bg-[#844DFF] text-white'
                    : 'hover:bg-gray-100 text-[#5C5C5C]'
                }`}
              >
                {totalPages}
              </button>

              <button
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                disabled={currentPage === totalPages}
                className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-gray-100 transition-colors disabled:opacity-30 cursor-pointer"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
