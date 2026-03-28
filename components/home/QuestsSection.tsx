import Image from 'next/image';
import Link from 'next/link';
import { QuestCard } from '@/components/molecules';
import type { Quest } from '@/types/strapi';

interface QuestsSectionProps {
  quests?: Quest[];
}

export function QuestsSection({ quests = [] }: QuestsSectionProps) {
  return (
    <section className="max-w-7xl mx-auto flex flex-col items-center justify-center gap-4 px-4 py-8 md:py-12 lg:py-16">
      {/* Header row with title + View All */}
      <div className="flex items-end justify-between w-full">
        <h1 className="font-dela-gothic-one text-2xl md:text-3xl lg:text-4xl text-black text-center flex-1">
          Misi Terbaru
        </h1>
        <Link
          href="/creators"
          className="font-bold text-sm text-muted-light hover:text-brand transition-colors shrink-0"
        >
          View All
        </Link>
      </div>

      <h4 className="text-muted text-sm md:text-base lg:text-lg text-center max-w-125">
        Selesaikan misi dan dapatkan koin Creator
      </h4>
      <Image
        src="/assets/global/line_dash.svg"
        className="my-0.5 w-full max-w-96"
        alt="Divider"
        width={300}
        height={1}
        loading="lazy"
        quality={80}
        style={{ height: 'auto' }}
      />

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-4 w-full max-w-300">
        {quests.slice(0, 4).map((quest, index) => (
          <QuestCard key={index} {...quest} />
        ))}
      </div>
    </section>
  );
}
