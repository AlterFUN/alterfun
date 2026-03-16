'use client';
import { useState } from 'react';
import { Mail, MapPin } from 'lucide-react';
import { EditAddressModal } from '@/components/profile/EditAddressModal';

/**
 * Profile header with avatar, user details, and coin balance display.
 * Renders centered layout on mobile and horizontal layout on desktop.
 */

const coinBalances = [
  { label: '550k COIN', color: 'text-success' },
  { label: '550k ABC', color: 'text-brand' },
  { label: '550k DEF', color: 'text-info' },
];

export function ProfileHeader() {
  const [addressModalOpen, setAddressModalOpen] = useState(false);

  return (
    <>
      <section className="px-4 sm:px-8 lg:px-20 py-6 max-w-7xl mx-auto">
        {/* Mobile layout — centered */}
        <div className="flex flex-col items-center lg:hidden mb-4">
          <div className="w-20 h-20 rounded-full bg-gray-300 overflow-hidden flex items-center justify-center mb-3">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.5">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
            </svg>
          </div>
          <h1 className="font-dela-gothic-one text-xl text-black mb-2">John Doe</h1>
          <div className="flex items-center gap-1.5 mb-1">
            <Mail size={13} className="text-muted" />
            <span className="text-muted text-sm">johndoe@gmail.com</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin size={13} className="text-muted" />
            <span className="text-muted text-sm">Jl. Raya Jakarta Besar, Jakarta</span>
            <button
              onClick={() => setAddressModalOpen(true)}
              className="text-brand text-sm font-bold hover:underline cursor-pointer"
            >
              Edit Address
            </button>
          </div>
        </div>

        {/* Desktop layout — horizontal */}
        <div className="hidden lg:flex items-center gap-6 mb-4">
          <div className="w-20 h-20 rounded-full bg-gray-300 overflow-hidden flex items-center justify-center flex-shrink-0">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#9CA3AF" strokeWidth="1.5">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
            </svg>
          </div>
          <div>
            <h1 className="font-dela-gothic-one text-xl text-black mb-1">John Doe</h1>
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-1.5">
                <Mail size={13} className="text-muted" />
                <span className="text-muted text-sm">johndoe@gmail.com</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin size={13} className="text-muted" />
                <span className="text-muted text-sm">Jl. Raya Jakarta Besar, Jakarta</span>
                <button
                  onClick={() => setAddressModalOpen(true)}
                  className="text-brand text-sm font-bold hover:underline cursor-pointer"
                >
                  Edit Address
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Coin balances */}
        <div className="flex gap-2 overflow-x-auto pb-1 [&::-webkit-scrollbar]:hidden [scrollbar-width:none] justify-center lg:justify-start">
          {coinBalances.map((coin, i) => (
            <div
              key={i}
              className="flex-shrink-0 flex items-center gap-1.5 bg-gray-50 border border-gray-100 rounded-xl px-4 py-2"
            >
              <div className="w-5 h-5 rounded bg-gray-200 flex items-center justify-center">
                <span className="text-[8px] font-bold text-gray-500">₿</span>
              </div>
              <span className={`text-sm font-bold ${coin.color}`}>{coin.label}</span>
            </div>
          ))}
        </div>
      </section>

      <EditAddressModal
        open={addressModalOpen}
        onClose={() => setAddressModalOpen(false)}
      />
    </>
  );
}
