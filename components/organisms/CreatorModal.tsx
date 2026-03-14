"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { shimmerBlur } from '@/utils/image';
import { StepIndicator } from "@/components/atoms/StepIndicator";
import { ArrowIcon } from "@/components/atoms/ArrowIcon";
import { FormInput } from "@/components/atoms/FormInput";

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

      // allow DOM to render before animating in
      requestAnimationFrame(() => {
        setAnimate(true);
      });
    } else {
      setAnimate(false);

      // wait for animation to finish before hiding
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
    <div className="fixed inset-0 z-[999999] flex items-center justify-center px-4 sm:px-6 w-full h-full">
      <div className="md:flex hidden">
        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${animate ? "opacity-100" : "opacity-0"}`}
          onClick={onClose}
        />

        {/* Modal */}
        <div
          className="
          relative w-full max-w-[560px]
          rounded-[32px]
          bg-gradient-to-br from-purple-500 to-indigo-500
          p-[3px]
          animate-in fade-in zoom-in duration-200
        "
        >
          {/* Inner */}
          <div className="bg-[#f4f4f5] rounded-[30px] p-6 sm:p-8 relative">
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute right-4 sm:right-5 top-4 sm:top-5 w-8 h-8 sm:w-9 sm:h-9 rounded-full cursor-pointer flex items-center justify-center transition"
            >
              <Image src="/images/close_button.svg" alt="Close" width={24} height={24} loading="lazy" quality={80} placeholder="blur" blurDataURL={shimmerBlur} />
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

            {/* Title */}
            <h1 className="text-[18px] sm:text-[20px] font-dela-gothic-one text-black mb-2 text-center">
              Gabung Sebagai Creator
            </h1>

            <p className="text-[13px] sm:text-[14px] text-muted mb-6 text-center">
              Dapatkan dukungan modal, produksi merchandise, dan jaringan
              industri.
            </p>

            {/* Steps */}
            <div className="flex flex-row items-center sm:justify-center gap-3 mb-6 sm:mb-8 text-sm">
              <StepIndicator active number="1" label="Contact Info" />
              <ArrowIcon />
              <StepIndicator number="2" label="Channel" />
              <ArrowIcon />
              <StepIndicator number="3" label="Profile" />
            </div>

            {/* Form */}
            <div className="space-y-4">
              <FormInput label="Nama" placeholder="Masukkan nama" />
              <FormInput label="Username" placeholder="Masukkan username" />
              <FormInput label="Email" placeholder="Masukkan email" />
            </div>

            {/* Button */}
            <button className="flex justify-center mt-6 sm:mt-10 items-center w-full cursor-pointer">
              <Image src="/images/next_button.svg" alt="Next" width={200} height={48} loading="lazy" quality={80} placeholder="blur" blurDataURL={shimmerBlur} />
            </button>
          </div>
        </div>
      </div>
      {/* Drawer */}
      <div className="flex md:hidden">
        {/* Overlay */}
        <div
          className={`absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 ${animate ? "opacity-100" : "opacity-0"}`}
          onClick={onClose}
        />
        <div
          className={`fixed left-0 right-0 bottom-0 z-50 w-full bg-white rounded-t-2xl shadow-xl transition-transform duration-300 ease-out ${animate ? "translate-y-0" : "translate-y-full"}`}
        >
          {/* Handle */}
          <div className="w-full flex justify-center py-2">
            <div className="w-12 h-1.5 bg-gray-300 rounded-full"></div>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Inner */}
            <div className="rounded-[30px] relative">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute right-0 sm:right-5 top-0 sm:top-5 w-8 h-8 sm:w-9 sm:h-9 rounded-full cursor-pointer flex items-center justify-center transition"
              >
                <Image src="/images/close_button.svg" alt="Close" width={24} height={24} loading="lazy" quality={80} placeholder="blur" blurDataURL={shimmerBlur} />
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

              {/* Title */}
              <h1 className="text-[18px] sm:text-[20px] font-dela-gothic-one text-black mb-2 text-center">
                Gabung Sebagai Creator
              </h1>

              <p className="text-[13px] sm:text-[14px] text-muted mb-6 text-center">
                Dapatkan dukungan modal, produksi merchandise, dan jaringan
                industri.
              </p>

              {/* Steps */}
              <div className="flex flex-row items-center justify-center gap-3 mb-6 sm:mb-8 text-sm">
                <StepIndicator active number="1" label="Contact Info" />
                <ArrowIcon />
                <StepIndicator number="2" label="Channel" />
                <ArrowIcon />
                <StepIndicator number="3" label="Profile" />
              </div>

              {/* Form */}
              <div className="space-y-4">
                <FormInput label="Nama" placeholder="Masukkan nama" />
                <FormInput label="Username" placeholder="Masukkan username" />
                <FormInput label="Email" placeholder="Masukkan email" />
              </div>

              {/* Button */}
              <button className="flex justify-center mt-6 sm:mt-10 items-center w-full cursor-pointer">
                <Image src="/images/next_button.svg" alt="Next" width={200} height={48} loading="lazy" quality={80} placeholder="blur" blurDataURL={shimmerBlur} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
