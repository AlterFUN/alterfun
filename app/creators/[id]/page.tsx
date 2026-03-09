"use client";
import Image from "next/image";
import Link from "next/link";
import { Footer, MerchandiseCard } from "@/components";
import { CreatorInfoModal } from "@/components/organisms/CreatorInfoModal";
import { useState } from "react";

const chapters = [
  "Chapter 0: Kargo Misterius",
  "Chapter 1: Kargo Misterius",
  "Chapter 2: Kargo Misterius",
];

const missions = [
  { title: "Quest 1: Escape Quest...", reward: "50 W.CN" },
  { title: "Quest 2: Answer Quest...", reward: "50 W.CN" },
  { title: "Quest 3: Social Quest...", reward: "50 W.CN" },
  { title: "Quest 2: Answer Quest...", reward: "50 W.CN" },
  { title: "Quest 2: Social Quest...", reward: "50 W.CN" },
];

const videos = [
  {
    title: "RE BRANDING | RE DEBUT Come and Soci...",
    views: "1.2K views",
    age: "1 year ago",
  },
  {
    title: "RE BRANDING | RE DEBUT Come and Soci...",
    views: "1.2K views",
    age: "1 year ago",
  },
  {
    title: "RE BRANDING | RE DEBUT Come and Soci...",
    views: "1.2K views",
    age: "1 year ago",
  },
  {
    title: "RE BRANDING | RE DEBUT Come and Soci...",
    views: "1.2K views",
    age: "1 year ago",
  },
  {
    title: "RE BRANDING | RE DEBUT Come and Soci...",
    views: "1.2K views",
    age: "1 year ago",
  },
  {
    title: "RE BRANDING | RE DEBUT Come and Soci...",
    views: "1.2K views",
    age: "1 year ago",
  },
  {
    title: "RE BRANDING | RE DEBUT Come and Soci...",
    views: "1.2K views",
    age: "1 year ago",
  },
  {
    title: "RE BRANDING | RE DEBUT Come and Soci...",
    views: "1.2K views",
    age: "1 year ago",
  },
];

