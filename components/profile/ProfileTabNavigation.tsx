'use client';
import { LayoutGrid, Monitor } from 'lucide-react';

/**
 * Tab navigation bar for switching between Collection and Quest views.
 * Highlights the active tab with a brand-colored bottom border.
 */

interface ProfileTabNavigationProps {
  activeTab: 'koleksi' | 'misi';
  onTabChange: (tab: 'koleksi' | 'misi') => void;
}

export function ProfileTabNavigation({ activeTab, onTabChange }: ProfileTabNavigationProps) {
  return (
    <div className="border-b border-gray-100 px-4 sm:px-8 lg:px-20 max-w-7xl mx-auto">
      <div className="flex gap-0">
        <button
          onClick={() => onTabChange('koleksi')}
          className={`flex items-center gap-2 px-6 py-3 text-sm font-bold transition-all cursor-pointer border-b-2 ${
            activeTab === 'koleksi'
              ? 'border-brand text-brand'
              : 'border-transparent text-muted-light hover:text-muted'
          }`}
        >
          <LayoutGrid size={16} />
          Collection
        </button>
        <button
          onClick={() => onTabChange('misi')}
          className={`flex items-center gap-2 px-6 py-3 text-sm font-bold transition-all cursor-pointer border-b-2 ${
            activeTab === 'misi'
              ? 'border-brand text-brand'
              : 'border-transparent text-muted-light hover:text-muted'
          }`}
        >
          <Monitor size={16} />
          Quest
        </button>
      </div>
    </div>
  );
}
