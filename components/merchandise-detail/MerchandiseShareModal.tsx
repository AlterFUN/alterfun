/**
 * MerchandiseShareModal Component
 *
 * Mobile-only bottom sheet modal with social share options (Twitter, Instagram).
 * Overlays on the screen with a backdrop and close button.
 *
 * @param open    - Whether the modal is visible
 * @param onClose - Callback to close the modal
 */
'use client';

import { X } from 'lucide-react';
import { FaInstagram } from 'react-icons/fa6';

interface MerchandiseShareModalProps {
  open: boolean;
  onClose: () => void;
}

export default function MerchandiseShareModal({
  open,
  onClose,
}: MerchandiseShareModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-60 lg:hidden">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close share modal"
        onClick={onClose}
        className="absolute inset-0 bg-black/60"
      />

      {/* Modal content */}
      <div className="absolute inset-x-3 bottom-8 bg-white rounded-3xl border-4 border-brand overflow-hidden">
        <div className="relative px-5 pt-4 pb-3 border-b border-gray-200">
          <h3 className="text-center text-black font-bold">Share</h3>
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md bg-brand text-white flex items-center justify-center cursor-pointer"
            aria-label="Close share modal"
          >
            <X size={14} />
          </button>
        </div>

        <div className="p-4 space-y-2">
          <button
            type="button"
            className="w-full flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-gray-100 transition-colors"
          >
            <span className="w-5 h-5 rounded-full border border-gray-300 flex items-center justify-center text-[11px] font-bold text-black">
              X
            </span>
            <span className="text-sm text-black font-medium">Twitter</span>
          </button>

          <button
            type="button"
            className="w-full flex items-center gap-3 rounded-lg px-2 py-2 hover:bg-gray-100 transition-colors"
          >
            <span className="w-5 h-5 rounded-full border border-gray-300 flex items-center justify-center text-black">
              <FaInstagram size={12} />
            </span>
            <span className="text-sm text-black font-medium">Instagram</span>
          </button>
        </div>
      </div>
    </div>
  );
}
