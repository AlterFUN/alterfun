/**
 * Desktop-only sticky sidebar with checkbox filters for Creator,
 * Chapter, and Type. Hidden on mobile viewports (lg:block).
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

interface MerchandiseFilterSidebarProps {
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

export function MerchandiseFilterSidebar({
  creators,
  chapters,
  types,
  selectedCreators,
  selectedChapters,
  selectedTypes,
  onCreatorToggle,
  onChapterToggle,
  onTypeToggle,
}: MerchandiseFilterSidebarProps) {
  const handleReset = () => {
    // Reset all filters
    selectedCreators.forEach(onCreatorToggle);
    selectedChapters.forEach(onChapterToggle);
    selectedTypes.forEach(onTypeToggle);
  };

  return (
    <aside className="hidden lg:block w-[200px] flex-shrink-0">
      <div className="sticky top-28">
        {/* Filter Header */}
        <div className="flex items-center justify-between mb-4">
          <p className="font-bold text-black text-sm">Filter</p>
          <button
            onClick={handleReset}
            className="text-brand text-sm font-bold cursor-pointer hover:underline"
          >
            Reset
          </button>
        </div>

        {/* Creator Filter */}
        <FilterCheckboxGroup
          title="Creator"
          items={creators}
          selected={selectedCreators}
          onToggle={onCreatorToggle}
        />

        {/* Chapter Filter */}
        <FilterCheckboxGroup
          title="Chapter"
          items={chapters}
          selected={selectedChapters}
          onToggle={onChapterToggle}
        />

        {/* Type Filter */}
        <FilterCheckboxGroup
          title="Type"
          items={types}
          selected={selectedTypes}
          onToggle={(item) => onTypeToggle(item as 'physical' | 'digital')}
        />
      </div>
    </aside>
  );
}
