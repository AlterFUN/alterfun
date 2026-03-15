/**
 * ProfileTabNavigation Component
 *
 * Tab switcher between "Collection" and "Quest" views on the profile page.
 * Highlights the active tab with a brand-colored bottom border.
 *
 * @param activeTab   - The currently selected tab ('koleksi' | 'misi')
 * @param onTabChange - Callback when a tab is clicked
 */
'use client';

import { LayoutGrid, Monitor } from 'lucide-react';

export type ProfileTab = 'koleksi' | 'misi';

interface ProfileTabNavigationProps {
  activeTab: ProfileTab;
  onTabChange: (tab: ProfileTab) => void;
}

export default function ProfileTabNavigation({
  activeTab,
  onTabChange,
}: ProfileTabNavigationProps) {
  const tabs: { key: ProfileTab; label: string; icon: typeof LayoutGrid }[] = [
    { key: 'koleksi', label: 'Collection', icon: LayoutGrid },
    { key: 'misi', label: 'Quest', icon: Monitor },
  ];

  return (
    <div className="border-b border-gray-100 px-4 sm:px-8 lg:px-20 max-w-7xl mx-auto">
      <div className="flex gap-0">
        {tabs.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => onTabChange(key)}
            className={`flex items-center gap-2 px-6 py-3 text-sm font-bold transition-all cursor-pointer border-b-2 ${
              activeTab === key
                ? 'border-brand text-brand'
                : 'border-transparent text-muted-light hover:text-muted'
            }`}
          >
            <Icon size={16} />
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
