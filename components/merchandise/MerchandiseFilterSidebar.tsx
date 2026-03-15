/**
 * Desktop-only sticky sidebar with checkbox filters for Creator,
 * Chapter, and Type. Hidden on mobile viewports (lg:block).
 */

interface FilterCheckboxGroupProps {
  title: string;
  items: string[];
}

function FilterCheckboxGroup({ title, items }: FilterCheckboxGroupProps) {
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
  types: string[];
}

export function MerchandiseFilterSidebar({
  creators,
  chapters,
  types,
}: MerchandiseFilterSidebarProps) {
  return (
    <aside className="hidden lg:block w-[200px] flex-shrink-0">
      <div className="sticky top-28">
        {/* Filter Header */}
        <div className="flex items-center justify-between mb-4">
          <p className="font-bold text-black text-sm">Filter</p>
          <button className="text-brand text-sm font-bold cursor-pointer hover:underline">
            Reset
          </button>
        </div>

        {/* Creator Filter */}
        <FilterCheckboxGroup title="Creator" items={creators} />

        {/* Chapter Filter */}
        <FilterCheckboxGroup title="Chapter" items={chapters} />

        {/* Type Filter */}
        <FilterCheckboxGroup title="Type" items={types} />
      </div>
    </aside>
  );
}
