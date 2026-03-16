'use client';
import { Circle, Clock } from 'lucide-react';
import Image from 'next/image';
import { SaveIcon } from '@/components/atoms/SaveIcon';

/**
 * Main quest detail content with title, metadata, status badges,
 * and full mission description. Renders as the left column in a
 * two-column layout on desktop.
 */

interface QuestDetailContentProps {
  bookmarked: boolean;
  onBookmarkToggle: () => void;
}

export function QuestDetailContent({
  bookmarked,
  onBookmarkToggle,
}: QuestDetailContentProps) {
  return (
    <div className="flex-1 min-w-0">
      {/* Quest Title & Meta */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 min-w-0">
          {/* Title — compact on desktop, bigger on mobile */}
          <h1 className="font-bold text-xl md:text-2xl text-black leading-snug">
            Create a remix of the Liza Minnelli album track using Eleven Music.
          </h1>

          {/* Meta + badges — all in one single row */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-2 mt-2">
            {/* By / Chapter */}
            <span className="text-muted text-sm shrink-0">
              By:{' '}
              <span className="text-brand font-bold cursor-pointer hover:underline">
                Ryuumei Nymphaea
              </span>
            </span>
            <span className="text-muted-lighter text-sm shrink-0">|</span>
            <span className="text-muted text-sm shrink-0">
              Chapter: Egghead Island
            </span>

            {/* dot separator */}
            <span className="text-gray-300 shrink-0">•</span>

            {/* Status badges */}
            <span className="bg-success-bg text-success text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shrink-0">
              <span className="w-2 h-2 rounded-full bg-success" />
              Active
            </span>
            <span className="bg-danger-bg text-danger text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shrink-0">
              <Clock size={12} />
              12d:10h:21m
            </span>
            <span className="bg-warning-bg text-warning text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shrink-0">
              <Circle size={8} fill="currentColor" />
              12k Submission
            </span>
            <span className="bg-info-bg text-brand text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shrink-0">
              <Image
                src="/assets/global/diamond_fill_brand.svg"
                alt=""
                width={16}
                height={16}
                loading="lazy"
              />
              Continue
            </span>
          </div>
        </div>

        {/* Bookmark */}
        <button
          onClick={onBookmarkToggle}
          className="shrink-0 flex items-center justify-center cursor-pointer transition-all duration-300"
          aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark quest'}
        >
          <SaveIcon
            size={44}
            saved={bookmarked}
            color={bookmarked ? '#A080FF' : '#C4B5FD'}
            accentColor={bookmarked ? '#03EC86' : '#A7F3D0'}
            iconColor="#A080FF"
            bgColor={bookmarked ? 'white' : '#F5F3FF'}
          />
        </button>
      </div>

      {/* Detail Section */}
      <div className="mt-10">
        <h2 className="font-bold text-lg text-black mb-4">Detail</h2>
        <Image
          src="/images/divider.svg"
          alt=""
          width={406}
          height={4}
          className="w-full mb-4"
          loading="lazy"
        />
        {/* Mission */}
        <div className="mb-6">
          <h3 className=" text-base text-black mb-3">Mission</h3>
          <div className="text-muted text-sm leading-relaxed space-y-4">
            <p>
              Create a remix of the Liza Minnelli album track using Eleven
              Music.
              <br />
              Bonus: Pair your remix with an AI-generated video for additional
              points.
            </p>

            <div>
              <p className=" text-black mb-1">Submission Requirements</p>
              <ol className="list-decimal ml-5 space-y-1">
                <li>Like and repost the announcement tweet</li>
                <li>Remix the Liza Minnelli track using Eleven Music</li>
                <li>Submit your entry on Superteam Earn</li>
                <li>Post your remix on X using the hashtag #ElevenContest</li>
                <li>
                  Bonus: Include an AI-generated video paired with your music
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
                  The video doesn&apos;t have to be generated through ElevenLabs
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
                Creativity & Originality (20 pts) - Does the remix feel fresh,
                imaginative, and distinctive?
              </p>
              <p>
                Musical Consistency with the Original Track (20 pts) - Does the
                remix stay true to the spirit, melody, or structure of the
                original Liza Minnelli track?
              </p>
              <p>
                Use of ElevenMusic (20 pts) - Does the creator demonstrate
                strong understanding and creative use of ElevenMusic?
              </p>
              <p>
                Storytelling & Emotional Impact (20 pts) - Does the remix take
                the listener on a journey and evoke emotion?
              </p>
              <p>
                Bonus: Visual Cohesion - If a video is submitted, do the visuals
                align with the music&apos;s pacing, emotion, and atmosphere?
              </p>
            </div>

            {/* Final Score */}
            <div>
              <p className=" text-black mb-1">Final Score</p>
              <p>20 points (community) + 80 points (team) = 100 total points</p>
            </div>

            {/* Reward Structure */}
            <div>
              <p className=" text-black mb-1">
                Reward Structure (only for SuperEarn)
              </p>
              <p>Top 1 — $300</p>
              <p>Top 2 — $200</p>
              <p>Top 3 — $100</p>
              <p className="mt-2  text-black">Total prize value: $600</p>
            </div>

            {/* Important Note */}
            <div className=" rounded-lg mt-4">
              <p className=" text-black mb-1">Important Note</p>
              <p>
                This is a separate contest from the main Album Remix Contest
                announced on X. The prizes and winner selection are different,
                and this contest is exclusive to the Superteam Earn community.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
