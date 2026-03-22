'use client';
import { Footer } from '@/components';
import {
  ProfileHeader,
  ProfileTabNavigation,
  CollectionTab,
  QuestTab,
} from '@/components/profile';
import { useState } from 'react';
import type {
  CoinBalance,
  Merchandise,
  OrderItem,
  Bookmark,
  QuestSubmission,
} from '@/types/strapi';

type Tab = 'koleksi' | 'misi';

interface ProfileClientProps {
  userName?: string;
  email?: string;
  walletAddress?: string;
  coinBalances?: CoinBalance[];
  wishlistMerchandise?: Merchandise[];
  orderItems?: OrderItem[];
  bookmarkedQuests?: Bookmark[];
  questSubmissions?: QuestSubmission[];
}

/**
 * Client-side profile wrapper managing tab state.
 * Receives all data from the server component parent.
 */
export default function ProfileClient({
  userName,
  email,
  walletAddress,
  coinBalances = [],
  wishlistMerchandise = [],
  orderItems = [],
  bookmarkedQuests = [],
  questSubmissions = [],
}: ProfileClientProps) {
  const [activeTab, setActiveTab] = useState<Tab>('koleksi');

  return (
    <div className="bg-white font-sans min-h-screen">
      {/* Navbar spacer */}
      <div className="h-20" />

      <ProfileHeader
        userName={userName}
        email={email}
        walletAddress={walletAddress}
        coinBalances={coinBalances}
      />
      <ProfileTabNavigation activeTab={activeTab} onTabChange={setActiveTab} />

      <section className="px-4 sm:px-8 lg:px-20 py-6 max-w-7xl mx-auto">
        {activeTab === 'koleksi' && (
          <CollectionTab
            wishlistMerchandise={wishlistMerchandise}
            orderItems={orderItems}
          />
        )}
        {activeTab === 'misi' && (
          <QuestTab
            bookmarkedQuests={bookmarkedQuests}
            questSubmissions={questSubmissions}
          />
        )}
      </section>

      <Footer />
    </div>
  );
}
