'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { shimmerBlur } from '@/utils/image';
import { CreatorForm } from './CreatorForm';

export const CreatorModal = ({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) => {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(open);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (open) {
      setVisible(true);
      requestAnimationFrame(() => {
        setAnimate(true);
      });
    } else {
      setAnimate(false);
      const timeout = setTimeout(() => {
        setVisible(false);
      }, 300);
      return () => clearTimeout(timeout);
    }
  }, [open]);

  useEffect(() => {
    setMounted(open);
  }, [open]);

  if (!visible) return null;
  if (!mounted) return null;

  return (
    <div className="fixed inset-0 z-999999 flex items-center justify-center px-4 sm:px-6 w-full h-full">
      {/* Desktop Modal */}
      <div className="md:flex hidden">
        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${animate ? 'opacity-100' : 'opacity-0'}`}
          onClick={onClose}
        />

        {/* Modal */}
        <div
          className="
          relative w-full max-w-140
          rounded-4xl
          bg-linear-to-br from-purple-500 to-indigo-500
          p-0.75
          animate-in fade-in zoom-in duration-200
        "
        >
          <div className="bg-[#f4f4f5] rounded-[30px] p-6 sm:p-8 relative">
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute right-4 sm:right-5 top-4 sm:top-5 w-10 h-10 rounded-full cursor-pointer flex items-center justify-center transition hover:bg-gray-100"
            >
              <Image
                src="/images/close_button.svg"
                alt="Close"
                width={40}
                height={36}
                loading="lazy"
                quality={80}
              />
            </button>

            {/* Logo */}
            <div className="mb-4 sm:mb-6 flex justify-center">
              <Image
                src="/images/logo_purple.svg"
                alt="Logo"
                width={140}
                height={40}
                loading="lazy"
                quality={80}
                placeholder="blur"
                blurDataURL={shimmerBlur}
              />
            </div>

            {/* Shared Form */}
            <CreatorForm variant="light" onSuccess={onClose} />
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className="flex md:hidden">
        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${animate ? 'opacity-100' : 'opacity-0'}`}
          onClick={onClose}
        />
        <div
          className={`fixed left-0 right-0 bottom-0 z-50 w-full bg-white rounded-t-2xl shadow-xl transition-transform duration-300 ease-out ${animate ? 'translate-y-0' : 'translate-y-full'}`}
        >
          {/* Handle */}
          <div className="w-full flex justify-center py-2">
            <div className="w-12 h-1.5 bg-gray-300 rounded-full"></div>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="rounded-[30px] relative">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute right-0 sm:right-5 top-0 sm:top-5 w-10 h-10 rounded-full cursor-pointer flex items-center justify-center transition hover:bg-gray-100"
              >
                <Image
                  src="/images/close_button.svg"
                  alt="Close"
                  width={32}
                  height={32}
                  loading="lazy"
                  quality={80}
                />
              </button>

              {/* Logo */}
              <div className="mb-4 sm:mb-6 flex justify-center">
                <Image
                  src="/images/logo_purple.svg"
                  alt="Logo"
                  width={120}
                  height={35}
                  className="sm:w-[140px] sm:h-[40px]"
                  loading="lazy"
                  quality={80}
                  placeholder="blur"
                  blurDataURL={shimmerBlur}
                />
              </div>

              {/* Shared Form */}
              <CreatorForm variant="light" onSuccess={onClose} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
