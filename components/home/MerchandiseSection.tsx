import { MerchandiseCard } from '@/components/molecules';
import type { Merchandise } from '@/types/strapi';
import Image from 'next/image';
import Link from 'next/link';

type MerchandiseSectionProps = {
  title: string;
  description?: string;
  numberOfItems?: number;
  merchandise?: Merchandise[];
};

export function MerchandiseSection({
  title,
  numberOfItems,
  merchandise = [],
}: MerchandiseSectionProps) {
  return (
    <section className="px-4 sm:px-8 md:px-16 lg:px-20 py-8 sm:py-12 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-row items-center justify-between w-full mb-2 gap-2 sm:gap-0">
        <h1 className="font-dela-gothic-one text-2xl text-black text-left lg:text-center sm:text-left">
          {title || 'Merchandise'}
        </h1>
        <Link
          href="/merchandise"
          className="font-bold text-sm w-24 text-muted-light hover:text-brand transition-colors"
        >
          View All
        </Link>
      </div>

      {/* Divider */}
      <Image
        src="/assets/global/line_dash.svg"
        className="my-4 w-full max-w-full mx-auto sm:mx-0"
        alt="Divider"
        width={300}
        height={2}
        loading="lazy"
        quality={80}
        style={{ height: 'auto' }}
      />

      {/* Merchandise Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 md:gap-4 gap-4 mt-8">
        {merchandise.length > 0
          ? merchandise
              .slice(0, numberOfItems || 4)
              .map((item, index) => (
                <MerchandiseCard
                  key={item.documentId}
                  merchandise={item}
                  priority={index < 4}
                />
              ))
          : Array.from({ length: numberOfItems || 4 }).map((_, i) => (
              <MerchandiseCard key={i} priority={i < 4} />
            ))}
      </div>
    </section>
  );
}
