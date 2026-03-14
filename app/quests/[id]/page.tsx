'use client';
import Image from 'next/image';
import { shimmerBlur } from '@/utils/image';
import { Footer, ParticipateModal } from '@/components';
import { useState, useEffect } from 'react';
import { relatedQuests } from '@/data/dummy';

export default function QuestDetail() {
  const [bookmarked, setBookmarked] = useState(false);
  const [participateOpen, setParticipateOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    setShowToast(true);
  };

  useEffect(() => {
    if (showToast) {
      const timer = setTimeout(() => setShowToast(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showToast]);

  return (
    <div className="bg-white font-sans min-h-screen">
      {/* Spacer for fixed navbar */}
      <div className="h-20" />

      {/* Banner */}
      <section className="w-full max-w-5xl mx-auto px-4 sm:px-8 pt-6">
        <div className="relative w-full h-[160px] sm:h-[200px] md:h-[240px] rounded-2xl overflow-hidden">
          <Image
            src="/images/quest_banner.png"
            alt="Quest Banner"
            fill
            priority
            quality={80}
            placeholder="blur"
            blurDataURL={shimmerBlur}
            className="object-cover"
          />
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-5xl mx-auto px-4 sm:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left Column — Quest Detail */}
          <div className="flex-1 min-w-0">
            {/* Quest Title & Meta */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h1 className="font-dela-gothic-one text-xl sm:text-2xl text-black leading-snug">
                  Create a remix of the Liza Minnelli album track using Eleven
                  Music.
                </h1>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-2 text-sm">
                  <span className="text-muted">
                    By:{' '}
                    <span className="text-brand font-bold cursor-pointer hover:underline">
                      Ryuumei Nymphaea
                    </span>
                  </span>
                  <span className="text-muted-lighter">|</span>
                  <span className="text-muted">
                    Chapter: Egghead Island
                  </span>
                </div>

                {/* Status badges */}
                <div className="flex flex-wrap items-center gap-2 mt-3">
                  <span className="bg-success-bg text-success text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-success" />
                    Active
                  </span>
                  <span className="bg-danger-bg text-danger text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    ⏱ 12d:10h:21m
                  </span>
                  <span className="bg-danger-bg text-danger text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    🔴 12k Submission
                  </span>
                  <span className="bg-info-bg text-brand text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    💜 Continue
                  </span>
                </div>
              </div>

              {/* Bookmark */}
              <button
                onClick={() => setBookmarked(!bookmarked)}
                className="flex-shrink-0 w-10 h-10 border border-gray-200 rounded-lg flex items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill={bookmarked ? '#844DFF' : 'none'}
                  stroke={bookmarked ? '#844DFF' : '#5C5C5C'}
                  strokeWidth="2"
                >
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                </svg>
              </button>
            </div>

            {/* Divider */}
            <div className="w-full h-px bg-gray-200 my-6" />

            {/* Detail Section */}
            <div>
              <h2 className="font-bold text-lg text-black mb-4">Detail</h2>

              {/* Mission */}
              <div className="mb-6">
                <h3 className="font-bold text-base text-black mb-3">Mission</h3>
                <div className="text-muted text-sm leading-relaxed space-y-4">
                  <p>
                    Create a remix of the Liza Minnelli album track using Eleven
                    Music.
                    <br />
                    Bonus: Pair your remix with an AI-generated video for
                    additional points.
                  </p>

                  <div>
                    <p className="font-bold text-black mb-1">
                      Submission Requirements
                    </p>
                    <ol className="list-decimal ml-5 space-y-1">
                      <li>Like and repost the announcement tweet</li>
                      <li>Remix the Liza Minnelli track using Eleven Music</li>
                      <li>Submit your entry on Superteam Earn</li>
                      <li>
                        Post your remix on X using the hashtag #ElevenContest
                      </li>
                      <li>
                        Bonus: Include an AI-generated video paired with your
                        music
                      </li>
                    </ol>
                  </div>

                  <div>
                    <p className="text-muted mb-2">
                      All content must comply with ElevenLabs&apos; terms of use
                    </p>
                    <ul className="list-disc ml-5 space-y-1">
                      <li>The music must be created using Eleven Music</li>
                      <li>Light editing is allowed for video</li>
                      <li>
                        The video doesn&apos;t have to be generated through
                        ElevenLabs
                      </li>
                    </ul>
                  </div>

                  {/* Voting System */}
                  <div>
                    <p className="font-bold text-black mb-1">Voting System</p>
                    <p className="mb-2">Community Vote — 20 points</p>
                    <ul className="list-disc ml-5 space-y-1">
                      <li>Each like on your X post = 1 point</li>
                      <li>Capped at 20 points maximum</li>
                      <li>Likes are counted on Feb 1, 26 at 4 PM BST</li>
                    </ul>
                    <p className="mt-2">Liza Minnelli Vote — 80 points</p>
                  </div>

                  {/* Evaluation Criteria */}
                  <div>
                    <p className="mb-2">Entries will be evaluated based on:</p>
                    <p>
                      Creativity & Originality (20 pts) - Does the remix feel
                      fresh, imaginative, and distinctive?
                    </p>
                    <p>
                      Musical Consistency with the Original Track (20 pts) -
                      Does the remix stay true to the spirit, melody, or
                      structure of the original Liza Minnelli track?
                    </p>
                    <p>
                      Use of ElevenMusic (20 pts) - Does the creator demonstrate
                      strong understanding and creative use of ElevenMusic?
                    </p>
                    <p>
                      Storytelling & Emotional Impact (20 pts) - Does the remix
                      take the listener on a journey and evoke emotion?
                    </p>
                    <p>
                      Bonus: Visual Cohesion - If a video is submitted, do the
                      visuals align with the music&apos;s pacing, emotion, and
                      atmosphere?
                    </p>
                  </div>

                  {/* Final Score */}
                  <div>
                    <p className="font-bold text-black mb-1">Final Score</p>
                    <p>
                      20 points (community) + 80 points (team) = 100 total
                      points
                    </p>
                  </div>

                  {/* Reward Structure */}
                  <div>
                    <p className="font-bold text-black mb-1">
                      Reward Structure (only for SuperEarn)
                    </p>
                    <p>Top 1 — $300</p>
                    <p>Top 2 — $200</p>
                    <p>Top 3 — $100</p>
                    <p className="mt-2 font-bold text-black">
                      Total prize value: $600
                    </p>
                  </div>

                  {/* Important Note */}
                  <div className="bg-note-bg border border-note-border rounded-lg p-4 mt-4">
                    <p className="font-bold text-black mb-1">Important Note</p>
                    <p>
                      This is a separate contest from the main Album Remix
                      Contest announced on X. The prizes and winner selection
                      are different, and this contest is exclusive to the
                      Superteam Earn community.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column — Prize & Related */}
          <div className="w-full lg:w-[300px] flex-shrink-0 flex flex-col gap-6">
            {/* Prize Card */}
            <div className="border border-gray-200 rounded-2xl p-5">
              <h3 className="font-bold text-base text-black mb-4">Prize</h3>

              {/* Total Prize */}
              <div className="flex items-center gap-2 mb-5">
                <span className="text-brand text-lg">💎</span>
                <span className="font-bold text-brand text-base">
                  800K WLM Total Price
                </span>
              </div>

              {/* Prize Tiers */}
              <div className="flex flex-col gap-3 mb-6">
                {[
                  { amount: '500K WLM', active: false },
                  { amount: '200K WLM', active: false },
                  { amount: '100K WLM', active: false },
                ].map((tier, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                        tier.active ? 'border-brand' : 'border-gray-300'
                      }`}
                    >
                      {tier.active && (
                        <div className="w-2 h-2 rounded-full bg-brand" />
                      )}
                    </div>
                    <span className="text-sm text-muted font-bold">
                      {tier.amount}
                    </span>
                  </div>
                ))}
              </div>

              {/* Participate Button */}
              {submitted ? (
                <button
                  disabled
                  className="w-full bg-gray-200 text-gray-400 font-bold text-sm py-3 rounded-full cursor-not-allowed"
                >
                  Submitted
                </button>
              ) : (
                <button
                  onClick={() => setParticipateOpen(true)}
                  className="w-full bg-brand text-white font-bold text-sm py-3 rounded-full hover:bg-brand-hover transition-colors cursor-pointer"
                >
                  Participate
                </button>
              )}
            </div>

            {/* Share Section */}
            <div className="border border-gray-200 rounded-2xl p-5">
              <h3 className="font-bold text-base text-black mb-3">
                Bagikan Misi
              </h3>
              <div className="flex items-center gap-3">
                {/* X / Twitter */}
                <button className="w-10 h-10 rounded-full bg-black flex items-center justify-center hover:bg-gray-800 transition-colors cursor-pointer">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </button>
                {/* Instagram */}
                <button className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] flex items-center justify-center hover:opacity-90 transition-opacity cursor-pointer">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Related Quests */}
            <div className="border border-gray-200 rounded-2xl p-5">
              <h3 className="font-bold text-base text-black mb-4">
                Misi yang Relevan
              </h3>
              <div className="flex flex-col gap-4">
                {relatedQuests.map((quest, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={quest.image}
                        alt={quest.title}
                        fill
                        quality={80}
                        loading="lazy"
                        placeholder="blur"
                        blurDataURL={shimmerBlur}
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-black font-bold text-sm truncate group-hover:text-brand transition-colors">
                        {quest.title}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-success text-xs font-bold flex items-center gap-1">
                          💚 {quest.reward}
                        </span>
                        <span className="text-brand text-xs font-bold flex items-center gap-1 cursor-pointer">
                          💜 Continue
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Sticky Bottom Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-gray-200 px-4 py-3 flex items-center gap-3">
        <button
          onClick={() => setBookmarked(!bookmarked)}
          className="flex-shrink-0 w-12 h-12 border border-gray-200 rounded-xl flex items-center justify-center hover:bg-gray-50 transition-colors cursor-pointer"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill={bookmarked ? '#844DFF' : 'none'}
            stroke={bookmarked ? '#844DFF' : '#5C5C5C'}
            strokeWidth="2"
          >
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
        </button>
        {submitted ? (
          <button
            disabled
            className="flex-1 h-12 bg-gray-200 text-gray-400 font-bold text-sm rounded-full cursor-not-allowed"
          >
            Submitted
          </button>
        ) : (
          <button
            onClick={() => setParticipateOpen(true)}
            className="flex-1 h-12 bg-brand text-white font-bold text-sm rounded-full hover:bg-brand-hover transition-colors cursor-pointer"
          >
            Participate
          </button>
        )}
      </div>

      {/* Bottom spacer for mobile sticky bar */}
      <div className="lg:hidden h-20" />

      {/* Footer */}
      <Footer />

      {/* Participate Modal */}
      <ParticipateModal
        open={participateOpen}
        onClose={() => setParticipateOpen(false)}
        onSubmit={handleSubmit}
      />

      {/* Success Toast */}
      {showToast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[9999999] animate-fade-in">
          <div className="flex items-center gap-2 bg-success text-white px-5 py-3 rounded-xl shadow-lg">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5" />
            </svg>
            <span className="text-sm font-bold">Thank you for your submission.</span>
          </div>
        </div>
      )}
    </div>
  );
}
