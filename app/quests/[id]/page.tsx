import { Footer, ParticipateModal } from '@/components';
import {
  QuestBanner,
  QuestDetailContent,
  QuestSidebar,
  QuestStickyBar,
  SuccessToast,
} from '@/components/quests';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { getQuestById, getQuests } from '@/lib/strapi';
import type { Quest } from '@/types/strapi';
import QuestDetailClient from './QuestDetailClient';

interface QuestDetailPageProps {
  params: Promise<{ id: string }>;
}

/**
 * Quest detail page — async server component that fetches quest data from Strapi.
 * Passes quest and related quests to QuestDetailClient wrapper which manages
 * interactive state (bookmarked, participateOpen, submitted, showToast).
 */
export default async function QuestDetail({
  params,
}: QuestDetailPageProps) {
  const { id } = await params;

  // Fetch quest by documentId
  const questResponse = await getQuestById(id);
  const quest = questResponse.data;

  // Fetch related quests (all quests for now; could be filtered by chapter/creator)
  const relatedQuestsResponse = await getQuests();
  const relatedQuests = (relatedQuestsResponse.data || []).slice(0, 3);

  return (
    <QuestDetailClient
      quest={quest}
      relatedQuests={relatedQuests}
    />
  );
}
