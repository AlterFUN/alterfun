import { Footer } from '@/components';
import {
  getMerchandise,
  getCreators,
  getChapters,
  getCategories,
} from '@/lib/strapi';
import { sortOptions } from '@/data/dummy';
import { MerchandiseListingClient } from '@/components/merchandise/MerchandiseListingClient';

/**
 * Merchandise listing page — server component that fetches initial data
 * from Strapi and passes to client component for interactive filtering,
 * sorting, and pagination.
 */
export default async function Merchandise() {
  // Fetch all merchandise and filter options from Strapi
  const [merchandiseRes, creatorsRes, chaptersRes, categoriesRes] = await Promise.all(
    [
      getMerchandise(),
      getCreators(),
      getChapters(),
      getCategories(),
    ]
  );

  const merchandise = merchandiseRes.data || [];

  // Extract unique creator names from merchandise
  const creatorNames = Array.from(
    new Set(
      merchandise
        .filter((item) => item.creator?.name)
        .map((item) => item.creator!.name)
    )
  ).sort();

  // Extract unique chapter titles from merchandise
  const chapterTitles = Array.from(
    new Set(
      merchandise
        .filter((item) => item.chapter?.title)
        .map((item) => item.chapter!.title)
    )
  ).sort();

  // Extract unique types from merchandise
  const types = Array.from(
    new Set(merchandise.map((item) => item.type))
  ).filter(Boolean) as ('physical' | 'digital')[];

  return (
    <div className="bg-white font-sans min-h-screen">
      {/* Spacer for fixed navbar */}
      <div className="h-24" />

      {/* Page Title */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 pt-6 pb-4">
        <h1 className="font-dela-gothic-one text-xl sm:text-2xl md:text-3xl text-black">
          Merchandise
        </h1>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 pb-12 flex gap-8">
        {/* Client component handles all interactive state */}
        <MerchandiseListingClient
          merchandise={merchandise}
          creators={creatorNames}
          chapters={chapterTitles}
          types={types}
          sortOptions={sortOptions}
        />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
