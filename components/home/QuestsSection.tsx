import { QuestCard } from '@/components/molecules';
import type { Quest } from '@/types/strapi';
import Image from 'next/image';
import RenderIf from '../atoms/RenderIf';

interface QuestsSectionProps {
  quests?: Quest[];
}

export function QuestsSection({ quests = [] }: QuestsSectionProps) {
  return (
    <section className="max-w-7xl mx-auto flex flex-col items-center justify-center gap-4 px-4 py-8 md:py-12 lg:py-16">
      {/* Header row with title + View All */}
      <div className="flex flex-col items-center justify-between w-full gap-y-4">
        <h1 className="font-dela-gothic-one text-lg text-black text-center flex-1">
          Misi Terbaru
        </h1>
        <h4 className="text-muted text-base text-center max-w-125">
          Selesaikan misi dan dapatkan koin Creator
        </h4>
      </div>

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

      {/* Showing data when quest is available, otherwise show empty state */}
      <RenderIf condition={quests.length > 0}>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-4 w-full max-w-300">
          {quests.slice(0, 4).map((quest) => (
            <QuestCard key={quest.id} quest={quest} />
          ))}
        </div>
      </RenderIf>

      <RenderIf condition={quests.length === 0}>
        <div className="flex flex-col items-center gap-4">
          <p className="text-muted text-sm">Belum ada misi saat ini.</p>
        </div>
      </RenderIf>
    </section>
  );
}
