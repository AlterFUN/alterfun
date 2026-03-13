'use client';
import Link from 'next/link';
import { Footer } from '@/components';
import { QuestCard } from '@/components/molecules';

export default function ExchangeSuccessPage() {
  return (
    <div className="bg-white font-sans min-h-screen">
      {/* Navbar spacer */}
      <div className="h-20" />

      {/* Success Section */}
      <section className="flex flex-col items-center justify-center px-4 py-12 sm:py-16 max-w-2xl mx-auto text-center">
        {/* Placeholder image */}
        <div className="w-32 h-32 sm:w-40 sm:h-40 bg-gray-200 rounded-2xl mb-6" />

        <h1 className="font-dela-gothic-one text-xl sm:text-2xl text-black mb-3">
          Exchange Successful!
        </h1>
        <p className="text-sm sm:text-base text-[#5C5C5C] leading-relaxed mb-8 max-w-md">
          Thank you for your exchange. Your merchandise has been successfully processed and will be
          prepared for shipment shortly. The details have been sent to your email.
        </p>

        {/* Go to Dashboard button */}
        <Link href="/profile">
          <button className="relative h-12 px-10 cursor-pointer group overflow-hidden rounded-full">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#00E68A] text-lg z-10">
              ✦
            </span>
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[#00E68A] text-lg z-10">
              ✦
            </span>
            <div
              className="absolute inset-0 rounded-full transition-opacity group-hover:opacity-90 pointer-events-none"
              style={{ background: 'linear-gradient(90deg, #2b076e 0%, #844dff 100%)' }}
            />
            <span className="relative z-10 text-white font-bold text-sm pointer-events-none">
              Go to Dashboard
            </span>
          </button>
        </Link>
      </section>

      {/* Green Wave Divider */}
      <div className="w-full overflow-hidden leading-[0]">
        <svg
          viewBox="0 0 1440 120"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-[60px] sm:h-[80px] md:h-[100px]"
        >
          <path
            d="M0,80 C360,120 720,40 1080,80 C1260,100 1380,90 1440,80 L1440,120 L0,120 Z"
            fill="#019455"
          />
        </svg>
      </div>

      {/* New Quests Available */}
      <section className="bg-white px-4 sm:px-8 lg:px-20 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="font-dela-gothic-one text-lg sm:text-xl md:text-2xl text-black mb-2">
              New Quests Available
            </h2>
            <p className="text-sm text-[#5C5C5C]">
              Complete quests to earn more rewards and unlock bigger exchange merchandise opportunities.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto">
            <QuestCard id="1" />
            <QuestCard id="2" />
            <QuestCard id="3" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
