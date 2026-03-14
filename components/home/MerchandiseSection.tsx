import Image from 'next/image';
import { shimmerBlur } from '@/utils/image';
import Link from 'next/link';
import { MerchandiseCard } from '@/components/molecules';

export function MerchandiseSection() {
  return (
    <section className="px-4 sm:px-8 md:px-16 lg:px-20 py-8 sm:py-12 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-row items-end justify-between w-full mb-2 gap-2 sm:gap-0">
        <h1 className="font-dela-gothic-one text-2xl text-black text-center sm:text-left">
          Latest Merchandise
        </h1>
        <Link
          href="/merchandise"
          className="font-bold text-sm sm:text-[14px] text-muted-light hover:text-brand transition-colors"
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
        placeholder="blur"
        blurDataURL={shimmerBlur}
      />

      {/* Merchandise Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 md:gap-4 gap-10 mt-8">
        <MerchandiseCard id="1" />
        <MerchandiseCard id="2" />
        <MerchandiseCard id="3" />
        <MerchandiseCard id="4" />
      </div>
    </section>
  );
}
