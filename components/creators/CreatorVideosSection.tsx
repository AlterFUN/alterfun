'use client';

import { creatorVideos } from '@/data/dummy';
import Image from 'next/image';

export default function CreatorVideosSection() {
  const videos = creatorVideos;

  return (
    <section className="relative px-4 sm:px-8 md:px-12 py-8">
      <div className="max-w-7xl mx-auto relative">
        <h2 className="font-dela-gothic-one text-lg sm:text-xl text-white mb-6">
          Creator Video
        </h2>

        <p className="text-white text-sm font-bold mb-3">Special Content</p>

        <div className="flex gap-4 overflow-x-auto pb-2 mb-8 [&::-webkit-scrollbar]:hidden [scrollbar-width:none] md:flex-wrap md:overflow-visible md:pb-0">
          {videos.slice(0, 4).map((video, i) => (
            <div
              key={`special-${i}`}
              className="group flex gap-3 cursor-pointer shrink-0 w-68 md:w-[calc(25%-0.75rem)] md:flex-col"
            >
              <div className="relative w-35 md:w-full aspect-video rounded-lg overflow-hidden bg-gray-100 shrink-0">
                <Image
                  src="/assets/creators/thumbnail_live.png"
                  alt={video.title}
                  fill
                  loading="lazy"
                  quality={80}
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex-1 min-w-0 py-0.5">
                <p className="text-white font-bold text-xs line-clamp-2 mb-1">
                  {video.title}
                </p>
                <p className="text-muted-light text-[11px]">
                  {video.views} · {video.age}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-white text-sm font-bold mb-3">Recent Videos</p>

        <div className="flex gap-4 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden [scrollbar-width:none] md:flex-wrap md:overflow-visible md:pb-0">
          {videos.slice(4).map((video, i) => (
            <div
              key={`recent-${i}`}
              className="group flex gap-3 cursor-pointer shrink-0 w-68 md:w-[calc(25%-0.75rem)] md:flex-col"
            >
              <div className="relative w-35 md:w-full aspect-video rounded-lg overflow-hidden bg-gray-100 shrink-0">
                <Image
                  src="/assets/creators/thumbnail_live.png"
                  alt={video.title}
                  fill
                  loading="lazy"
                  quality={80}
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="flex-1 min-w-0 py-0.5">
                <p className="text-white font-bold text-xs line-clamp-2 mb-1">
                  {video.title}
                </p>
                <p className="text-muted-light text-[11px]">
                  {video.views} · {video.age}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