export default function CreatorProfile() {
  const [selectedChapter, setSelectedChapter] = useState(0);
  const [infoModalOpen, setInfoModalOpen] = useState(false);

  return (
    <div className="bg-zinc-50 font-sans min-h-screen">
      {/* Hero Section */}
      <section
        className="relative w-full h-[50vh] sm:h-[55vh] md:h-[60vh] overflow-hidden"
        style={{
          backgroundImage: "url(/images/creators/background.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Back button — mobile */}
        <div className="absolute top-20 left-4 z-20 md:hidden">
          <Link href="/creators" className="flex items-center gap-1 text-white text-sm font-bold drop-shadow-md">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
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
            className="w-[180px] sm:w-[220px] md:w-[280px] h-auto"
          />
        </div>

        {/* Live badge */}
        <div className="absolute top-20 right-4 md:top-24 md:right-8 z-20">
          <div className="bg-white rounded-xl p-2 md:p-3 shadow-lg w-auto md:w-[160px]">
            <div className="flex items-center gap-2">
              <Image
                src="/images/example_talent.svg"
                alt="Creator"
                width={32}
                height={32}
                className="rounded-full hidden md:block"
              />
              <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                LIVE
              </span>
            </div>
          </div>
        </div>

        {/* Stats — right side (mobile: below LIVE badge, desktop: same position) */}
        <div className="absolute top-32 right-4 md:top-28 md:right-8 z-20 flex flex-col gap-2 md:mt-16">
          {[
            { value: "5.7k", label: "Subscriber" },
            { value: "214k", label: "Views" },
            { value: "374", label: "Contents" },
            { value: "Morning", label: "Active Time" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-1.5 md:px-4 md:py-2 text-center min-w-[80px] md:min-w-[100px]"
            >
              <p className="font-bold text-white text-xs md:text-sm">{stat.value}</p>
              <p className="text-white/70 text-[9px] md:text-[10px]">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Social icons — left side (desktop only) */}
        <div className="absolute left-6 top-1/3 z-20 hidden md:flex flex-col gap-3">
          {["X", "IG", "YT", "TW", "GM"].map((icon) => (
            <div
              key={icon}
              className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center cursor-pointer hover:bg-black transition-colors"
            >
              <span className="text-white text-[10px] font-bold">{icon}</span>
            </div>
          ))}
        </div>

        {/* Bottom gradient */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#1a0a3e] to-transparent" />
      </section>

      {/* Creator Name & Info */}
      <section className="w-full bg-[#1a0a3e] px-4 sm:px-8 md:px-12 pb-8 pt-4">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="font-dela-gothic-one text-xl sm:text-2xl md:text-3xl text-white mb-2">
            Wanaloka
          </h1>
          <p className="text-white/60 text-sm max-w-lg mx-auto mb-4">
            IP berbasis Role-Playing Game pertama di Indonesia. Ada petualangan
            tarung, teka-teki, dan lucu-lucuan!
          </p>

          {/* Social icons — mobile */}
          <div className="flex items-center justify-center gap-3 mb-4 md:hidden">
            {["X", "IG", "YT", "TW", "GM"].map((icon) => (
              <div
                key={icon}
                className="w-9 h-9 rounded-full border border-white/30 flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors"
              >
                <span className="text-white text-[10px] font-bold">
                  {icon}
                </span>
              </div>
            ))}
          </div>

          {/* "Selanjutnya" link */}
          <button
            onClick={() => setInfoModalOpen(true)}
            className="text-white/60 text-sm mb-4 cursor-pointer hover:text-white transition-colors underline"
          >
            Selanjutnya
          </button>

          {/* Subscribe + Detail Talent buttons */}
          <div className="flex items-center justify-center gap-3">
            <button className="bg-[#844DFF] text-white font-bold text-sm px-6 py-2 rounded-full hover:bg-[#7040e0] transition-colors cursor-pointer">
              Subscribe
            </button>
            <button
              onClick={() => setInfoModalOpen(true)}
              className="relative w-[220px] h-[40px] cursor-pointer group"
            >
              <Image
                src="/images/creators/ButtonFrame.svg"
                alt=""
                fill
                className="object-contain transition-transform duration-200 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center font-bold text-sm text-[#A080FF] z-10">
                Detail Talent
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Creator Chapter */}
      <section className="bg-white px-4 sm:px-8 md:px-12 py-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-dela-gothic-one text-lg sm:text-xl text-black mb-4">
            Creator Chapter
          </h2>

          {/* Chapter Tabs */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {chapters.map((chapter, i) => (
              <button
                key={i}
                onClick={() => setSelectedChapter(i)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold cursor-pointer transition-all ${
                  selectedChapter === i
                    ? "bg-[#844DFF] text-white"
                    : "bg-gray-100 text-[#5C5C5C] hover:bg-gray-200"
                }`}
              >
                {chapter}
              </button>
            ))}
          </div>

          {/* Chapter Content */}
          <div className="bg-gradient-to-r from-[#2D0A6E] to-[#4A1D96] rounded-2xl p-4 sm:p-6 flex flex-col md:flex-row gap-6">
            {/* Chapter Info */}
            <div className="md:w-1/2">
              <span className="bg-[#844DFF] text-white text-[10px] font-bold px-2 py-1 rounded">
                New Chapter
              </span>
              <h3 className="font-bold text-white text-lg mt-2">
                Chapter 0: Kargo Misterius
              </h3>
              <p className="text-white/70 text-sm mt-2 leading-relaxed">
                Mulai melayari, tersesat di misterius dunia antara dunia kita dan
                dunia yang lain&apos;melalui serangkaian cerita mast.
              </p>
            </div>

            {/* Featured Merchandise */}
            <div className="md:w-1/2 flex justify-center">
              <Link href="/merchandise/1" className="bg-white rounded-xl p-3 max-w-[240px] block hover:shadow-lg transition-shadow">
                <p className="text-[#5C5C5C] text-xs mb-2 font-bold">
                  Dapatkan merch spesial chapter ini!
                </p>
                <div className="flex gap-2">
                  <Image
                    src="/images/example_product.svg"
                    alt="Product"
                    width={60}
                    height={60}
                    className="rounded"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1 mb-1">
                      <span className="bg-[#EBF1FF] text-[#335CFF] text-[9px] font-bold px-1 py-0.5 rounded">
                        Physical
                      </span>
                      <span className="bg-[#FFEBEC] text-[#FB3748] text-[9px] font-bold px-1 py-0.5 rounded">
                        Hot
                      </span>
                      <span className="bg-[#FFF3EB] text-[#FA7319] text-[9px] font-bold px-1 py-0.5 rounded">
                        11 Left
                      </span>
                    </div>
                    <p className="text-[#019455] font-bold text-xs">
                      550k COIN{" "}
                      <span className="text-[#A3A3A3] line-through text-[10px]">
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
                      />
                      <p className="text-[#5C5C5C] text-[9px]">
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

      {/* Featured Merch Section — Mobile only (separate from chapter card) */}
      <section className="bg-white px-4 py-6 md:hidden">
        <h3 className="font-bold text-black text-base mb-4">
          Dapatkan merch spesial chapter ini!
        </h3>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {[1, 2, 3].map((id) => (
            <Link
              key={id}
              href={`/merchandise/${id}`}
              className="flex-shrink-0 w-[200px] bg-white rounded-xl border border-gray-100 shadow-sm p-3 hover:shadow-md transition-shadow"
            >
              <div className="flex gap-2">
                <Image
                  src="/images/example_product.svg"
                  alt="Product"
                  width={60}
                  height={60}
                  className="rounded"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1 mb-1 flex-wrap">
                    <span className="bg-[#FFEBEC] text-[#FB3748] text-[8px] font-bold px-1 py-0.5 rounded">20%</span>
                    <span className="bg-[#EBF1FF] text-[#335CFF] text-[8px] font-bold px-1 py-0.5 rounded">Physical</span>
                    <span className="bg-[#FFEBEC] text-[#FB3748] text-[8px] font-bold px-1 py-0.5 rounded">Hot</span>
                    <span className="bg-[#FFF3EB] text-[#FA7319] text-[8px] font-bold px-1 py-0.5 rounded">12 Left</span>
                  </div>
                  <p className="text-[#019455] font-bold text-xs">
                    550k COIN <span className="text-[#A3A3A3] line-through text-[10px]">700k</span>
                  </p>
                  <p className="text-black font-bold text-[11px] truncate">Merchandise Name</p>
                  <p className="text-[#5C5C5C] text-[9px] mt-0.5">
                    By Ryuumei Nymphaea
                  </p>
                  <p className="text-[#5C5C5C] text-[9px]">
                    Chapter Egghead Isla...
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Misi (Missions) */}
      <section className="bg-white px-4 sm:px-8 md:px-12 py-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-dela-gothic-one text-lg sm:text-xl text-black mb-4">
            Misi
          </h2>

          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {missions.map((mission, i) => (
              <Link
                href={`/quests/${i + 1}`}
                key={i}
                className="flex-shrink-0 w-[160px] bg-gradient-to-b from-[#2D0A6E] to-[#4A1D96] rounded-xl overflow-hidden hover:opacity-90 transition-opacity"
              >
                <div className="relative h-[100px]">
                  <Image
                    src="/images/example_quest.svg"
                    alt={mission.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-3">
                  <span className="bg-[#844DFF] text-white text-[9px] font-bold px-2 py-0.5 rounded">
                    {mission.reward}
                  </span>
                  <p className="text-white font-bold text-[11px] mt-2 line-clamp-2">
                    {mission.title}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Creator Video */}
      <section className="bg-white px-4 sm:px-8 md:px-12 py-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="font-dela-gothic-one text-lg sm:text-xl text-black mb-4">
            Creator Video
          </h2>

          {/* Special Content */}
          <p className="text-[#5C5C5C] text-sm font-bold mb-3">Special Content</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-6">
            {videos.slice(0, 4).map((video, i) => (
              <div key={`special-${i}`} className="cursor-pointer group">
                <div className="relative aspect-video rounded-lg overflow-hidden bg-gray-100 mb-2">
                  <Image
                    src="/images/example_quest.svg"
                    alt={video.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <p className="text-black font-bold text-[11px] sm:text-xs line-clamp-2">
                  {video.title}
                </p>
                <p className="text-[#A3A3A3] text-[10px] sm:text-[11px]">
                  {video.views} · {video.age}
                </p>
              </div>
            ))}
          </div>

          {/* Recent Videos */}
          <p className="text-[#5C5C5C] text-sm font-bold mb-3">Recent Videos</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {videos.slice(4).map((video, i) => (
              <div key={`recent-${i}`} className="cursor-pointer group">
                <div className="relative aspect-video rounded-lg overflow-hidden bg-gray-100 mb-2">
                  <Image
                    src="/images/example_quest.svg"
                    alt={video.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <p className="text-black font-bold text-[11px] sm:text-xs line-clamp-2">
                  {video.title}
                </p>
                <p className="text-[#A3A3A3] text-[10px] sm:text-[11px]">
                  {video.views} · {video.age}
                </p>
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
