/**
 * MobileFilterDrawer Component
 *
 * Full-screen overlay drawer for mobile filter controls.
 * Slides in from the left with Creator, Chapter, and Type checkbox groups.
 * Only rendered when `open` is true.
 *
 * @param open     - Controls drawer visibility
 * @param onClose  - Callback to close the drawer
 * @param creators - List of creator filter options
 * @param chapters - List of chapter filter options
 * @param types    - List of type filter options
 */
'use client';

interface MobileFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  creators: string[];
  chapters: string[];
  types: string[];
}

export default function MobileFilterDrawer({
  open,
  onClose,
  creators,
  chapters,
  types,
}: MobileFilterDrawerProps) {
  if (!open) return null;

  const filterGroups = [
    { title: 'Creator', items: creators },
    { title: 'Chapter', items: chapters },
    { title: 'Type', items: types },
  ];

  return (
    <div className="lg:hidden fixed inset-0 z-40 bg-black/50">
      <div className="absolute left-0 top-0 h-full w-[260px] bg-white p-6 overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <p className="font-bold text-black text-lg">Filter</p>
          <button onClick={onClose} className="text-black text-xl cursor-pointer">
            ✕
          </button>
        </div>

        <button className="text-brand text-sm font-bold cursor-pointer hover:underline mb-4">
          Reset
        </button>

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
    </div>
  );
}
