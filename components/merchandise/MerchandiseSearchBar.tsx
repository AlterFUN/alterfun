'use client';

/**
 * Search input with magnifying glass icon for filtering merchandise.
 */

interface MerchandiseSearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function MerchandiseSearchBar({ value, onChange }: MerchandiseSearchBarProps) {
  return (
    <div className="relative mb-4">
      <svg
        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-light"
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
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm text-black outline-none focus:border-brand transition-colors"
      />
    </div>
  );
}
