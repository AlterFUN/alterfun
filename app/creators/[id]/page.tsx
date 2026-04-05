import {
  getCreatorById,
  getCharactersByCreator,
  getMerchandiseByCreator,
  getVideosByCreator,
} from '@/lib/strapi';
import CreatorProfileClient from './CreatorProfileClient';

interface CreatorProfilePageProps {
  params: Promise<{ id: string }>;
}

export default async function CreatorProfile({
  params,
}: CreatorProfilePageProps) {
  const { id } = await params;

  // Fetch creator (with chapters + quests populated) and related data
  const [creatorData, videosData, merchandiseData, charactersData] =
    await Promise.all([
      getCreatorById(id),
      getVideosByCreator(id),
      getMerchandiseByCreator(id),
      getCharactersByCreator(id),
    ]);

  const creator = creatorData.data;
  const chapters = creator?.chapters ?? [];
  const videos = videosData.data || [];
  const merchandise = merchandiseData.data || [];

  // Merge characters: prefer dedicated fetch (more reliable than nested populate)
  const characters = charactersData.data || [];
  if (creator && characters.length > 0) {
    creator.characters = characters;
  }

  // DEBUG: check characters data from Strapi
  // console.log(charactersData, '<<< characters data for creator');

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
        merchandise={merchandise}
      />
    </div>
  );
}
