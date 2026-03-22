import {
  CreatorChapterSection,
  CreatorHeroSection,
  CreatorInfoModal,
  CreatorVideosSection,
  Footer,
} from '@/components';
import {
  getCreatorById,
  getChaptersByCreator,
  getVideosByCreator,
  getQuests,
  getMerchandise,
} from '@/lib/strapi';
import CreatorProfileClient from './CreatorProfileClient';

interface CreatorProfilePageProps {
  params: Promise<{ id: string }>;
}

export default async function CreatorProfile({
  params,
}: CreatorProfilePageProps) {
  const { id } = await params;

  // Fetch creator and related data
  const [creatorData, chaptersData, videosData, questsData, merchandiseData] =
    await Promise.all([
      getCreatorById(id),
      getChaptersByCreator(id),
      getVideosByCreator(id),
      getQuests(),
      getMerchandise(),
    ]);

  const creator = creatorData.data;
  const chapters = chaptersData.data || [];
  const videos = videosData.data || [];
  const quests = questsData.data || [];
  const merchandise = merchandiseData.data || [];

  return (
    <div
      className="bg-white font-sans w-full relative p-0"
      style={{
        backgroundImage: 'url(/assets/creators/background_creator.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="bg-black/50 h-full w-full absolute px-4" />

      <CreatorProfileClient
        creator={creator}
        chapters={chapters}
        videos={videos}
        quests={quests}
        merchandise={merchandise}
      />
    </div>
  );
}
