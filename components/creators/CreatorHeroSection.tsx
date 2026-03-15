'use client';

import { talents } from '@/data/dummy';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import {
  FaArrowLeftLong,
  FaDiscord,
  FaInstagram,
  FaTwitch,
  FaXTwitter,
  FaYoutube,
} from 'react-icons/fa6';

const socialIcons = [
  { key: 'twitter', icon: FaXTwitter, label: 'X / Twitter' },
  { key: 'instagram', icon: FaInstagram, label: 'Instagram' },
  { key: 'youtube', icon: FaYoutube, label: 'YouTube' },
  { key: 'twitch', icon: FaTwitch, label: 'Twitch' },
  { key: 'discord', icon: FaDiscord, label: 'Discord' },
];

const characterOptions = [
  {
    id: 1,
    talentId: 1,
    avatarImage: '/images/example_quest_character.svg',
  },
  {
    id: 2,
    talentId: 5,
    avatarImage: '/images/example_quest_character.svg',
  },
  {
    id: 3,
    talentId: 6,
    avatarImage: '/images/example_quest_character.svg',
  },
];

type CreatorHeroSectionProps = {
  onNextClick: () => void;
};

export default function CreatorHeroSection({
  onNextClick,
}: CreatorHeroSectionProps) {
  const [selectedTalentId, setSelectedTalentId] = useState(1);
  const [isCharacterLeaving, setIsCharacterLeaving] = useState(false);
  const [isCharacterEntering, setIsCharacterEntering] = useState(false);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const enterTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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

  const handleCharacterClick = (talentId: number) => {
    if (talentId === selectedTalentId) {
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
      setSelectedTalentId(talentId);
      setIsCharacterLeaving(false);
      setIsCharacterEntering(true);

      enterTimerRef.current = setTimeout(() => {
        setIsCharacterEntering(false);
      }, 320);
    }, 180);
  };

  return (
    <section className="relative pt-28 min-h-screen mb-0 pb-0">
      <div className="relative max-w-7xl mx-auto">
        <Link
          href="/creators"
          className="relative flex gap-x-2 items-center ml-4 hover:skew-2 transition-all duration-300 md:hidden"
        >
          <FaArrowLeftLong className="h-5 w-5 text-white" />
          <p className="text-white text-sm font-medium">
            Back to Creators list
          </p>
        </Link>

        <div className="flex justify-center items-center max-w-4xl mx-auto transition-all duration-300 mt-14">
          <Image
            src="/images/talent.webp"
            alt="Creator Character"
            width={400}
            height={500}
            className={`w-80 sm:w-60 md:w-75 lg:w-87.5 h-auto drop-shadow-2xl transition-all duration-200 ease-out ${
              isCharacterLeaving
                ? 'opacity-0 scale-95'
                : 'opacity-100 scale-100'
            } ${isCharacterEntering ? 'character-enter-right' : ''}`}
            loading="lazy"
            sizes="(max-width: 640px) 320px, (max-width: 768px) 240px, (max-width: 1024px) 300px, 350px"
            quality={80}
          />
        </div>

        <div className="absolute top-1/3 md:top-2/5 right-4 md:right-8 z-20 flex flex-col bg-white/20 backdrop-blur-sm rounded-xl py-2 gap-y-2">
          {[
            { value: '5.7k', label: 'Subscriber' },
            { value: '214k', label: 'Views' },
            { value: '374', label: 'Contents' },
            { value: 'Morning', label: 'Active Time' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-lg py-1.5 md:px-4 md:py-2 text-center min-w-16 md:min-w-25"
            >
              <p className="font-bold text-white text-xs md:text-sm">
                {stat.value}
              </p>
              <p className="text-white/70 text-[9px] md:text-[10px]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="absolute left-4 md:left-6 top-1/3 z-20 flex flex-col items-center">
          {characterOptions.map((character) => {
            const isActive = selectedTalentId === character.talentId;

            return (
              <div key={character.id} className="relative mb-4 last:mb-0">
                <button
                  type="button"
                  onClick={() => handleCharacterClick(character.talentId)}
                  aria-pressed={isActive}
                  className={`w-10 h-10 md:w-11 md:h-11 rounded-full overflow-hidden bg-white cursor-pointer transition-all duration-200 shadow-lg border-2 ${
                    isActive
                      ? 'border-white scale-110 opacity-100'
                      : 'border-white/30 opacity-55 grayscale-40 hover:opacity-90 hover:grayscale-0 hover:border-white'
                  }`}
                >
                  <Image
                    src={character.avatarImage}
                    alt={`Character ${character.id}`}
                    width={44}
                    height={44}
                    loading="lazy"
                    quality={80}
                    className="object-cover w-full h-full"
                  />
                </button>
              </div>
            );
          })}
        </div>

        <div className="absolute top-1/6 right-4 md:right-8 z-20">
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
      </div>

      <div className="flex flex-1 flex-col justify-center items-center gap-y-5 py-4 px-4 sm:px-8 md:items-center md:px-12 z-10 bg-black/30 -mt-10">
        <div className="relative max-w-7xl mx-auto flex flex-col gap-y-4">
          <div className="">
            <h1 className="font-dela-gothic-one text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white drop-shadow-lg text-center">
              {talents.find((talent) => talent.id === selectedTalentId)?.name ||
                'Choose Talent'}
            </h1>
            <p className="text-white/80 max-w-md text-center text-xs sm:text-sm md:text-base leading-relaxed  mt-2">
              IP berbasis Role-Playing Game pertama di Indonesia. Ada
              petualangan, tarung, teka-teki, dan lucu-lucuan!
            </p>
          </div>

          <div className="flex items-center justify-center gap-3">
            {socialIcons.map(({ key, icon: Icon, label }) => (
              <div
                key={key}
                title={label}
                className="w-9 h-9 rounded-lg border border-white/30 flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors bg-zinc-100"
              >
                <Icon className="text-black text-sm" />
              </div>
            ))}
          </div>

          <button
            onClick={onNextClick}
            className="text-white text-sm cursor-pointer hover:scale-105 transition-transform duration-300 block mx-auto"
          >
            Selanjutnya
          </button>
        </div>
      </div>
    </section>
  );
}
