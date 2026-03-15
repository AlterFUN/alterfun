'use client';
import { Footer, MerchandiseCard, QuestCard } from '@/components';
import { creatorChapters, creatorVideos, talents } from '@/data/dummy';
import { Clock } from 'lucide-react';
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

export default function CreatorProfile() {
  const [selectedTalentId, setSelectedTalentId] = useState(1);
  const [isCharacterLeaving, setIsCharacterLeaving] = useState(false);
  const [isCharacterEntering, setIsCharacterEntering] = useState(false);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const enterTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [selectedChapter, setSelectedChapter] = useState(0);
  const [, setInfoModalOpen] = useState(false);

  const chapters = creatorChapters;
  const videos = creatorVideos;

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
    <div
      className="bg-white font-sans w-full relative p-0"
      style={{
        backgroundImage: 'url(/assets/creators/background_creator.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="bg-black/50 h-full w-full absolute px-4" />

      {/* Full-page hero — everything fits in one viewport */}
      <section className="relative pt-28 min-h-screen mb-0 pb-0">
        {/* Link back to creators list */}
        <Link
          href="/creators"
          className="relative flex gap-x-2 items-center ml-4 hover:skew-2 transition-all duration-300"
        >
          <FaArrowLeftLong className="h-5 w-5 text-white" />
          <p className="text-white text-sm font-medium">
            Back to Creators list
          </p>
        </Link>

        {/* Content — centered on mobile, split on desktop */}
        <div className="flex justify-center items-center max-w-4xl mx-auto transition-all duration-300 mt-14">
          <Image
            src="/images/talent.svg"
            alt="Creator Character"
            width={400}
            height={500}
            className={`w-80 sm:w-60 md:w-75 lg:w-87.5 h-auto drop-shadow-2xl transition-all duration-200 ease-out ${
              isCharacterLeaving
                ? 'opacity-0 scale-95'
                : 'opacity-100 scale-100'
            } ${isCharacterEntering ? 'character-enter-right' : ''}`}
            priority
            quality={80}
          />
        </div>

        {/* Stats — right side */}
        <div className="absolute top-1/3 md:top-40 right-4 md:right-8 z-20 flex flex-col bg-white/20 backdrop-blur-sm rounded-xl py-2 gap-y-2">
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

        {/* Character avatars — left side with connecting line */}
        <div className="absolute left-4 md:left-6 top-1/3 z-20 flex flex-col items-center">
          {/* Vertical connecting line */}
          {/* <div className="absolute top-0 bottom-0 w-px bg-white/30" /> */}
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
                      ? 'border-white scale-110  opacity-100'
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

        {/* Live badge — with stream thumbnail */}
        <div className="absolute top-1/6 right-4  md:right-8 z-20">
          <div className="bg-white rounded-xl overflow-hidden shadow-lg w-30 md:w-40">
            {/* Stream thumbnail */}
            <div className="relative w-full h-17 md:h-20">
              <Image
                src="/assets/creators/thumbnail_live.png"
                alt="Live stream"
                fill
                loading="lazy"
                quality={80}
                className="object-cover"
              />
              {/* LIVE badge overlay */}
              <div className="absolute top-2 right-2 flex items-center gap-1">
                <span className="bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                  LIVE
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Creator Info & Social Media  */}
        <div className="flex flex-1 flex-col justify-center items-center gap-y-5 py-4 px-4 sm:px-8 md:items-center md:px-12 z-10 bg-black/30 -mt-10">
          <div className="max-w-md flex flex-col gap-3 items-center md:items-start text-center md:text-left w-full">
            <h1 className="font-dela-gothic-one text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white drop-shadow-lg">
              {talents.find((talent) => talent.id === selectedTalentId)?.name ||
                'Choose Talent'}
            </h1>
            <p className="text-white/80 text-xs sm:text-sm md:text-base leading-relaxed drop-shadow-md">
              IP berbasis Role-Playing Game pertama di Indonesia. Ada
              petualangan, tarung, teka-teki, dan lucu-lucuan!
            </p>
          </div>

          {/* Social icons */}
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

          {/* "Selanjutnya" link */}
          <button
            onClick={() => setInfoModalOpen(true)}
            className="text-white text-sm cursor-pointer hover:scale-105 transition-transform duration-300 block mx-auto"
          >
            Selanjutnya
          </button>
        </div>
      </section>

      <div className="bg-black/40 h-2 w-full -mt-4" />

      {/* Creator Chapter */}
      <section className="relative pt-8 pb-8">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-dela-gothic-one text-lg sm:text-xl text-white mb-4">
            Creator Chapter
          </h2>

          {/* Chapter Tabs */}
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

          {/* Chapter Content */}
          <div className="bg-linear-to-r from-brand-dark to-[#4A1D96] rounded-2xl sm:p-6 flex flex-col md:flex-row gap-6">
            {/* Chapter Info */}

            <div className="relative h-84 rounded-2xl ">
              <Image
                src={'/assets/creators/jirah.jpg'}
                alt="Creator"
                width={800}
                height={500}
                loading="lazy"
                quality={80}
                className="rounded-xl h-full object-center object-cover"
              />
              <div className="h-full w-full rounded-xl bg-linear-to-b from-transparent via-black/20 to-black/70 absolute top-0" />
              <div className="absolute top-0 left-0 h-full flex flex-col justify-end p-4">
                {/* Detail Chapter */}
                <div className="flex items-center gap-2 mb-2 ">
                  {/* Timer */}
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

            {/* Featured Merchandise — desktop */}
            <div className="md:w-1/2 hidden md:flex justify-center">
              <Link
                href="/merchandise/1"
                className="bg-white rounded-xl p-3 max-w-60 block hover:shadow-lg transition-shadow"
              >
                <p className="text-muted text-xs mb-2 font-bold">
                  Dapatkan merch spesial chapter ini!
                </p>
                <div className="flex gap-2">
                  <Image
                    src="/images/example_product.svg"
                    alt="Product"
                    width={60}
                    height={60}
                    loading="lazy"
                    quality={80}
                    className="rounded"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1 mb-1">
                      <span className="bg-info-bg text-info text-[9px] font-bold px-1 py-0.5 rounded">
                        Physical
                      </span>
                      <span className="bg-danger-bg text-danger text-[9px] font-bold px-1 py-0.5 rounded">
                        Hot
                      </span>
                      <span className="bg-warning-bg text-warning text-[9px] font-bold px-1 py-0.5 rounded">
                        11 Left
                      </span>
                    </div>
                    <p className="text-success font-bold text-xs">
                      550k COIN{' '}
                      <span className="text-muted-light line-through text-[10px]">
                        700k
                      </span>
                    </p>
                    <p className="text-black font-bold text-[11px] truncate">
                      Merchandise Name
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      <Image
                        src="/images/example_quest_character.svg"
                        alt="Creator"
                        width={16}
                        height={16}
                        loading="lazy"
                        quality={80}
                      />
                      <p className="text-muted text-[9px]">
                        By Ryuumei Nymphaea
                      </p>
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* section merchandise */}
      <section className="relative pt-4 pb-4">
        <div className="lg:max-w-7xl lg:mx-auto pl-4 pr-8">
          <h2 className="font-dela-gothic-one text-lg sm:text-xl text-white mb-4">
            Dapatkan merch spesial chapter ini!
          </h2>

          {/* Merchandise list */}
          <div className="flex overflow-x-auto shrink-0 gap-x-4 p-8 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
            <MerchandiseCard id="1" />
            <MerchandiseCard id="2" />
            <MerchandiseCard id="3" />
            <MerchandiseCard id="4" />
          </div>
        </div>
      </section>

      {/* List Quest  */}
      <section className="relative pt-4 pb-4">
        <div className="lg:max-w-7xl lg:mx-auto pl-4 pr-8">
          <h2 className="font-dela-gothic-one text-lg sm:text-xl text-white mb-4">
            Misi
          </h2>

          {/* Merchandise list */}
          <div className="flex overflow-x-auto shrink-0 gap-x-4 p-8 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
            <QuestCard id="1" />
            <QuestCard id="2" />
            <QuestCard id="3" />
            <QuestCard id="4" />
          </div>
        </div>
      </section>

      {/* Creator Video */}
      <section className="relative px-4 sm:px-8 md:px-12 py-8">
        <div className="max-w-7xl mx-auto relative">
          <h2 className="font-dela-gothic-one text-lg sm:text-xl text-white mb-6">
            Creator Video
          </h2>

          {/* Special Content */}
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

          {/* Recent Videos */}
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

      {/* Footer */}
      <Footer />
    </div>
  );
}
