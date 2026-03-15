/**
 * Profile Page
 *
 * Displays the authenticated user's profile with two tabs:
 * - Collection: merchandise wishlist & owned inventory
 * - Quest: bookmarked quests & mission tracking
 *
 * All section-level UI is delegated to components in @/components/profile.
 */
'use client';

import { useState } from 'react';
import { Footer } from '@/components';
import {
  ProfileHeader,
  ProfileTabNavigation,
  CollectionTab,
  QuestTab,
} from '@/components/profile';
import type { ProfileTab } from '@/components/profile';

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<ProfileTab>('koleksi');

  return (
    <div className="bg-white font-sans min-h-screen">
      {/* Navbar spacer */}
      <div className="h-20" />

      <ProfileHeader />

      <ProfileTabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Tab content */}
      <section className="px-4 sm:px-8 lg:px-20 py-6 max-w-7xl mx-auto">
        {activeTab === 'koleksi' && <CollectionTab />}
        {activeTab === 'misi' && <QuestTab />}
      </section>

      <Footer />
    </div>
  );
}
