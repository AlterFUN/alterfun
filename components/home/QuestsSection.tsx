import Image from 'next/image';
import { QuestCard } from '@/components/molecules';
import type { Quest } from '@/types/strapi';

interface QuestsSectionProps {
  quests?: Quest[];
}

export function QuestsSection({ quests = [] }: QuestsSectionProps) {
  return (
    <section className="max-w-7xl mx-auto flex flex-col items-center justify-center gap-4 px-4 py-8 md:py-12 lg:py-16">
      <h1 className="font-dela-gothic-one text-2xl md:text-3xl lg:text-4xl text-black text-center">
        Misi Terbaru
      </h1>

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
        {quests.length > 0
          ? quests.map((quest) => (
              <QuestCard key={quest.documentId} quest={quest} />
            ))
          : Array.from({ length: 4 }).map((_, i) => (
              <QuestCard key={i} />
            ))}
      </div>
    </section>
  );
}
