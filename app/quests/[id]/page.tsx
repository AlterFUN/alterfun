import {
  getQuestById,
  getQuests,
  getRegisteredUserByEmail,
  getBookmarksByUser,
  getQuestSubmissionCountByQuest,
  getQuestSubmissionsByUser,
} from '@/lib/strapi';
import { auth } from '@/server/auth';
import QuestDetailClient from './QuestDetailClient';

interface QuestDetailPageProps {
  params: Promise<{ id: string }>;
}

/**
 * Quest detail page — server component that fetches quest data + user auth state.
 * Passes quest, related quests, userDocumentId, initial bookmark state, and
 * whether user already submitted this quest to QuestDetailClient.
 */
export default async function QuestDetail({ params }: QuestDetailPageProps) {
  const { id } = await params;

  // Fetch quest + session in parallel
  const [session, questResponse, relatedQuestsResponse, questSubmissionCount] =
    await Promise.all([
    auth(),
    getQuestById(id),
    getQuests(),
    getQuestSubmissionCountByQuest(id),
  ]);

  const quest = questResponse.data;
  const relatedQuests = (relatedQuestsResponse.data || [])
    .filter((q) => q.documentId !== id)
    .slice(0, 3);

  // ── User-specific state ─────────────────────────────────────────────────
  let userDocumentId: string | null = null;
  let userEmail: string | null = null;
  let initialBookmarked = false;
  let initialSubmitted = false;

  if (session?.user?.email) {
    userEmail = session.user.email;
    const usersRes = await getRegisteredUserByEmail(userEmail);
    const registeredUser = usersRes.data?.[0];
    userDocumentId = registeredUser?.documentId ?? null;

    if (userDocumentId) {
      // Check bookmarks and submissions in parallel
      const [bookmarksRes, submissionsRes] = await Promise.all([
        getBookmarksByUser(userDocumentId),
        getQuestSubmissionsByUser(userDocumentId),
      ]);

      initialBookmarked = (bookmarksRes.data || []).some(
        (b) => b.quest?.documentId === id,
      );

      initialSubmitted = (submissionsRes.data || []).some(
        (s) => s.quest?.documentId === id,
      );
    }
  }

  // console.log(
  //   { questResponse, relatedQuestsResponse },
  //   '<<< quest and related quests data',
  // ); // Debug log to check fetched data

  return (
    <QuestDetailClient
      quest={quest}
      relatedQuests={relatedQuests}
      questSubmissionCount={questSubmissionCount}
      userDocumentId={userDocumentId}
      userEmail={userEmail}
      initialBookmarked={initialBookmarked}
      initialSubmitted={initialSubmitted}
    />
  );
}
