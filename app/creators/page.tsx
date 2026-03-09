"use client";
import Image from "next/image";
import { Footer } from "@/components";
import { useState } from "react";
import Link from "next/link";

const talents = [
  { name: "Ryuumei\nNymphaea" },
  { name: "Talent 1" },
  { name: "Talent 2" },
  { name: "Talent 3" },
  { name: "Talent 4" },
  { name: "Talent 5" },
  { name: "Talent 6" },
  { name: "Talent 7" },
];

export default function Creators() {
  const [selectedTalent, setSelectedTalent] = useState(0);

  return (
    <div className="bg-zinc-50 font-sans">
      {/* Full-page hero — everything fits in one viewport */}
      <section
        className="relative w-full h-screen overflow-hidden flex flex-col"
        style={{
          backgroundImage: "url(/images/creators/background.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Character — positioned center-right */}
        <div className="absolute right-[10%] bottom-[18%] z-10 pointer-events-none">
          <Image
            src="/images/talent.svg"
            alt="Creator Character"
            width={400}
            height={500}
            className="w-[180px] sm:w-[240px] md:w-[300px] lg:w-[350px] h-auto drop-shadow-2xl"
          />
        </div>

        {/* Creator Info — centered in the hero area above the carousel */}
        <div className="flex-1 flex items-center z-10 px-4 sm:px-8 md:px-12 pb-[180px]">
          <div className="max-w-md flex flex-col gap-3">
            <h1 className="font-dela-gothic-one text-xl sm:text-2xl md:text-3xl lg:text-4xl text-white drop-shadow-lg">
              Ryuumei Nymphaea
            </h1>
            <p className="text-white/80 text-xs sm:text-sm md:text-base leading-relaxed drop-shadow-md">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry&apos;s standard dummy
              text ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to ma...
            </p>

            {/* Detail Talent Button using ButtonFrame.svg */}
            <Link
              
              href={"/creators/1"}
              className="relative w-[220px] h-[40px] cursor-pointer group mt-1">
              <Image
                src="/images/creators/ButtonFrame.svg"
                alt=""
                fill
                className="object-contain transition-transform duration-200 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-center justify-center font-bold text-sm text-[#A080FF] z-10">
                Detail Talent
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
                  className={`flex flex-col items-center gap-1.5 cursor-pointer flex-shrink-0 transition-all duration-300 ease-out ${
                    selectedTalent === index
                      ? "scale-105 opacity-100 -translate-y-3"
                      : "opacity-70 hover:opacity-100 hover:-translate-y-3 hover:scale-105"
                  }`}
                >
                  {/* Talent Card using Element.svg as frame */}
                  <div
                    className={`relative w-[60px] h-[82px] sm:w-[70px] sm:h-[96px] md:w-[81px] md:h-[111px] transition-all duration-300 ease-out ${
                      selectedTalent === index
                        ? "drop-shadow-[0_0_12px_rgba(132,77,255,0.5)]"
                        : "hover:drop-shadow-[0_0_10px_rgba(132,77,255,0.4)]"
                    }`}
                  >
                    <Image
                      src="/images/creators/Element.svg"
                      alt=""
                      fill
                      className="object-contain z-10"
                    />
                    <div className="absolute inset-[3px] sm:inset-[4px] rounded-[4px] overflow-hidden">
                      <Image
                        src="/images/example_talent.svg"
                        alt={talent.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>

                  {/* Name */}
                  <p
                    className={`text-[10px] sm:text-[11px] md:text-[12px] text-center whitespace-pre-line leading-tight transition-colors duration-300 ${
                      selectedTalent === index
                        ? "text-white font-bold"
                        : "text-white/60"
                    }`}
                  >
                    {talent.name}
                  </p>
                </div>
              ))}

              {/* Navigation arrows */}
              <div className="flex items-center gap-2 flex-shrink-0 self-center pb-4">
                <div className="w-8 h-8 rounded-full bg-[#844DFF]/80 flex items-center justify-center cursor-pointer hover:bg-[#844DFF] transition-colors">
                  <span className="text-white font-bold text-sm">‹</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-[#844DFF]/80 flex items-center justify-center cursor-pointer hover:bg-[#844DFF] transition-colors">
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
