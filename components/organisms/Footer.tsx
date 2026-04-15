'use client';
import Image from 'next/image';
import Link from 'next/link';
import { shimmerBlur } from '@/utils/image';
import { FaInstagram, FaXTwitter } from 'react-icons/fa6';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-footer p-4 sm:p-8 md:p-16 flex flex-col gap-8">
      <div className="max-w-7xl mx-auto">
        {/* Top Section */}
        <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-8">
          {/* Location & Contact — side by side on mobile */}
          <div className="grid grid-cols-2 sm:flex sm:flex-col gap-6">
            <div className="flex flex-col gap-1">
              <p className="text-white/50 text-xs sm:text-sm">Our Location</p>
              <p className="text-white text-sm sm:text-base">
                Jakarta, Indonesia
              </p>
            </div>
            <div className="flex flex-col gap-1">
              <p className="text-white/50 text-xs sm:text-sm">Contact</p>
              <p className="text-white text-sm sm:text-base">
                contact.alterfun@email.com
              </p>
            </div>
          </div>

          {/* Links — Desktop: 3 columns side by side | Mobile: stacked sections */}
          <div className="flex flex-col gap-4 sm:flex-row sm:justify-between">
            {/* Links section — horizontal on mobile */}
            <div className="flex flex-col gap-2">
              <p className="text-white/50 text-xs sm:text-sm">Links</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 sm:flex-col sm:gap-2">
                <Link
                  href="/"
                  className="text-white text-sm sm:text-base hover:text-purple-200 transition-colors"
                >
                  Home
                </Link>
                <Link
                  href="/creators"
                  className="text-white text-sm sm:text-base hover:text-purple-200 transition-colors"
                >
                  Creators
                </Link>
                <Link
                  href="/about-us"
                  className="text-white text-sm sm:text-base hover:text-purple-200 transition-colors"
                >
                  About Us
                </Link>
                <span className="text-white text-sm sm:text-base">
                  Whitepaper
                </span>
              </div>
            </div>

            {/* Social Media — hidden on mobile (shown as icons below) */}
            <div className="hidden sm:flex flex-col gap-2">
              <p className="text-white/50 text-xs sm:text-sm">Social Media</p>
              <span className="text-white text-sm sm:text-base">Instagram</span>
              <span className="text-white text-sm sm:text-base">Facebook</span>
              <span className="text-white text-sm sm:text-base">X</span>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-white/50 text-xs sm:text-sm">Others</p>
              <div className="flex flex-col gap-1 sm:gap-2">
                <span className="text-white text-sm sm:text-base">
                  Privacy Policy
                </span>
                <span className="text-white text-sm sm:text-base">
                  Terms of Service
                </span>
                <Link
                  href="/creators"
                  className="text-white text-sm sm:text-base hover:text-purple-200 transition-colors"
                >
                  Gabung sebagai Creator
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Social Icons + Scroll to Top */}
        <div className="flex items-center justify-between mt-8">
          <div className="flex items-center gap-3">
            {/* X (Twitter) icon */}
            <button
              type="button"
              aria-label="X or Twitter"
              className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors"
            >
              <FaXTwitter className="text-white text-sm" />
            </button>
            {/* Instagram icon */}
            <button
              type="button"
              aria-label="Instagram"
              className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors"
            >
              <FaInstagram className="text-white text-sm" />
            </button>
          </div>
          {/* Scroll to top */}
          <button
            type="button"
            aria-label="Scroll to top"
            onClick={scrollToTop}
            className="cursor-pointer hover:opacity-80 transition-opacity"
          >
            <Image
              src="/assets/home/button_up.png"
              alt="Scroll to top"
              className="w-10 lg:w-14 h-auto"
              width={100}
              height={100}
              // style={{ width: 'auto', height: 'auto' }}
            />
          </button>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col items-center gap-4 w-full">
          <Image
            src="/images/logo_huge.svg"
            className="w-full"
            alt="AlterFun Logo"
            width={1200}
            height={100}
            loading="lazy"
            quality={80}
            placeholder="blur"
            blurDataURL={shimmerBlur}
          />
          <Image
            src="/images/divider_footer.svg"
            className="w-full"
            alt="Divider"
            width={1200}
            height={2}
            loading="lazy"
            quality={80}
          />
          <div className="flex flex-row justify-between w-full mt-2">
            <p className="text-sm sm:text-base text-white">
              &copy; 2026 AlterFun.
            </p>
            <p className="text-sm sm:text-base text-white">
              All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
