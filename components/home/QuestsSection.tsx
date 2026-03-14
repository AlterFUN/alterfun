import Image from 'next/image';
import { shimmerBlur } from '@/utils/image';
import { QuestCard } from '@/components/molecules';

export function QuestsSection() {
  return (
    <section className="min-h-screen w-full flex flex-col items-center justify-center gap-4 px-4 py-8 md:py-12 lg:py-16">
      <h1 className="font-dela-gothic-one text-2xl sm:text-[18px] md:text-[20px] text-black text-center">
        Misi Terbaru
      </h1>

      <h4 className="text-muted text-base md:text-lg text-center max-w-125">
        Selesaikan misi dan dapatkan koin Creator
      </h4>
      <Image
        src="/assets/global/line_dash.svg"
        className="my-0.5 h-0.5 w-full max-w-96"
        alt="Divider"
        width={300}
        height={1}
        loading="lazy"
        quality={80}
        placeholder="blur"
        blurDataURL={shimmerBlur}
      />

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 md:gap-4 w-full max-w-300">
        <QuestCard id="1" />
        <QuestCard id="2" />
        <QuestCard id="3" />
        <QuestCard id="4" />
      </div>
    </section>
  );
}
