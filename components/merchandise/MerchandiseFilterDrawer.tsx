'use client';

/**
 * Mobile slide-in drawer with filter checkboxes. Rendered as a fixed
 * overlay that appears from the left side of the screen.
 */

interface FilterCheckboxGroupProps {
  title: string;
  items: string[];
  selected: string[];
  onToggle: (item: string) => void;
}

function FilterCheckboxGroup({
  title,
  items,
  selected,
  onToggle,
}: FilterCheckboxGroupProps) {
  return (
    <div className="mb-5">
      <p className="font-bold text-black text-sm mb-2">{title}</p>
      <div className="flex flex-col gap-2">
        {items.map((item, i) => (
          <label
            key={i}
            className="flex items-center gap-2 text-muted text-sm cursor-pointer"
          >
            <input
              type="checkbox"
              className="w-4 h-4 rounded accent-brand"
              checked={selected.includes(item)}
              onChange={() => onToggle(item)}
            />
            {item}
          </label>
        ))}
      </div>
    </div>
  );
}

interface MerchandiseFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  creators: string[];
  chapters: string[];
  types: ('physical' | 'digital')[];
  selectedCreators: string[];
  selectedChapters: string[];
  selectedTypes: ('physical' | 'digital')[];
  onCreatorToggle: (creator: string) => void;
  onChapterToggle: (chapter: string) => void;
  onTypeToggle: (type: 'physical' | 'digital') => void;
}

export function MerchandiseFilterDrawer({
  open,
  onClose,
  creators,
  chapters,
  types,
  selectedCreators,
  selectedChapters,
  selectedTypes,
  onCreatorToggle,
  onChapterToggle,
  onTypeToggle,
}: MerchandiseFilterDrawerProps) {
  const handleReset = () => {
    selectedCreators.forEach(onCreatorToggle);
    selectedChapters.forEach(onChapterToggle);
    selectedTypes.forEach(onTypeToggle);
  };

  if (!open) return null;

  return (
    <div className="lg:hidden fixed inset-0 z-40 bg-black/50">
      <div className="absolute left-0 top-0 h-full w-[260px] bg-white p-6 overflow-y-auto">
        <div className="flex items-center justify-between mb-4">
          <p className="font-bold text-black text-lg">Filter</p>
          <button
            onClick={onClose}
            className="text-black text-xl cursor-pointer"
          >
            ✕
          </button>
        </div>
        <button
          onClick={handleReset}
          className="text-brand text-sm font-bold cursor-pointer hover:underline mb-4"
        >
          Reset
        </button>

        <FilterCheckboxGroup
          title="Creator"
          items={creators}
          selected={selectedCreators}
          onToggle={onCreatorToggle}
        />
        <FilterCheckboxGroup
          title="Chapter"
          items={chapters}
          selected={selectedChapters}
          onToggle={onChapterToggle}
        />
        <FilterCheckboxGroup
          title="Type"
          items={types}
          selected={selectedTypes}
          onToggle={(item) => onTypeToggle(item as 'physical' | 'digital')}
        />
      </div>
    </div>
  );
}
