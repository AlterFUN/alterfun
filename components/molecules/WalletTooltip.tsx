'use client';

import Link from 'next/link';
import { useState, useRef, useEffect } from 'react';

export const WalletTooltip = ({
  username,
  formattedWallet,
  walletAddress,
  balance,
  onDisconnect,
  email,
}: {
  username?: string;
  formattedWallet: string;
  walletAddress: string;
  balance: number;
  onDisconnect: () => void;
  email: string;
}) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block shadow-md" ref={ref}>
      {/* Trigger */}
      <div
        onClick={() => setOpen(!open)}
        className="bg-white w-fit rounded-full px-4 py-2 text-black cursor-pointer z-[1000] hover:bg-gray-100 transition"
      >
        {email && email.length > 0 ? email : formattedWallet}
      </div>

      {/* Tooltip */}
      <div
        className={`
          absolute right-0 mt-2 w-72 rounded-xl bg-white shadow-lg border border-gray-200
          transition-all duration-200 origin-top-right
          ${open ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-95 pointer-events-none'}
        `}
      >
        <div className="p-4 space-y-2">
          {/* Email */}
          <div>
            <p className="text-xs text-gray-500">Email</p>
            <p className="text-sm font-medium text-black break-all">{email}</p>
          </div>

          {/* Wallet Address */}
          <div>
            <p className="text-xs text-gray-500">Wallet</p>
            <p className="text-sm font-medium text-black break-all">
              {walletAddress}
            </p>
          </div>

          {/* Balance */}
          {/* <div>
            <p className="text-xs text-gray-500">Balance (SOL)</p>
            <p className="text-sm font-semibold text-black">{balance}</p>
          </div> */}

          {/* goto dashboard */}
          <Link
            href="/profile"
            className="text-black font-semibold hover:underline block mt-2"
          >
            Go to Dashboard
          </Link>

          {/* Disconnect Button */}
          <button
            onClick={onDisconnect}
            className="w-full cursor-pointer mt-2 bg-red-500 hover:bg-red-600 text-white text-sm py-2 rounded-lg transition"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};
