'use client';
import Image from 'next/image';
import { Footer } from '@/components';
import { useState } from 'react';
import Link from 'next/link';
import { talents } from '@/data/dummy';
import { shimmerBlur, darkBlur } from '@/utils/image';

export default function Creators() {
  const [selectedTalent, setSelectedTalent] = useState(0);

  return (
    <div className="bg-zinc-50 font-sans">
      {/* Full-page hero — everything fits in one viewport */}
      <section
        className="relative w-full h-screen overflow-hidden flex flex-col"
        style={{
          backgroundImage: 'url(/images/creators/background.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="bg-black h-screen w-full absolute" />

        {/* Character — centered on mobile, right on desktop */}
        <div className="absolute left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-[10%] bottom-[22%] md:bottom-[18%] z-10 pointer-events-none">
          <Image
            src="/images/talent.svg"
            alt="Creator Character"
            width={400}
            height={500}
            className="w-45 sm:w-60 md:w-75 lg:w-87.5 h-auto drop-shadow-2xl"
            priority
            quality={80}
            placeholder="blur"
            blurDataURL={shimmerBlur}
          />
        </div>

        {/* Creator Info — centered on mobile, left on desktop */}
        <div className="flex flex-1 items-end px-4 pb-45 sm:px-8 md:items-center md:px-12 z-10">
          <div className="max-w-md flex flex-col gap-3 items-center md:items-start text-center md:text-left w-full">
            <h1 className="font-dela-gothic-one text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white drop-shadow-lg">
              Wanaloka
            </h1>
            <p className="text-white/80 text-xs sm:text-sm md:text-base leading-relaxed drop-shadow-md">
              IP berbasis Role-Playing Game pertama di Indonesia. Ada
              petualangan, tarung, teka-teki, dan lucu-lucuan!
            </p>

            {/* Detail Talent Button using ButtonFrame.svg */}
            <Link
              href="/creators/1"
              className="relative w-55 h-10 cursor-pointer group mt-1"
            >
              <Image
                src="/images/creators/ButtonFrame.svg"
                alt=""
                fill
                className="object-contain transition-transform duration-200 group-hover:scale-105"
                quality={80}
                loading="lazy"
                placeholder="blur"
                blurDataURL={shimmerBlur}
              />
              <span className="absolute inset-0 flex items-center justify-center font-bold text-sm text-brand-light z-10">
                Lihat Detail
              </span>
            </Link>
          </div>
        </div>

        {/* Talent Carousel — at the very bottom */}
        <div className="relative z-20 w-full">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 md:px-12 pb-4">
            <div className="flex items-end gap-4 sm:gap-6 overflow-x-auto pb-2 scrollbar-hide">
              {talents.map((talent, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedTalent(index)}
                  className={`flex flex-col items-center gap-1.5 cursor-pointer shrink-0 transition-all duration-300 ease-out ${
                    selectedTalent === index
                      ? 'scale-105 opacity-100 -translate-y-3'
                      : 'opacity-70 hover:opacity-100 hover:-translate-y-3 hover:scale-105'
                  }`}
                >
                  {/* Talent Card using Element.svg as frame */}
                  <div
                    className={`relative w-15 h-20.5 sm:w-17.5 sm:h-24 md:w-20.25 md:h-27.75 transition-all duration-300 ease-out ${
                      selectedTalent === index
                        ? 'drop-shadow-[0_0_12px_rgba(132,77,255,0.5)]'
                        : 'hover:drop-shadow-[0_0_10px_rgba(132,77,255,0.4)]'
                    }`}
                  >
                    <Image
                      src="/images/creators/Element.svg"
                      alt=""
                      fill
                      className="object-contain z-10"
                      quality={80}
                      loading="lazy"
                      placeholder="blur"
                      blurDataURL={shimmerBlur}
                    />
                    <div className="absolute inset-0.75 rounded-sm overflow-hidden sm:inset-1">
                      <Image
                        src="/images/example_talent.svg"
                        alt={talent.name}
                        fill
                        className="object-cover"
                        quality={80}
                        loading="lazy"
                        placeholder="blur"
                        blurDataURL={shimmerBlur}
                      />
                    </div>
                  </div>

                  {/* Name */}
                  <p
                    className={`text-[10px] sm:text-[11px] md:text-[12px] text-center whitespace-pre-line leading-tight transition-colors duration-300 ${
                      selectedTalent === index
                        ? 'text-white font-bold'
                        : 'text-white/60'
                    }`}
                  >
                    {talent.name}
                  </p>
                </div>
              ))}

              {/* Navigation arrows */}
              <div className="flex items-center gap-2 shrink-0 self-center pb-4">
                <div className="w-8 h-8 rounded-full bg-brand/80 flex items-center justify-center cursor-pointer hover:bg-brand transition-colors">
                  <span className="text-white font-bold text-sm">‹</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-brand/80 flex items-center justify-center cursor-pointer hover:bg-brand transition-colors">
                  <span className="text-white font-bold text-sm">›</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
