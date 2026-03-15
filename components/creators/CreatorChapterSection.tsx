'use client';

import { creatorChapters } from '@/data/dummy';
import { Clock } from 'lucide-react';
import CreatorFeaturedMerchandiseCard from './CreatorFeaturedMerchandiseCard';
import Image from 'next/image';
import { useState } from 'react';

export default function CreatorChapterSection() {
  const [selectedChapter, setSelectedChapter] = useState(0);
  const chapters = creatorChapters;

  return (
    <section className="relative pt-8 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="font-dela-gothic-one text-lg sm:text-xl text-white mb-4">
          Creator Chapter
        </h2>

        <div className="flex gap-4 mb-6 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
          {chapters.map((chapter, i) => (
            <button
              key={i}
              onClick={() => setSelectedChapter(i)}
              className={`whitespace-nowrap px-4 py-2 rounded-lg text-sm font-bold cursor-pointer transition-all ${
                selectedChapter === i
                  ? 'bg-white text-black'
                  : 'bg-white/20 backdrop-blur-xl text-white hover:bg-gray-200'
              }`}
            >
              {chapter}
            </button>
          ))}
        </div>

        <div className="bg-linear-to-r from-brand-dark to-[#4A1D96] rounded-2xl sm:p-6 flex flex-col md:flex-row gap-6">
          <div className="relative h-84 rounded-2xl ">
            <Image
              src={'/assets/creators/jirah.webp'}
              alt="Creator"
              width={800}
              height={500}
              loading="lazy"
              quality={80}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="rounded-xl h-full object-center object-cover"
            />
            <div className="h-full w-full rounded-xl bg-linear-to-b from-transparent via-black/20 to-black/70 absolute top-0" />
            <div className="absolute top-0 left-0 h-full flex flex-col justify-end p-4">
              <div className="flex items-center gap-2 mb-2 ">
                <div className="flex items-center gap-1 bg-danger-bg rounded px-2 py-1">
                  <Clock className="text-white fill-danger h-3 w-3" />
                  <span className="text-[10px] font-bold text-danger">
                    6D : 23H : 30M
                  </span>
                </div>
              </div>
              <h3 className="font-bold text-white text-lg mt-2">
                Chapter 0: Kargo Misterius
              </h3>
              <p className="text-white/90 text-sm mt-2 leading-relaxed">
                Kargo misterius mendarat! Wanaloka, hanya sedikit barang
                berharga dari dunia lain. Cepat, rebut dan tukarkan koinmu
                sebelum kehabisan!
              </p>
            </div>
          </div>

          <div className="md:w-1/2 hidden md:flex justify-center">
            <CreatorFeaturedMerchandiseCard />
          </div>
        </div>
      </div>
    </section>
  );
}
