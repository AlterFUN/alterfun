import { auth } from '@/server/auth';
import {
  getCoinBalancesByUser,
  getOrderItemsByUser,
  getBookmarksByUser,
  getQuestSubmissionsByUser,
  getRegisteredUserByEmail,
} from '@/lib/strapi';
import ProfileClient from './ProfileClient';

/**
 * Profile page (Server Component) — fetches user-specific data from Strapi
 * based on the authenticated session, then delegates rendering to the
 * client-side ProfileClient wrapper.
 */
export default async function ProfilePage() {
  const session = await auth();

  // If not authenticated, render with empty data (UI will show defaults)
  if (!session?.user?.email) {
    return <ProfileClient />;
  }

  const { email, wallet_address } = session.user;
  const userName = session.user.name || email?.split('@')[0] || 'User';

  // Find the registered user's documentId for Strapi queries
  const usersRes = await getRegisteredUserByEmail(email);
  const registeredUser = usersRes.data?.[0];
  const userDocId = registeredUser?.documentId;

  // Fetch user-specific data in parallel (only if we have a documentId)
  const [coinBalancesRes, orderItemsRes, bookmarksRes, submissionsRes] =
    userDocId
      ? await Promise.all([
          getCoinBalancesByUser(userDocId),
          getOrderItemsByUser(userDocId),
          getBookmarksByUser(userDocId),
          getQuestSubmissionsByUser(userDocId),
        ])
      : [
          { data: [], meta: {} },
          { data: [], meta: {} },
          { data: [], meta: {} },
          { data: [], meta: {} },
        ];

  return (
    <ProfileClient
      userName={userName}
      email={email}
      walletAddress={wallet_address}
      coinBalances={coinBalancesRes.data}
      orderItems={orderItemsRes.data}
      bookmarkedQuests={bookmarksRes.data}
      questSubmissions={submissionsRes.data}
    />
  );
}
