'use client';
import { DetailTalentCard, Footer } from '@/components';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

export default function Creators() {
  const [selectedTalent, setSelectedTalent] = useState(2);
  const [isCharacterLeaving, setIsCharacterLeaving] = useState(false);
  const [isCharacterEntering, setIsCharacterEntering] = useState(false);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const enterTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dataDummy = [
    { id: 1, name: 'Wanaloka' },
    { id: 5, name: 'Ryuumei Nymphaea' },
    { id: 6, name: 'Charlie Brown' },
    { id: 7, name: 'Diana Prince' },
    { id: 8, name: 'Ethan Hunt' },
    { id: 9, name: 'Fiona Gallagher' },
    { id: 10, name: 'George Martin' },
  ];

  useEffect(() => {
    return () => {
      if (exitTimerRef.current) {
        clearTimeout(exitTimerRef.current);
      }
      if (enterTimerRef.current) {
        clearTimeout(enterTimerRef.current);
      }
    };
  }, []);

  const handleTalentClick = (id: number) => {
    if (id === selectedTalent) {
      return;
    }

    if (exitTimerRef.current) {
      clearTimeout(exitTimerRef.current);
    }
    if (enterTimerRef.current) {
      clearTimeout(enterTimerRef.current);
    }

    setIsCharacterEntering(false);
    setIsCharacterLeaving(true);

    exitTimerRef.current = setTimeout(() => {
      setSelectedTalent(id);
      setIsCharacterLeaving(false);
      setIsCharacterEntering(true);

      enterTimerRef.current = setTimeout(() => {
        setIsCharacterEntering(false);
      }, 320);
    }, 180);
  };

  return (
    <div
      className="bg-zinc-50 font-sans w-full relative p-0"
      style={{
        backgroundImage: 'url(/assets/creators/background_creator.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="bg-black/40 h-full w-full absolute" />
      {/* Full-page hero — everything fits in one viewport */}
      <section className="relative pt-28">
        {/* Content — centered on mobile, split on desktop */}

        <div className="flex flex-col-reverse  lg:flex-row  max-w-4xl mx-auto transition-all duration-300">
          {/* Creator Info — centered on mobile, left on desktop */}
          <div className="flex flex-1 items-end px-4 sm:px-8 md:items-center md:px-12 z-10">
            <div className="max-w-md flex flex-col gap-3 items-center md:items-start text-center md:text-left w-full">
              <h1 className="font-dela-gothic-one text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white drop-shadow-lg">
                {dataDummy.find((talent) => talent.id === selectedTalent)
                  ?.name || 'Choose Talent'}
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
                  alt="creator"
                  fill
                  className="object-contain transition-transform duration-200 group-hover:scale-105"
                  loading="lazy"
                />
                <span className="absolute inset-0 flex items-center justify-center font-bold text-sm text-brand-light z-10">
                  Lihat Detail
                </span>
              </Link>
            </div>
          </div>

          {/* Character — centered on mobile, right on desktop */}
          <div className="flex justify-center items-center">
            <Image
              src="/images/talent.svg"
              alt="Creator Character"
              width={400}
              height={500}
              className={`w-60 sm:w-60 md:w-75 lg:w-87.5 h-auto drop-shadow-2xl transition-all duration-200 ease-out ${
                isCharacterLeaving
                  ? 'opacity-0 scale-95'
                  : 'opacity-100 scale-100'
              } ${isCharacterEntering ? 'character-enter-right' : ''}`}
              priority
              quality={80}
            />
          </div>
        </div>

        {/* Talent Carousel — at the very bottom */}
        <div className="relative w-full bg-black/40 mt-4 pb-12">
          <div className="flex items-center justify-center gap-x-2 overflow-x-scroll overflow-hidden scroll-smooth pl-96 md:pl-0">
            {dataDummy.map((talent) => (
              <DetailTalentCard
                key={talent.id}
                isActive={selectedTalent === talent.id}
                onClick={() => handleTalentClick(talent.id)}
                name={talent.name}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
