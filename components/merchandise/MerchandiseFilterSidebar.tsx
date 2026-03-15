/**
 * MerchandiseFilterSidebar Component
 *
 * Desktop-only sticky sidebar with checkbox filters for Creator, Chapter,
 * and Type. Includes a reset button to clear all selections.
 * Hidden on screens smaller than lg breakpoint.
 */
'use client';

interface MerchandiseFilterSidebarProps {
  creators: string[];
  chapters: string[];
  types: string[];
}

export default function MerchandiseFilterSidebar({
  creators,
  chapters,
  types,
}: MerchandiseFilterSidebarProps) {
  const filterGroups = [
    { title: 'Creator', items: creators },
    { title: 'Chapter', items: chapters },
    { title: 'Type', items: types },
  ];

  return (
    <aside className="hidden lg:block w-[200px] flex-shrink-0">
      <div className="sticky top-28">
        {/* Filter header with reset */}
        <div className="flex items-center justify-between mb-4">
          <p className="font-bold text-black text-sm">Filter</p>
          <button className="text-brand text-sm font-bold cursor-pointer hover:underline">
            Reset
          </button>
        </div>

        {/* Filter groups */}
        {filterGroups.map(({ title, items }) => (
          <div key={title} className="mb-5">
            <p className="font-bold text-black text-sm mb-2">{title}</p>
            <div className="flex flex-col gap-2">
              {items.map((item, i) => (
                <label
                  key={i}
                  className="flex items-center gap-2 text-muted text-sm cursor-pointer"
                >
                  <input type="checkbox" className="w-4 h-4 rounded accent-brand" />
                  {item}
                </label>
              ))}
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
