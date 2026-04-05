'use client';

import { ButtonClose } from '@/components/atoms/ButtonClose';

interface LogoutConfirmModalProps {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/**
 * Full-screen confirmation modal shown before logging the user out.
 * Matches the app's modal design language (backdrop + centered card).
 */
export function LogoutConfirmModal({
  open,
  onConfirm,
  onCancel,
}: LogoutConfirmModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[999999] flex items-center justify-center px-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onCancel}
      />

      {/* Card */}
      <div className="relative z-10 bg-white rounded-[20px] border border-[#A080FF] shadow-2xl p-6 sm:p-8 w-full max-w-sm flex flex-col gap-5 animate-zoom-in">
        {/* Close button */}
        <ButtonClose onClick={onCancel} size={36} className="absolute right-4 top-4" />

        {/* Icon */}
        <div className="flex justify-center">
          <div className="w-14 h-14 rounded-full bg-purple-100 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-7 h-7 text-[#A080FF]"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1"
              />
            </svg>
          </div>
        </div>

        {/* Text */}
        <div className="text-center flex flex-col gap-1">
          <h2 className="font-dela-gothic-one text-lg text-black">Keluar Akun?</h2>
          <p className="text-sm text-gray-500">
            Apakah kamu yakin ingin keluar dari akun ini?
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-1">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-xl border border-gray-300 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 rounded-xl bg-[#A080FF] py-2.5 text-sm font-semibold text-white hover:bg-purple-500 transition cursor-pointer"
          >
            Ya, Keluar
          </button>
        </div>
      </div>
    </div>
  );
}
