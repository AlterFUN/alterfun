'use client';
import { Footer } from '@/components';
import {
  ProfileHeader,
  ProfileTabNavigation,
  CollectionTab,
  QuestTab,
} from '@/components/profile';
import { useState } from 'react';

type Tab = 'koleksi' | 'misi';

/**
 * Profile page — displays user info, coin balances, and tabbed content
 * for merchandise collection and quest missions. Tab state is managed
 * here; each tab manages its own search/sort/pagination internally.
 */
export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<Tab>('koleksi');

  return (
    <div className="bg-white font-sans min-h-screen">
      {/* Navbar spacer */}
      <div className="h-20" />

      <ProfileHeader />
      <ProfileTabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

      <section className="px-4 sm:px-8 lg:px-20 py-6 max-w-7xl mx-auto">
        {activeTab === 'koleksi' && <CollectionTab />}
        {activeTab === 'misi' && <QuestTab />}
      </section>

      <Footer />
    </div>
  );
}
