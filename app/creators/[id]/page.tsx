'use client';
import Image from 'next/image';
import Link from 'next/link';
import { shimmerBlur, darkBlur } from '@/utils/image';
import { Footer, MerchandiseCard } from '@/components';
import { QuestCard } from '@/components/molecules';
import { CreatorInfoModal } from '@/components/organisms/CreatorInfoModal';
import { useState } from 'react';
import { creatorChapters, creatorVideos } from '@/data/dummy';
import {
  FaXTwitter,
  FaInstagram,
  FaYoutube,
  FaTwitch,
  FaDiscord,
} from 'react-icons/fa6';

const socialIcons = [
  { key: 'twitter', icon: FaXTwitter, label: 'X / Twitter' },
  { key: 'instagram', icon: FaInstagram, label: 'Instagram' },
  { key: 'youtube', icon: FaYoutube, label: 'YouTube' },
  { key: 'twitch', icon: FaTwitch, label: 'Twitch' },
  { key: 'discord', icon: FaDiscord, label: 'Discord' },
];

export default function CreatorProfile() {
  const [selectedChapter, setSelectedChapter] = useState(0);
  const [infoModalOpen, setInfoModalOpen] = useState(false);

  const chapters = creatorChapters;
  const videos = creatorVideos;

  return (
    <div className="bg-zinc-50 font-sans min-h-screen">
      {/* Hero Section */}
      <section
        className="relative w-full h-[50vh] sm:h-[55vh] md:h-[60vh] overflow-hidden"
        style={{
          backgroundImage: 'url(/images/creators/background.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Back button — mobile */}
        <div className="absolute top-20 left-4 z-20 md:hidden">
          <Link
            href="/creators"
            className="flex items-center gap-1 text-white text-sm font-bold drop-shadow-md"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m15 18-6-6 6-6" />
            </svg>
            Back to Creator List
          </Link>
        </div>

        {/* Character — center */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10">
          <Image
            src="/images/talent.svg"
            alt="Creator Character"
            width={300}
            height={375}
            priority
            quality={80}
            placeholder="blur"
            blurDataURL={shimmerBlur}
            className="w-[180px] sm:w-[220px] md:w-[280px] h-auto"
          />
        </div>

        {/* Live badge — with stream thumbnail */}
        <div className="absolute top-20 right-4 md:top-24 md:right-8 z-20">
          <div className="bg-white rounded-xl overflow-hidden shadow-lg w-[120px] md:w-[160px]">
            {/* Stream thumbnail */}
            <div className="relative w-full h-[68px] md:h-[80px]">
              <Image
                src="/images/example_quest.svg"
                alt="Live stream"
                fill
                loading="lazy"
                quality={80}
                placeholder="blur"
                blurDataURL={shimmerBlur}
                className="object-cover"
              />
              {/* LIVE badge overlay */}
              <div className="absolute top-2 right-2 flex items-center gap-1">
                <Image
                  src="/images/example_talent.svg"
                  alt="Creator"
                  width={20}
                  height={20}
                  loading="lazy"
                  quality={80}
                  placeholder="blur"
                  blurDataURL={shimmerBlur}
                  className="rounded-full border border-white"
                />
                <span className="bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                  LIVE
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats — right side */}
        <div className="absolute top-[155px] md:top-[160px] right-4 md:right-8 z-20 flex flex-col gap-2">
          {[
            { value: '5.7k', label: 'Subscriber' },
            { value: '214k', label: 'Views' },
            { value: '374', label: 'Contents' },
            { value: 'Morning', label: 'Active Time' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1.5 md:px-4 md:py-2 text-center min-w-[80px] md:min-w-[100px]"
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
          <div className="absolute top-0 bottom-0 w-px bg-white/30" />
          {[1, 2, 3].map((i) => (
            <div key={i} className="relative mb-4 last:mb-0">
              <div className="w-10 h-10 md:w-11 md:h-11 rounded-full border-2 border-white/40 overflow-hidden bg-brand-dark cursor-pointer hover:border-white transition-colors shadow-lg">
                <Image
                  src="/images/example_quest_character.svg"
                  alt={`Character ${i}`}
                  width={44}
                  height={44}
                  loading="lazy"
                  quality={80}
                  placeholder="blur"
                  blurDataURL={shimmerBlur}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom gradient */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-brand-darker to-transparent" />
      </section>

      {/* Creator Name & Info */}
      <section className="w-full bg-brand-darker px-4 sm:px-8 md:px-12 pb-8 pt-4">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="font-dela-gothic-one text-xl sm:text-2xl md:text-3xl text-white mb-2">
            Wanaloka
          </h1>
          <p className="text-white/60 text-sm max-w-lg mx-auto mb-4 leading-relaxed">
            IP berbasis Role-Playing Game pertama di Indonesia. Ada petualangan,
            Serung, teka-teki, dan lucu-lucuan!
          </p>

          {/* Social icons */}
          <div className="flex items-center justify-center gap-3 mb-4">
            {socialIcons.map(({ key, icon: Icon, label }) => (
              <div
                key={key}
                title={label}
                className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors"
              >
                <Icon className="text-white text-sm" />
              </div>
            ))}
          </div>

          {/* "Selanjutnya" link */}
          <button
            onClick={() => setInfoModalOpen(true)}
            className="text-white/60 text-sm mb-4 cursor-pointer hover:text-white transition-colors underline block mx-auto"
          >
            Selanjutnya
          </button>
        </div>
      </section>

      {/* Creator Chapter */}
      <section className="bg-white px-4 sm:px-8 md:px-12 py-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-dela-gothic-one text-lg sm:text-xl text-black mb-4">
            Creator Chapter
          </h2>

          {/* Chapter Tabs */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
            {chapters.map((chapter, i) => (
              <button
                key={i}
                onClick={() => setSelectedChapter(i)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold cursor-pointer transition-all ${
                  selectedChapter === i
                    ? 'bg-brand text-white'
                    : 'bg-gray-100 text-muted hover:bg-gray-200'
                }`}
              >
                {chapter}
              </button>
            ))}
          </div>

          {/* Chapter Content */}
          <div className="bg-linear-to-r from-brand-dark to-[#4A1D96] rounded-2xl p-4 sm:p-6 flex flex-col md:flex-row gap-6">
            {/* Chapter Info */}
            <div className="md:w-1/2">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-brand text-white text-[10px] font-bold px-2 py-1 rounded">
                  New Chapter
                </span>
                {/* Timer */}
                <div className="flex items-center gap-1 bg-white/10 rounded px-2 py-1">
                  <span className="text-[10px] text-timer">⏱</span>
                  <span className="text-[10px] font-bold text-white">
                    6D : 23H : 30M
                  </span>
                </div>
              </div>
              <h3 className="font-bold text-white text-lg mt-2">
                Chapter 0: Kargo Misterius
              </h3>
              <p className="text-white/70 text-sm mt-2 leading-relaxed">
                Kargo misterius mendarat! Wanaloka, hanya sedikit barang
                berharga dari dunia lain. Cepat, rebut dan tukarkan koinmu
                sebelum kehabisan!
              </p>
            </div>

            {/* Featured Merchandise — desktop */}
            <div className="md:w-1/2 hidden md:flex justify-center">
              <Link
                href="/merchandise/1"
                className="bg-white rounded-xl p-3 max-w-[240px] block hover:shadow-lg transition-shadow"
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
                    placeholder="blur"
                    blurDataURL={shimmerBlur}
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
                        placeholder="blur"
                        blurDataURL={shimmerBlur}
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

      {/* Dapatkan merch spesial — uses MerchandiseCard with horizontal scroll */}
      <section className="bg-white px-4 sm:px-8 md:px-12 pb-8">
        <div className="max-w-5xl mx-auto">
          <h3 className="font-dela-gothic-one text-base text-black mb-4">
            Dapatkan merch spesial chapter ini!
          </h3>
          <div className="flex gap-4 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
            {[1, 2, 3].map((id) => (
              <div key={id} className="flex-shrink-0 w-[160px] sm:w-[200px]">
                <MerchandiseCard id={String(id)} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Misi (Missions) — uses QuestCard with purple frame */}
      <section className="bg-white px-4 sm:px-8 md:px-12 py-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-dela-gothic-one text-lg sm:text-xl text-black mb-4">
            Misi
          </h2>

          <div className="flex gap-4 overflow-x-auto pb-4 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
            {[1, 2, 3, 4].map((id) => (
              <div key={id} className="flex-shrink-0 w-[160px] sm:w-[200px]">
                <QuestCard id={String(id)} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Creator Video */}
      <section className="bg-white px-4 sm:px-8 md:px-12 py-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-dela-gothic-one text-lg sm:text-xl text-black mb-6">
            Creator Video
          </h2>

          {/* Special Content */}
          <p className="text-muted text-sm font-bold mb-3">
            Special Content
          </p>

          {/* Mobile: vertical list / Desktop: grid */}
          <div className="hidden md:grid grid-cols-4 gap-4 mb-8">
            {videos.slice(0, 4).map((video, i) => (
              <div key={`special-desk-${i}`} className="cursor-pointer group">
                <div className="relative aspect-video rounded-lg overflow-hidden bg-gray-100 mb-2">
                  <Image
                    src="/images/example_quest.svg"
                    alt={video.title}
                    fill
                    loading="lazy"
                    quality={80}
                    placeholder="blur"
                    blurDataURL={shimmerBlur}
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <p className="text-black font-bold text-xs line-clamp-2">
                  {video.title}
                </p>
                <p className="text-muted-light text-[11px]">
                  {video.views} · {video.age}
                </p>
              </div>
            ))}
          </div>

          {/* Mobile: horizontal video list */}
          <div className="md:hidden space-y-3 mb-8">
            {videos.slice(0, 3).map((video, i) => (
              <div
                key={`special-mob-${i}`}
                className="flex gap-3 cursor-pointer group"
              >
                <div className="relative w-[140px] aspect-video rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                  <Image
                    src="/images/example_quest.svg"
                    alt={video.title}
                    fill
                    loading="lazy"
                    quality={80}
                    placeholder="blur"
                    blurDataURL={shimmerBlur}
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex-1 min-w-0 py-0.5">
                  <p className="text-black font-bold text-xs line-clamp-2 mb-1">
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
          <p className="text-muted text-sm font-bold mb-3">Recent Videos</p>

          {/* Desktop: grid */}
          <div className="hidden md:grid grid-cols-4 gap-4">
            {videos.slice(4).map((video, i) => (
              <div key={`recent-desk-${i}`} className="cursor-pointer group">
                <div className="relative aspect-video rounded-lg overflow-hidden bg-gray-100 mb-2">
                  <Image
                    src="/images/example_quest.svg"
                    alt={video.title}
                    fill
                    loading="lazy"
                    quality={80}
                    placeholder="blur"
                    blurDataURL={shimmerBlur}
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <p className="text-black font-bold text-xs line-clamp-2">
                  {video.title}
                </p>
                <p className="text-muted-light text-[11px]">
                  {video.views} · {video.age}
                </p>
              </div>
            ))}
          </div>

          {/* Mobile: vertical list */}
          <div className="md:hidden space-y-3">
            {videos.slice(4).map((video, i) => (
              <div
                key={`recent-mob-${i}`}
                className="flex gap-3 cursor-pointer group"
              >
                <div className="relative w-[140px] aspect-video rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
                  <Image
                    src="/images/example_quest.svg"
                    alt={video.title}
                    fill
                    loading="lazy"
                    quality={80}
                    placeholder="blur"
                    blurDataURL={shimmerBlur}
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="flex-1 min-w-0 py-0.5">
                  <p className="text-black font-bold text-xs line-clamp-2 mb-1">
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

      {/* Creator Info Modal */}
      <CreatorInfoModal
        open={infoModalOpen}
        onClose={() => setInfoModalOpen(false)}
      />
    </div>
  );
}
