/**
 * PrizeCard Component
 *
 * Sidebar card showing the quest prize pool, individual tier amounts,
 * and a "Participate" / "Submitted" action button.
 *
 * @param submitted       - Whether the user has already submitted
 * @param onParticipate   - Callback when the participate button is clicked
 */
'use client';

interface PrizeCardProps {
  submitted: boolean;
  onParticipate: () => void;
}

export default function PrizeCard({ submitted, onParticipate }: PrizeCardProps) {
  const prizeTiers = [
    { amount: '500K WLM', active: false },
    { amount: '200K WLM', active: false },
    { amount: '100K WLM', active: false },
  ];

  return (
    <div className="border border-gray-200 rounded-2xl p-5">
      <h3 className="font-bold text-base text-black mb-4">Prize</h3>

      {/* Total prize */}
      <div className="flex items-center gap-2 mb-5">
        <span className="text-brand text-lg">💎</span>
        <span className="font-bold text-brand text-base">800K WLM Total Price</span>
      </div>

      {/* Prize tiers */}
      <div className="flex flex-col gap-3 mb-6">
        {prizeTiers.map((tier, i) => (
          <div key={i} className="flex items-center gap-3">
            <div
              className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                tier.active ? 'border-brand' : 'border-gray-300'
              }`}
            >
              {tier.active && <div className="w-2 h-2 rounded-full bg-brand" />}
            </div>
            <span className="text-sm text-muted font-bold">{tier.amount}</span>
          </div>
        ))}
      </div>

      {/* Action button */}
      {submitted ? (
        <button
          disabled
          className="w-full bg-gray-200 text-gray-400 font-bold text-sm py-3 rounded-full cursor-not-allowed"
        >
          Submitted
        </button>
      ) : (
        <button
          onClick={onParticipate}
          className="w-full bg-brand text-white font-bold text-sm py-3 rounded-full hover:bg-brand-hover transition-colors cursor-pointer"
        >
          Participate
        </button>
      )}
    </div>
  );
}
