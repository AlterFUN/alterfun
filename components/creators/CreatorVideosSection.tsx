'use client';

import { getStrapiMediaUrl } from '@/lib/strapi';
import type { Video } from '@/types/strapi';
import Image from 'next/image';

interface CreatorVideosSectionProps {
  videos: Video[];
}

export default function CreatorVideosSection({ videos }: CreatorVideosSectionProps) {

  return (
    <section className="relative px-4 sm:px-8 md:px-12 py-8">
      <div className="max-w-7xl mx-auto relative">
        <h2 className="font-dela-gothic-one text-lg sm:text-xl text-white mb-6">
          Creator Video
        </h2>

        <Image
          src={'/images/divider.svg'}
          alt="Divider"
          width={4200}
          height={10}
          className="inset-x-0  mb-6 h-2.5 w-full object-cover opacity-80"
        />

        {videos.length > 0 && (
          <>
            <p className="text-white text-sm font-bold mb-3">Special Content</p>

            <div className="flex flex-col gap-4 mb-8 md:flex-row md:flex-wrap">
              {videos.slice(0, 4).map((video, i) => (
                <div
                  key={`special-${i}`}
                  className="group flex gap-3 cursor-pointer md:w-[calc(25%-0.75rem)] md:flex-col"
                >
                  <div className="relative w-32 md:w-full aspect-video rounded-lg overflow-hidden bg-gray-100 shrink-0">
                    <Image
                      src={
                        video.thumbnail
                          ? getStrapiMediaUrl(video.thumbnail)
                          : '/assets/creators/thumbnail_live.png'
                      }
                      alt={video.title || 'Video'}
                      fill
                      loading="lazy"
                      quality={80}
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex-1 min-w-0 py-0.5">
                    <p className="text-white font-bold text-sm line-clamp-2 mb-1">
                      {video.title || 'Untitled'}
                    </p>
                    <p className="text-white/80 text-xs">
                      {video.youtube_url && 'YouTube Video'}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {videos.length > 4 && (
              <>
                <p className="text-white text-sm font-bold mb-3">Recent Videos</p>

                <div className="flex flex-col gap-4 md:flex-row md:flex-wrap">
                  {videos.slice(4).map((video, i) => (
                    <div
                      key={`recent-${i}`}
                      className="group flex gap-3 cursor-pointer md:w-[calc(25%-0.75rem)] md:flex-col"
                    >
                      <div className="relative w-32 md:w-full aspect-video rounded-lg overflow-hidden bg-gray-100 shrink-0">
                        <Image
                          src={
                            video.thumbnail
                              ? getStrapiMediaUrl(video.thumbnail)
                              : '/assets/creators/thumbnail_live.png'
                          }
                          alt={video.title || 'Video'}
                          fill
                          loading="lazy"
                          quality={80}
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="flex-1 min-w-0 py-0.5">
                        <p className="text-white font-bold text-sm line-clamp-2 mb-1">
                          {video.title || 'Untitled'}
                        </p>
                        <p className="text-white/80 text-xs">
                          {video.youtube_url && 'YouTube Video'}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </section>
  );
}
