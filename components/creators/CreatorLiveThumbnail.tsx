import Image from 'next/image';
import React from 'react';

export default function CreatorLiveThumbnail() {
  return (
    <div className="absolute top-6  right-4 md:right-8 z-20">
      <div className="bg-white rounded-xl overflow-hidden shadow-lg w-30 md:w-40">
        <div className="relative w-full h-17 md:h-20">
          <Image
            src="/assets/creators/thumbnail_live.png"
            alt="Live stream"
            fill
            loading="lazy"
            quality={80}
            className="object-cover"
          />
          <div className="absolute top-2 right-2 flex items-center gap-1">
            <span className="bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
              LIVE
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
