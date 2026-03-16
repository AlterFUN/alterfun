'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { shimmerBlur } from '@/utils/image';
import { CreatorForm } from './CreatorForm';
import { ElementFrame } from '@/components/atoms/ElementFrame';
import { ButtonClose } from '@/components/atoms/ButtonClose';

export const CreatorModal = ({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) => {
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-999999 flex items-center justify-center px-4 sm:px-6">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <ElementFrame
        withOverlay
        className="z-10 w-full max-w-xl animate-zoom-in shadow-2xl flex flex-col relative pb-12"
        style={{ maxHeight: '90svh' }}
      >
        {/* Header */}
        <div className="shrink-0 ">
          <div className="relative flex items-center justify-center px-6 pt-6 pb-4">
            <Image
              src="/images/logo_purple.svg"
              alt="Logo"
              width={120}
              height={35}
              loading="lazy"
              quality={80}
              placeholder="blur"
              blurDataURL={shimmerBlur}
            />
            <ButtonClose
              onClick={onClose}
              size={44}
              className="absolute right-8 top-5"
            />
          </div>
          <div className="h-px bg-gray-200 mx-6" />
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 py-4 [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
          <CreatorForm variant="light" onSuccess={onClose} />
        </div>
      </ElementFrame>
    </div>
  );
};
