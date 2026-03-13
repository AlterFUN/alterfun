'use client';
import Image from 'next/image';
import { Footer, MerchandiseCard } from '@/components';
import { useState } from 'react';
import {
  merchandiseCreators,
  merchandiseChapters,
  merchandiseTypes,
  sortOptions,
} from '@/data/dummy';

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

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1, 2, 3, 4, 5);
      pages.push('...');
      pages.push(totalPages);
    }
    return pages;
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
        {/* Filter Sidebar — Desktop */}
        <aside className="hidden lg:block w-[200px] flex-shrink-0">
          <div className="sticky top-28">
            {/* Filter Header */}
            <div className="flex items-center justify-between mb-4">
              <p className="font-bold text-black text-sm">Filter</p>
              <button className="text-[#844DFF] text-sm font-bold cursor-pointer hover:underline">
                Reset
              </button>
            </div>

            {/* Creator Filter */}
            <div className="mb-5">
              <p className="font-bold text-black text-sm mb-2">Creator</p>
              <div className="flex flex-col gap-2">
                {creators.map((creator, i) => (
                  <label
                    key={i}
                    className="flex items-center gap-2 text-[#5C5C5C] text-sm cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded accent-[#844DFF]"
                    />
                    {creator}
                  </label>
                ))}
              </div>
            </div>

            {/* Chapter Filter */}
            <div className="mb-5">
              <p className="font-bold text-black text-sm mb-2">Chapter</p>
              <div className="flex flex-col gap-2">
                {chapters.map((chapter, i) => (
                  <label
                    key={i}
                    className="flex items-center gap-2 text-[#5C5C5C] text-sm cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded accent-[#844DFF]"
                    />
                    {chapter}
                  </label>
                ))}
              </div>
            </div>

            {/* Type Filter */}
            <div className="mb-5">
              <p className="font-bold text-black text-sm mb-2">Type</p>
              <div className="flex flex-col gap-2">
                {types.map((type, i) => (
                  <label
                    key={i}
                    className="flex items-center gap-2 text-[#5C5C5C] text-sm cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      className="w-4 h-4 rounded accent-[#844DFF]"
                    />
                    {type}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Mobile Filter Toggle — hidden, replaced by inline pills */}

        {/* Mobile Filter Drawer */}
        {filterOpen && (
          <div className="lg:hidden fixed inset-0 z-40 bg-black/50">
            <div className="absolute left-0 top-0 h-full w-[260px] bg-white p-6 overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <p className="font-bold text-black text-lg">Filter</p>
                <button
                  onClick={() => setFilterOpen(false)}
                  className="text-black text-xl cursor-pointer"
                >
                  ✕
                </button>
              </div>
              <button className="text-[#844DFF] text-sm font-bold cursor-pointer hover:underline mb-4">
                Reset
              </button>

              <div className="mb-5">
                <p className="font-bold text-black text-sm mb-2">Creator</p>
                <div className="flex flex-col gap-2">
                  {creators.map((creator, i) => (
                    <label
                      key={i}
                      className="flex items-center gap-2 text-[#5C5C5C] text-sm cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded accent-[#844DFF]"
                      />
                      {creator}
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-5">
                <p className="font-bold text-black text-sm mb-2">Chapter</p>
                <div className="flex flex-col gap-2">
                  {chapters.map((chapter, i) => (
                    <label
                      key={i}
                      className="flex items-center gap-2 text-[#5C5C5C] text-sm cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded accent-[#844DFF]"
                      />
                      {chapter}
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-5">
                <p className="font-bold text-black text-sm mb-2">Type</p>
                <div className="flex flex-col gap-2">
                  {types.map((type, i) => (
                    <label
                      key={i}
                      className="flex items-center gap-2 text-[#5C5C5C] text-sm cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        className="w-4 h-4 rounded accent-[#844DFF]"
                      />
                      {type}
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 min-w-0">
          {/* Search */}
          <div className="relative mb-4">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A3A3A3]"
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
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm text-black outline-none focus:border-[#844DFF] transition-colors"
            />
          </div>

          {/* Mobile: Inline filter pills + sort icon */}
          <div className="flex items-center gap-2 mb-4 lg:hidden overflow-x-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
            {['Creator', 'Chapter', 'Type'].map((label) => (
              <button
                key={label}
                onClick={() => setFilterOpen(true)}
                className="flex-shrink-0 flex items-center gap-1 px-3 py-2 border border-gray-200 rounded-lg text-sm text-black cursor-pointer hover:border-[#844DFF] transition-colors"
              >
                {label}
                <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
            ))}
            {/* Sort icon */}
            <button
              onClick={() => setSortOpen(!sortOpen)}
              className="flex-shrink-0 w-9 h-9 flex items-center justify-center border border-gray-200 rounded-lg cursor-pointer hover:border-[#844DFF] transition-colors relative"
            >
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M7 15l5 5 5-5M7 9l5-5 5 5" />
              </svg>
              {sortOpen && (
                <div className="absolute top-full right-0 mt-1 w-[150px] bg-white border border-gray-200 rounded-lg shadow-lg z-20 overflow-hidden">
                  {sortOptions.map((option) => (
                    <button
                      key={option}
                      onClick={(e) => { e.stopPropagation(); setSortBy(option); setSortOpen(false); }}
                      className={`w-full text-left px-4 py-2 text-sm cursor-pointer hover:bg-[#F7F7F7] transition-colors ${
                        sortBy === option ? 'text-[#844DFF] font-bold' : 'text-black'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </button>
          </div>

          {/* Desktop: Sort dropdown */}
          <div className="hidden lg:flex justify-end mb-4">
            <div className="relative w-[180px]">
              <button
                onClick={() => setSortOpen(!sortOpen)}
                className="w-full flex items-center justify-between px-4 py-2.5 border border-gray-200 rounded-lg text-sm text-black cursor-pointer hover:border-[#844DFF] transition-colors"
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
                      onClick={() => { setSortBy(option); setSortOpen(false); }}
                      className={`w-full text-left px-4 py-2.5 text-sm cursor-pointer hover:bg-[#F7F7F7] transition-colors ${
                        sortBy === option ? 'text-[#844DFF] font-bold' : 'text-black'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {Array.from({ length: 9 }).map((_, i) => (
              <MerchandiseCard key={i} id={i + 1} />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex flex-col sm:flex-row items-center justify-between mt-8 gap-4">
            {/* Page Info */}
            <p className="text-sm text-[#5C5C5C]">
              Page {currentPage} of {totalPages}
            </p>

            {/* Page Numbers */}
            <div className="flex items-center gap-1">
              {/* First & Prev */}
              <button
                onClick={() => setCurrentPage(1)}
                disabled={currentPage === 1}
                className="w-8 h-8 flex items-center justify-center rounded text-sm text-[#5C5C5C] hover:bg-gray-100 disabled:opacity-30 cursor-pointer disabled:cursor-default transition-colors"
              >
                «
              </button>
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="w-8 h-8 flex items-center justify-center rounded text-sm text-[#5C5C5C] hover:bg-gray-100 disabled:opacity-30 cursor-pointer disabled:cursor-default transition-colors"
              >
                ‹
              </button>

              {/* Numbers */}
              {getPageNumbers().map((page, i) =>
                typeof page === 'string' ? (
                  <span
                    key={i}
                    className="w-8 h-8 flex items-center justify-center text-sm text-[#A3A3A3]"
                  >
                    {page}
                  </span>
                ) : (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(page)}
                    className={`w-8 h-8 flex items-center justify-center rounded text-sm font-bold cursor-pointer transition-colors ${
                      currentPage === page
                        ? 'bg-[#844DFF] text-white'
                        : 'text-[#5C5C5C] hover:bg-gray-100'
                    }`}
                  >
                    {page}
                  </button>
                ),
              )}

              {/* Next & Last */}
              <button
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                disabled={currentPage === totalPages}
                className="w-8 h-8 flex items-center justify-center rounded text-sm text-[#5C5C5C] hover:bg-gray-100 disabled:opacity-30 cursor-pointer disabled:cursor-default transition-colors"
              >
                ›
              </button>
              <button
                onClick={() => setCurrentPage(totalPages)}
                disabled={currentPage === totalPages}
                className="w-8 h-8 flex items-center justify-center rounded text-sm text-[#5C5C5C] hover:bg-gray-100 disabled:opacity-30 cursor-pointer disabled:cursor-default transition-colors"
              >
                »
              </button>
            </div>

            {/* Items per page */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-[#5C5C5C]">
                {itemsPerPage} / page
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
