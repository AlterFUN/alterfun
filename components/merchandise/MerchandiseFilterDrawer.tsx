'use client';

/**
 * Mobile slide-in drawer with filter checkboxes. Rendered as a fixed
 * overlay that appears from the left side of the screen.
 */

interface MerchandiseFilterDrawerProps {
  open: boolean;
  onClose: () => void;
  creators: string[];
  chapters: string[];
  types: string[];
}

function FilterCheckboxGroup({ title, items }: { title: string; items: string[] }) {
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

export function MerchandiseFilterDrawer({
  open,
  onClose,
  creators,
  chapters,
  types,
}: MerchandiseFilterDrawerProps) {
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
        <button className="text-brand text-sm font-bold cursor-pointer hover:underline mb-4">
          Reset
        </button>

        <FilterCheckboxGroup title="Creator" items={creators} />
        <FilterCheckboxGroup title="Chapter" items={chapters} />
        <FilterCheckboxGroup title="Type" items={types} />
      </div>
    </div>
  );
}
