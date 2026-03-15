/**
 * QuestMissionDetail Component
 *
 * Renders the full mission description for a quest, including:
 * - Mission overview and bonus info
 * - Submission requirements (numbered list)
 * - Content compliance rules
 * - Voting system breakdown (community + team)
 * - Evaluation criteria with point allocations
 * - Final score formula
 * - Reward structure (prize tiers)
 * - Important note callout box
 */
export default function QuestMissionDetail() {
  return (
    <div>
      <h2 className="font-bold text-lg text-black mb-4">Detail</h2>

      <div className="mb-6">
        <h3 className="font-bold text-base text-black mb-3">Mission</h3>
        <div className="text-muted text-sm leading-relaxed space-y-4">
          {/* Mission overview */}
          <p>
            Create a remix of the Liza Minnelli album track using Eleven Music.
            <br />
            Bonus: Pair your remix with an AI-generated video for additional points.
          </p>

          {/* Submission requirements */}
          <div>
            <p className="font-bold text-black mb-1">Submission Requirements</p>
            <ol className="list-decimal ml-5 space-y-1">
              <li>Like and repost the announcement tweet</li>
              <li>Remix the Liza Minnelli track using Eleven Music</li>
              <li>Submit your entry on Superteam Earn</li>
              <li>Post your remix on X using the hashtag #ElevenContest</li>
              <li>Bonus: Include an AI-generated video paired with your music</li>
            </ol>
          </div>

          {/* Content compliance */}
          <div>
            <p className="text-muted mb-2">
              All content must comply with ElevenLabs&apos; terms of use
            </p>
            <ul className="list-disc ml-5 space-y-1">
              <li>The music must be created using Eleven Music</li>
              <li>Light editing is allowed for video</li>
              <li>The video doesn&apos;t have to be generated through ElevenLabs</li>
            </ul>
          </div>

          {/* Voting system */}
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

          {/* Evaluation criteria */}
          <div>
            <p className="mb-2">Entries will be evaluated based on:</p>
            <p>
              Creativity & Originality (20 pts) - Does the remix feel fresh,
              imaginative, and distinctive?
            </p>
            <p>
              Musical Consistency with the Original Track (20 pts) - Does the
              remix stay true to the spirit, melody, or structure of the original
              Liza Minnelli track?
            </p>
            <p>
              Use of ElevenMusic (20 pts) - Does the creator demonstrate strong
              understanding and creative use of ElevenMusic?
            </p>
            <p>
              Storytelling & Emotional Impact (20 pts) - Does the remix take the
              listener on a journey and evoke emotion?
            </p>
            <p>
              Bonus: Visual Cohesion - If a video is submitted, do the visuals
              align with the music&apos;s pacing, emotion, and atmosphere?
            </p>
          </div>

          {/* Final score */}
          <div>
            <p className="font-bold text-black mb-1">Final Score</p>
            <p>20 points (community) + 80 points (team) = 100 total points</p>
          </div>

          {/* Reward structure */}
          <div>
            <p className="font-bold text-black mb-1">
              Reward Structure (only for SuperEarn)
            </p>
            <p>Top 1 — $300</p>
            <p>Top 2 — $200</p>
            <p>Top 3 — $100</p>
            <p className="mt-2 font-bold text-black">Total prize value: $600</p>
          </div>

          {/* Important note callout */}
          <div className="bg-note-bg border border-note-border rounded-lg p-4 mt-4">
            <p className="font-bold text-black mb-1">Important Note</p>
            <p>
              This is a separate contest from the main Album Remix Contest
              announced on X. The prizes and winner selection are different, and
              this contest is exclusive to the Superteam Earn community.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
