'use client';

/**
 * Reusable pagination controls with first/prev/next/last buttons
 * and page number display. Shows ellipsis when total pages exceed 7.
 */

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  itemsPerPage?: number;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  itemsPerPage,
}: PaginationProps) {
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
    <div className="flex flex-col sm:flex-row items-center justify-between mt-8 gap-4">
      {/* Page Info */}
      <p className="text-sm text-muted">
        Page {currentPage} of {totalPages}
      </p>

      {/* Page Numbers */}
      <div className="flex items-center gap-1">
        {/* First & Prev */}
        <button
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          className="w-8 h-8 flex items-center justify-center rounded text-sm text-muted hover:bg-gray-100 disabled:opacity-30 cursor-pointer disabled:cursor-default transition-colors"
        >
          «
        </button>
        <button
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className="w-8 h-8 flex items-center justify-center rounded text-sm text-muted hover:bg-gray-100 disabled:opacity-30 cursor-pointer disabled:cursor-default transition-colors"
        >
          ‹
        </button>

        {/* Numbers */}
        {getPageNumbers().map((page, i) =>
          typeof page === 'string' ? (
            <span
              key={i}
              className="w-8 h-8 flex items-center justify-center text-sm text-muted-light"
            >
              {page}
            </span>
          ) : (
            <button
              key={i}
              onClick={() => onPageChange(page)}
              className={`w-8 h-8 flex items-center justify-center rounded text-sm font-bold cursor-pointer transition-colors ${
                currentPage === page
                  ? 'bg-brand text-white'
                  : 'text-muted hover:bg-gray-100'
              }`}
            >
              {page}
            </button>
          ),
        )}

        {/* Next & Last */}
        <button
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          className="w-8 h-8 flex items-center justify-center rounded text-sm text-muted hover:bg-gray-100 disabled:opacity-30 cursor-pointer disabled:cursor-default transition-colors"
        >
          ›
        </button>
        <button
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          className="w-8 h-8 flex items-center justify-center rounded text-sm text-muted hover:bg-gray-100 disabled:opacity-30 cursor-pointer disabled:cursor-default transition-colors"
        >
          »
        </button>
      </div>

      {/* Items per page */}
      {itemsPerPage && (
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted">
            {itemsPerPage} / page
          </span>
        </div>
      )}
    </div>
  );
}
